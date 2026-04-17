import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

describe('Social Layout Spatial Integrity — Task 1', () => {
  const cssPath = path.resolve(__dirname, '../styles/vision.css');
  const cssContent = fs.readFileSync(cssPath, 'utf8');

  it('should implement .social-card-landscape with correct aspect-ratio and no fixed height', () => {
    // 1. Verify class existence
    expect(cssContent).toContain('.social-card-landscape');

    // 2. Verify aspect-ratio (Constraint: 2 / 1)
    // Scope the check to ONLY the .social-card-landscape block
    const classMatch = cssContent.match(/\.social-card-landscape\s*\{([^}]*)\}/);
    const classBlock = classMatch ? classMatch[1] : '';

    expect(classBlock).toMatch(/aspect-ratio:\s*2\s*\/\s*1/);

    // 3. Verify No Fixed Height (Constraint: Use min/max instead)
    // We expect NO literal 'height: ...'. Only min-height/max-height or no height.
    const heightMatch = classBlock.match(/(?<!min-|max-)height:\s*(?!\s*auto)[^;}]*;/);
    expect(heightMatch).toBeNull();
    
    expect(classBlock).toContain('min-height: 220px');
    expect(classBlock).toContain('max-height: 320px');
  });

  it('should implement .split-pane utility with correct grid columns', () => {
    expect(cssContent).toContain('.split-pane');
    expect(cssContent).toMatch(/grid-template-columns:\s*1fr\s*320px/);
  });

  it('should maintain spatial depth with preserve-3d', () => {
    expect(cssContent).toMatch(/\.social-card-landscape\s*\{[^}]*transform-style:\s*preserve-3d/);
  });

  it('should ensure no clipping with overflow: visible', () => {
    expect(cssContent).toMatch(/\.social-card-landscape\s*\{[^}]*overflow:\s*visible/);
  });
});
