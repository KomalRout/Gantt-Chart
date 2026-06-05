/* eslint-disable react/prop-types */
import { Box, IconButton, Divider } from "@mui/material";
import FormatBoldIcon from "@mui/icons-material/FormatBold";
import FormatItalicIcon from "@mui/icons-material/FormatItalic";
import LinkIcon from "@mui/icons-material/Link";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import FormatListNumberedIcon from "@mui/icons-material/FormatListNumbered";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import PropTypes from "prop-types";
import "./richTextFormatter.css";
const RichTextFormatter = ({ value, onChange }) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({
        openOnClick: false,
      }),
    ],
    content: value,
    onUpdate: ({ editor }) => {
      console.log("Get Text:", editor.getText(), editor.getJSON());
      onChange(editor.getText());
    },
  });

  if (!editor) return null;

  const IconBtn = ({ icon, isActive, onClick }) => (
    <IconButton
      size="small"
      onClick={onClick}
      sx={{
        borderRadius: "8px",
        border: "1px solid #E5E7EB",
        backgroundColor: isActive ? "#E0E7FF" : "#fff",
        "&:hover": {
          backgroundColor: "#EEF2FF",
        },
      }}
    >
      {icon}
    </IconButton>
  );

  return (
    <Box
      sx={{
        "& .ProseMirror": {
          minHeight: 150,
          padding: "12px",
          outline: "none",
          fontWeight: "400",
          fontStyle: "normal",
          border: "1px solid #E5E7EB",
        },

        "& .ProseMirror strong": {
          fontWeight: "700 !important",
        },

        "& .ProseMirror em": {
          fontStyle: "italic !important",
        },
      }}
    >
      {/* Editor Area */}
      <Box sx={{ p: 2, minHeight: 150 }}>
        <EditorContent editor={editor} />
      </Box>

      {/* Toolbar */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.5,
          p: "6px 8px",
          borderTop: "1px solid #E5E7EB",
          background: "#F9FAFB",
        }}
      >
        <IconBtn
          icon={<FormatBoldIcon />}
          isActive={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
        />

        <IconBtn
          icon={<FormatItalicIcon />}
          isActive={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        />

        <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

        <IconBtn
          icon={<FormatListBulletedIcon />}
          isActive={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        />

        <IconBtn
          icon={<FormatListNumberedIcon />}
          isActive={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        />

        <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

        <IconBtn
          icon={<LinkIcon />}
          isActive={editor.isActive("link")}
          onClick={() => {
            const url = prompt("Enter URL");
            if (url) {
              editor.chain().focus().setLink({ href: url }).run();
            }
          }}
        />
      </Box>
    </Box>
  );
};
RichTextFormatter.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func,
};
export default RichTextFormatter;
