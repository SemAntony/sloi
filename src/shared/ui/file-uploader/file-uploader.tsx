import {
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type HTMLAttributes,
  type KeyboardEvent
} from 'react';
import { Button } from '../button';
import { cn } from '../../lib/cn/cn';
import styles from './file-uploader.module.scss';

const formatFileSize = (bytes: number) => {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  const units = ['KB', 'MB', 'GB'];
  let value = bytes / 1024;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  return `${value.toFixed(1)} ${units[unitIndex]}`;
};

/**
 * Props of {@link FileUploader}.
 *
 * ### Props
 * - `files` - Selected files when controlled (`File[]`).
 * - `defaultFiles` - Initial files when uncontrolled (`File[]`).
 * - `onFilesChange` - Called with the new list after adding or removing files.
 * - `onFileReject` - Called for a file over `maxFileSize` (`'max-size'`) or over `maxFiles` (`'max-files'`).
 * - `accept` - File types offered in the system dialog. Dropped files are not checked against it.
 * - `multiple` - Allows several files; new ones are added to the list.
 * - `maxFiles` - Largest number of files.
 * - `maxFileSize` - Largest size of one file in bytes.
 * - `disabled` - Disables adding and removing.
 * - `required` - Marks the file input as required while the list is empty.
 * - `name` - Field name of the files in the surrounding form
 * - `emptyHint` - Text of the drop zone.
 * - Other `<div>` attributes go to the wrapper
 */
export interface FileUploaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onChange'> {
  /**
   * Selected files when controlled (`File[]`).
   */
  files?: File[];
  /**
   * Initial files when uncontrolled (`File[]`).
   */
  defaultFiles?: File[];
  /**
   * Called with the new list after adding or removing files.
   */
  onFilesChange?: (files: File[]) => void;
  /**
   * Called for a file over `maxFileSize` (`'max-size'`) or over `maxFiles` (`'max-files'`).
   */
  onFileReject?: (file: File, reason: 'max-size' | 'max-files') => void;
  /**
   * File types offered in the system dialog. Dropped files are not checked against it.
   */
  accept?: string;
  /**
   * Allows several files; new ones are added to the list.
   * @default false
   */
  multiple?: boolean;
  /**
   * Largest number of files.
   */
  maxFiles?: number;
  /**
   * Largest size of one file in bytes.
   */
  maxFileSize?: number;
  /**
   * Disables adding and removing.
   * @default false
   */
  disabled?: boolean;
  /**
   * Marks the file input as required while the list is empty.
   * @default false
   */
  required?: boolean;
  /**
   * Field name under which the selected and dropped files are sent with the surrounding `<form>`.
   * Use `encType="multipart/form-data"` for a native submit.
   */
  name?: string;
  /**
   * Text of the drop zone.
   * @default 'Drop files here or click to upload.'
   */
  emptyHint?: string;
}

/**
 * `FileUploader` is a drop zone and file dialog with a list of selected files. It does not upload them.
 *
 * ## Features
 * - Drag and drop, click, Enter and Space
 * - Size and count limits with a rejection callback
 * - Skips duplicates by name, size and modification time
 *
 * ## Examples
 * ```tsx
 * <FileUploader multiple maxFiles={3} maxFileSize={5 * 1024 * 1024} onFilesChange={setFiles} />
 * ```
 *
 * ### Props
 * - `files` - Selected files when controlled (`File[]`).
 * - `defaultFiles` - Initial files when uncontrolled (`File[]`).
 * - `onFilesChange` - Called with the new list after adding or removing files.
 * - `onFileReject` - Called for a file over `maxFileSize` (`'max-size'`) or over `maxFiles` (`'max-files'`).
 * - `accept` - File types offered in the system dialog. Dropped files are not checked against it.
 * - `multiple` - Allows several files; new ones are added to the list.
 * - `maxFiles` - Largest number of files.
 * - `maxFileSize` - Largest size of one file in bytes.
 * - `disabled` - Disables adding and removing.
 * - `required` - Marks the file input as required while the list is empty.
 * - `name` - Field name of the files in the surrounding form
 * - `emptyHint` - Text of the drop zone.
 * - Other `<div>` attributes go to the wrapper
 *
 * ### Returns
 * - A `<div>` with the drop zone, a file input and the file list; `ref` points to the `<div>`
 */
