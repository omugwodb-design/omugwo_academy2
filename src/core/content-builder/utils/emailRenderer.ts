/**
 * Email Renderer - Renders blocks as email-safe HTML
 * Uses table-based layouts and inline styles for maximum email client compatibility
 */

import type { UnifiedBlock, BlockStyles } from '../types/blocks';

// Convert BlockStyles to inline CSS string for email
const stylesToInlineCSS = (styles: BlockStyles | undefined): string => {
  if (!styles) return '';
  
  const css: string[] = [];

  // Typography
  if (styles.textColor) css.push(`color: ${styles.textColor}`);
  if (styles.fontSize) css.push(`font-size: ${typeof styles.fontSize === 'number' ? `${styles.fontSize}px` : styles.fontSize}`);
  if (styles.fontFamily) css.push(`font-family: ${styles.fontFamily}`);
  if (styles.fontWeight) css.push(`font-weight: ${styles.fontWeight}`);
  if (styles.lineHeight) css.push(`line-height: ${styles.lineHeight}`);
  if (styles.textAlign) css.push(`text-align: ${styles.textAlign}`);
  if (styles.textDecoration) css.push(`text-decoration: ${styles.textDecoration}`);
  if (styles.letterSpacing) css.push(`letter-spacing: ${styles.letterSpacing}`);

  // Background
  if (styles.backgroundColor) css.push(`background-color: ${styles.backgroundColor}`);
  if (styles.backgroundImage) css.push(`background-image: url(${styles.backgroundImage})`);

  // Spacing - flatten to individual sides for email
  if (styles.padding) {
    const p = styles.padding;
    if (p.top !== undefined) css.push(`padding-top: ${typeof p.top === 'number' ? `${p.top}px` : p.top}`);
    if (p.right !== undefined) css.push(`padding-right: ${typeof p.right === 'number' ? `${p.right}px` : p.right}`);
    if (p.bottom !== undefined) css.push(`padding-bottom: ${typeof p.bottom === 'number' ? `${p.bottom}px` : p.bottom}`);
    if (p.left !== undefined) css.push(`padding-left: ${typeof p.left === 'number' ? `${p.left}px` : p.left}`);
  }
  if (styles.margin) {
    const m = styles.margin;
    if (m.top !== undefined) css.push(`margin-top: ${typeof m.top === 'number' ? `${m.top}px` : m.top}`);
    if (m.right !== undefined) css.push(`margin-right: ${typeof m.right === 'number' ? `${m.right}px` : m.right}`);
    if (m.bottom !== undefined) css.push(`margin-bottom: ${typeof m.bottom === 'number' ? `${m.bottom}px` : m.bottom}`);
    if (m.left !== undefined) css.push(`margin-left: ${typeof m.left === 'number' ? `${m.left}px` : m.left}`);
  }

  // Border
  if (styles.borderWidth) css.push(`border-width: ${styles.borderWidth}`);
  if (styles.borderStyle) css.push(`border-style: ${styles.borderStyle}`);
  if (styles.borderColor) css.push(`border-color: ${styles.borderColor}`);
  if (styles.borderRadius) css.push(`border-radius: ${styles.borderRadius}`);

  // Dimensions
  if (styles.width) css.push(`width: ${typeof styles.width === 'number' ? `${styles.width}px` : styles.width}`);
  if (styles.height) css.push(`height: ${typeof styles.height === 'number' ? `${styles.height}px` : styles.height}`);
  if (styles.minHeight) css.push(`min-height: ${styles.minHeight}`);
  if (styles.maxWidth) css.push(`max-width: ${styles.maxWidth}`);

  // Opacity
  if (styles.opacity !== undefined) css.push(`opacity: ${styles.opacity}`);

  return css.join('; ');
};

// Email-safe color (ensure hex format)
const toHexColor = (color: string): string => {
  if (color.startsWith('#')) return color;
  if (color.startsWith('rgb')) {
    const match = color.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (match) {
      const r = parseInt(match[1]).toString(16).padStart(2, '0');
      const g = parseInt(match[2]).toString(16).padStart(2, '0');
      const b = parseInt(match[3]).toString(16).padStart(2, '0');
      return `#${r}${g}${b}`;
    }
  }
  return color;
};

