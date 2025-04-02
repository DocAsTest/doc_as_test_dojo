//! Implementation of a DocAsTest framework

use std::{fs, path::PathBuf};

/// Structure to create a DocAsTest test.
pub struct DocAsTest {
    filename: String,
    docs: Vec<String>,
    extension: String,
}

/// Folder where the documentation is stored.
const DOC_PATH: &str = "../docs";

impl DocAsTest {
    /// Creation of a DocAsTest given a filename (without extension).
    pub fn new<T: Into<String>, F: Into<String>>(title: T, filename: F) -> DocAsTest {
        let filename = filename.into();
        let title = title.into();
        let file = filename.replace(' ', "_").to_lowercase();
        DocAsTest {
            filename: file,
            docs: vec![format!("= {}\n", title)],
            extension: "adoc".to_string(),
        }
    }

    /// Write text as a line to the current DocAsTest.
    pub fn write<T: Into<String>>(&mut self, message: T) {
        self.docs.push(message.into());
    }

    /// Compare content of the current DocAsTest with the approved content
    /// and panic if they're not identical.
    pub fn verify(&self) {
        let approved_filename = format!(
            "{}/{}.approved.{}",
            DOC_PATH, &self.filename, &self.extension
        );
        let received_filename = format!(
            "{}/{}.received.{}",
            DOC_PATH, &self.filename, &self.extension
        );

        if PathBuf::from(received_filename.clone()).is_file() {
            fs::remove_file(&received_filename).unwrap();
        }

        println!("approved_filename_path: {:?}", approved_filename);
        if let Ok(expected_content) = fs::read_to_string(approved_filename) {
            let content = self.docs.join("\n");
            if expected_content != content {
                self.write_doc(&received_filename, self.docs.clone());
                let diff = self.diff_lines(&expected_content, &content);
                panic!("Expected content does not match actual content:\n{diff}");
            };
        } else {
            self.write_doc(&received_filename, self.docs.clone());
            panic!("No content approved yet");
        }
    }

    fn diff_lines(&self, expected: &str, actual: &str) -> String {
        fn extract_last_lines(lines: &[&str], number: usize) -> String {
            lines
                .iter()
                .rev()
                .take(number)
                .rev()
                .cloned()
                .collect::<Vec<&str>>()
                .join("\n")
        }

        let expected: Vec<&str> = expected.split("\n").collect();
        let actual: Vec<&str> = actual.split("\n").collect();
        let size = expected.len().min(actual.len());
        for line in 0..size {
            if expected[line] != actual[line] {
                return format!(
                    "Line {}\n  Expected: {}\n  Actual  : {}",
                    line, expected[line], actual[line]
                );
            }
        }
        if expected.len() > actual.len() {
            format!(
                "Expected file has {} more line(s) than the actual file:\n{}",
                expected.len() - actual.len(),
                extract_last_lines(&expected, expected.len() - actual.len())
            )
        } else {
            format!(
                "Actual file has {} more line(s) than the expected file:\n{}",
                actual.len() - expected.len(),
                extract_last_lines(&actual, actual.len() - expected.len())
            )
        }
    }

    fn write_doc(&self, full_path_filename: &str, docs: Vec<String>) {
        if let Err(err) = fs::write(full_path_filename, docs.join("\n")) {
            panic!("Failed to write current file contents: {}", err);
        }
    }
}

///// Return a String that represents the type of a variable.
//pub fn get_type_of<T>(_: &T) -> String {
//    std::any::type_name::<T>().to_string()
//}
//
///// Format the content of a directory to be displayed in a doc test.
//pub fn format_path_content(path: PathBuf) -> String {
//    _format_path_content(path, "*", "")
//}

fn _format_path_content<T: Into<String>>(path: PathBuf, separator: &str, prefix: T) -> String {
    let mut lines = Vec::new();
    // let prefix: String = prefix.into();
    let prefix = format!("{separator}{}", prefix.into());
    lines.push(format!(
        "{} {}",
        prefix,
        path.file_name().unwrap().to_str().unwrap()
    ));

    if path.is_dir() {
        let content = std::fs::read_dir(&path).unwrap();
        let mut content: Vec<_> = content.map(|e| e.unwrap().path()).collect();
        content.sort();
        for file in content {
            lines.push(_format_path_content(file, separator, prefix.clone()));
        }
    }
    lines.join("\n")
}

// /// Write a doc with the given content.
// #[deprecated(note = "Please use the `DocAsTest` struct to create a DocAsTest test.")]
// pub fn write_doc(filename: &str, docs: Vec<String>) {
//     if let Err(err) = fs::write(format!("{}/{}", DOC_PATH, filename), docs.join("\n")) {
//         panic!("Failed to write current file contents: {}", err);
//     }
// }