export const FileUploader = forwardRef<HTMLDivElement, FileUploaderProps>((rawProps, ref) => {
  const {
    className,
    files,
    defaultFiles = [],
    onFilesChange,
    onFileReject,
    accept,
    multiple = false,
    maxFiles,
    maxFileSize,
    disabled = false,
    required = false,
    name,
    emptyHint = 'Drop files here or click to upload.',
    ...props
  } = rawProps;
  const inputRef = useRef<HTMLInputElement>(null);
  const isControlled = Object.prototype.hasOwnProperty.call(rawProps, 'files');
  const [isDragActive, setIsDragActive] = useState(false);
  const [internalFiles, setInternalFiles] = useState<File[]>(defaultFiles);
  const activeFiles = isControlled ? files ?? [] : internalFiles;

  // The file input is emptied after each selection (so the same file can be picked again) and never
  // holds dropped files, so the current list is added to the form data directly.
  useEffect(() => {
    const form = inputRef.current?.form;
    if (!form || !name || disabled) {
      return;
    }
    const appendFiles = (event: FormDataEvent) => {
      activeFiles.forEach((file) => event.formData.append(name, file));
    };
    form.addEventListener('formdata', appendFiles);
    return () => form.removeEventListener('formdata', appendFiles);
  });

  const commitFiles = (nextFiles: File[]) => {
    if (!isControlled) {
      setInternalFiles(nextFiles);
    }
    onFilesChange?.(nextFiles);
  };

  const validateFiles = (incomingFiles: File[]) => {
    const acceptedFiles: File[] = [];
    for (const file of incomingFiles) {
      if (maxFileSize && file.size > maxFileSize) {
        onFileReject?.(file, 'max-size');
        continue;
      }

      acceptedFiles.push(file);
    }

    if (maxFiles && acceptedFiles.length > maxFiles) {
      acceptedFiles.slice(maxFiles).forEach((file) => onFileReject?.(file, 'max-files'));
      return acceptedFiles.slice(0, maxFiles);
    }

    return acceptedFiles;
  };

  const handleIncomingFiles = (incomingFiles: File[]) => {
    if (disabled || incomingFiles.length === 0) {
      return;
    }

    const validatedFiles = validateFiles(incomingFiles);
    const mergedFiles = multiple ? [...activeFiles, ...validatedFiles] : validatedFiles.slice(0, 1);

    const deduplicatedFiles = Array.from(
      new Map(mergedFiles.map((file) => [`${file.name}-${file.size}-${file.lastModified}`, file])).values()
    );

    const limitedFiles = maxFiles ? deduplicatedFiles.slice(0, maxFiles) : deduplicatedFiles;
    commitFiles(limitedFiles);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files ? Array.from(event.target.files) : [];
    handleIncomingFiles(selectedFiles);
    event.target.value = '';
  };

  const removeFile = (fileToRemove: File) => {
    const nextFiles = activeFiles.filter(
      (file) =>
        file.name !== fileToRemove.name ||
        file.lastModified !== fileToRemove.lastModified ||
        file.size !== fileToRemove.size
    );
    commitFiles(nextFiles);
  };

  const openPicker = () => {
    if (!disabled) {
      inputRef.current?.click();
    }
  };

  const onDropKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openPicker();
    }
  };

  const hintText = useMemo(() => {
    const maxFilesText = maxFiles ? `Max ${maxFiles} file${maxFiles > 1 ? 's' : ''}.` : null;
    const maxSizeText = maxFileSize ? `Up to ${formatFileSize(maxFileSize)} per file.` : null;
    return [maxFilesText, maxSizeText].filter(Boolean).join(' ');
  }, [maxFileSize, maxFiles]);

  return (
    <div ref={ref} className={cn(styles.root, className)} {...props}>
      <div
        role='button'
        tabIndex={disabled ? -1 : 0}
        className={styles.dropzone}
        data-active={isDragActive ? 'true' : 'false'}
        data-disabled={disabled ? 'true' : 'false'}
        aria-disabled={disabled}
        onClick={openPicker}
        onKeyDown={onDropKeyDown}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) {
            setIsDragActive(true);
          }
        }}
        onDragLeave={() => setIsDragActive(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragActive(false);
          handleIncomingFiles(Array.from(event.dataTransfer.files));
        }}
      >
        <div>
          <p className={styles.meta}>{emptyHint}</p>
          {hintText ? <p className={styles.meta}>{hintText}</p> : null}
        </div>
      </div>

      <input
        ref={inputRef}
        className={styles.input}
        type='file'
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        required={required && activeFiles.length === 0}
        onChange={handleInputChange}
      />

      {activeFiles.length > 0 ? (
        <ul className={styles.list}>
          {activeFiles.map((file) => (
            <li key={`${file.name}-${file.size}-${file.lastModified}`} className={styles.fileItem}>
              <span className={styles.fileName}>
                {file.name} ({formatFileSize(file.size)})
              </span>
              <Button
                type='button'
                size='sm'
                variant='ghost'
                onClick={() => removeFile(file)}
                disabled={disabled}
              >
                Remove
              </Button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
});

FileUploader.displayName = 'FileUploader';