// Render email block to HTML string
export const renderEmailBlock = (block: UnifiedBlock): string => {
  const inlineStyles = stylesToInlineCSS(block.styles);
  
  switch (block.type) {
    case 'email_header':
      return renderEmailHeader(block, inlineStyles);
    case 'email_body':
    case 'email_text':
      return renderEmailText(block, inlineStyles);
    case 'email_button':
      return renderEmailButton(block, inlineStyles);
    case 'email_image':
      return renderEmailImage(block, inlineStyles);
    case 'email_divider':
      return renderEmailDivider(block, inlineStyles);
    case 'email_footer':
      return renderEmailFooter(block, inlineStyles);
    case 'email_social':
      return renderEmailSocial(block, inlineStyles);
    case 'heading':
      return renderEmailHeading(block, inlineStyles);
    case 'paragraph':
      return renderEmailParagraph(block, inlineStyles);
    case 'image':
      return renderEmailImage(block, inlineStyles);
    case 'button':
      return renderEmailButton(block, inlineStyles);
    case 'divider':
      return renderEmailDivider(block, inlineStyles);
    case 'spacer':
      return renderEmailSpacer(block, inlineStyles);
    default:
      return renderUnknownBlock(block, inlineStyles);
  }
};

// Email wrapper with proper DOCTYPE and head
export const renderEmailHTML = (blocks: UnifiedBlock[], subject: string = 'Email'): string => {
  const bodyContent = blocks.map(renderEmailBlock).join('\n');
  
  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="x-apple-disable-message-reformatting">
  <meta name="format-detection" content="telephone=no,address=no,email=no,date=no,url=no">
  <title>${subject}</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    /* Reset styles */
    body, table, td, p, a, li, blockquote { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; }
    body { margin: 0 !important; padding: 0 !important; width: 100% !important; }
    a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; font-size: inherit !important; font-family: inherit !important; font-weight: inherit !important; line-height: inherit !important; }
    @media only screen and (max-width: 600px) {
      .email-container { width: 100% !important; }
      .fluid { max-width: 100% !important; height: auto !important; margin-left: auto !important; margin-right: auto !important; }
      .stack-column { display: block !important; width: 100% !important; max-width: 100% !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f4f4f4;">
  <!-- Preview text -->
  <div style="display: none; max-height: 0; overflow: hidden;">
    ${subject}
    &nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;
  </div>
  
  <!-- Email body -->
  <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color: #f4f4f4;">
    <tr>
      <td align="center" style="padding: 20px 0;">
        <!--[if mso]>
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" align="center">
        <tr>
        <td>
        <![endif]-->
        <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" class="email-container" style="max-width: 600px; margin: 0 auto;">
          ${bodyContent}
        </table>
        <!--[if mso]>
        </td>
        </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`;
};

// Block renderers
const renderEmailHeader = (block: UnifiedBlock, styles: string): string => {
  const { logo, companyName } = block.content;
  const bgColor = block.styles?.backgroundColor || '#ffffff';
  
  return `
  <tr>
    <td style="background-color: ${toHexColor(bgColor)}; padding: 24px; text-align: center; ${styles}">
      ${logo ? `<img src="${logo}" alt="${companyName || 'Logo'}" style="max-width: 200px; height: auto;" />` : `<h1 style="margin: 0; font-size: 24px; font-weight: bold; color: #333333;">${companyName || 'Company Name'}</h1>`}
    </td>
  </tr>`;
};

const renderEmailText = (block: UnifiedBlock, styles: string): string => {
  const { text } = block.content;
  const color = block.styles?.textColor || '#333333';
  const fontSize = block.styles?.fontSize || '16px';
  const align = block.styles?.textAlign || 'left';
  
  return `
  <tr>
    <td style="padding: 16px 24px; color: ${toHexColor(color)}; font-size: ${fontSize}; font-family: Arial, sans-serif; text-align: ${align}; line-height: 1.6; ${styles}">
      ${text}
    </td>
  </tr>`;
};

const renderEmailHeading = (block: UnifiedBlock, styles: string): string => {
  const { text, level = 2 } = block.content;
  const color = block.styles?.textColor || '#333333';
  const sizes: Record<number, string> = { 1: '28px', 2: '24px', 3: '20px', 4: '18px', 5: '16px', 6: '14px' };
  const fontSize = sizes[level] || '24px';
  const align = block.styles?.textAlign || 'left';
  
  return `
  <tr>
    <td style="padding: 24px 24px 12px; ${styles}">
      <h${level} style="margin: 0; color: ${toHexColor(color)}; font-size: ${fontSize}; font-family: Arial, sans-serif; font-weight: bold; text-align: ${align}; line-height: 1.3;">
        ${text}
      </h${level}>
    </td>
  </tr>`;
};

const renderEmailParagraph = (block: UnifiedBlock, styles: string): string => {
  const { text } = block.content;
  const color = block.styles?.textColor || '#666666';
  const align = block.styles?.textAlign || 'left';
  
  return `
  <tr>
    <td style="padding: 0 24px 16px; color: ${toHexColor(color)}; font-size: 16px; font-family: Arial, sans-serif; text-align: ${align}; line-height: 1.6; ${styles}">
      ${text}
    </td>
  </tr>`;
};

const renderEmailButton = (block: UnifiedBlock, styles: string): string => {
  const { text = 'Click Here', url = '#', style = 'primary' } = block.content;
  const align = block.styles?.textAlign || 'center';
  
  const buttonColors: Record<string, { bg: string; color: string }> = {
    primary: { bg: '#3b82f6', color: '#ffffff' },
    secondary: { bg: '#6b7280', color: '#ffffff' },
    success: { bg: '#10b981', color: '#ffffff' },
    danger: { bg: '#ef4444', color: '#ffffff' },
    warning: { bg: '#f59e0b', color: '#000000' },
  };
  
  const colors = buttonColors[style] || buttonColors.primary;
  
  return `
  <tr>
    <td style="padding: 24px; text-align: ${align}; ${styles}">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="${align}" style="margin: ${align === 'center' ? '0 auto' : '0'};">
        <tr>
          <td style="border-radius: 6px; background-color: ${colors.bg};">
            <a href="${url}" target="_blank" style="display: inline-block; padding: 14px 28px; color: ${colors.color}; text-decoration: none; font-size: 16px; font-family: Arial, sans-serif; font-weight: bold;">
              ${text}
            </a>
          </td>
        </tr>
      </table>
    </td>
  </tr>`;
};

const renderEmailImage = (block: UnifiedBlock, styles: string): string => {
  const { url, alt = 'Image', caption } = block.content;
  const align = block.styles?.textAlign || 'center';
  
  return `
  <tr>
    <td style="padding: 16px 24px; text-align: ${align}; ${styles}">
      <img src="${url}" alt="${alt}" style="max-width: 100%; height: auto; display: block; ${align === 'center' ? 'margin: 0 auto;' : ''}" />
      ${caption ? `<p style="margin: 8px 0 0; font-size: 14px; color: #666666; font-style: italic;">${caption}</p>` : ''}
    </td>
  </tr>`;
};

const renderEmailDivider = (block: UnifiedBlock, styles: string): string => {
  const color = block.styles?.borderColor || '#e5e7eb';
  const width = block.styles?.borderWidth || '1px';
  
  return `
  <tr>
    <td style="padding: 24px; ${styles}">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
        <tr>
          <td style="border-top: ${width} solid ${toHexColor(color)}; height: 0; line-height: 0; font-size: 0;">&nbsp;</td>
        </tr>
      </table>
    </td>
  </tr>`;
};

const renderEmailSpacer = (block: UnifiedBlock, styles: string): string => {
  const { height = '40px' } = block.content;
  
  return `
  <tr>
    <td style="height: ${height}; line-height: ${height}; font-size: ${height}; ${styles}">&nbsp;</td>
  </tr>`;
};

const renderEmailFooter = (block: UnifiedBlock, styles: string): string => {
  const { companyName = 'Company Name', address, unsubscribeUrl = '#' } = block.content;
  const bgColor = block.styles?.backgroundColor || '#f4f4f4';
  
  return `
  <tr>
    <td style="background-color: ${toHexColor(bgColor)}; padding: 32px 24px; text-align: center; ${styles}">
      <p style="margin: 0 0 8px; font-size: 14px; color: #666666; font-family: Arial, sans-serif;">
        &copy; ${new Date().getFullYear()} ${companyName}. All rights reserved.
      </p>
      ${address ? `<p style="margin: 0 0 8px; font-size: 12px; color: #999999; font-family: Arial, sans-serif;">${address}</p>` : ''}
      <p style="margin: 8px 0 0; font-size: 12px; font-family: Arial, sans-serif;">
        <a href="${unsubscribeUrl}" style="color: #666666; text-decoration: underline;">Unsubscribe</a>
      </p>
    </td>
  </tr>`;
};

const renderEmailSocial = (block: UnifiedBlock, styles: string): string => {
  const items = (block as any).items || [];
  const align = block.styles?.textAlign || 'center';
  
  const socialLinks = items.map((item: any) => {
    const { platform, url, icon } = item.fields;
    return `<a href="${url}" target="_blank" style="display: inline-block; margin: 0 8px;"><img src="${icon}" alt="${platform}" style="width: 32px; height: 32px;" /></a>`;
  }).join('');
  
  return `
  <tr>
    <td style="padding: 24px; text-align: ${align}; ${styles}">
      ${socialLinks}
    </td>
  </tr>`;
};

const renderUnknownBlock = (block: UnifiedBlock, styles: string): string => {
  return `
  <tr>
    <td style="padding: 16px 24px; background-color: #fee2e2; color: #991b1b; font-family: Arial, sans-serif; ${styles}">
      <p style="margin: 0;">Unsupported block type: ${block.type}</p>
    </td>
  </tr>`;
};

// Export utilities
export const emailBlockToHTML = renderEmailBlock;
export const blocksToEmailHTML = renderEmailHTML;
