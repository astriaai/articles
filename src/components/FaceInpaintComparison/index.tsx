import React from 'react';
import ImageModelComparison from '../ImageModelComparison';

export default function FaceInpaintComparison({detail = false}: {detail?: boolean}) {
  const suffix = detail ? '-detail' : '';
  return (
    <div data-source-reference="/articles/img/inpaint-faces/identity-reference.webp">
      <ImageModelComparison
        title={detail ? 'Identity · matched face detail' : 'Identity · complete portrait'}
        description="Compare the same image before and after Identity. Select Scan line and drag the divider to inspect the change. The person reference is shown above."
        items={[
          {label: 'Before Identity', src: `/articles/img/inpaint-faces/identity-before${suffix}.webp`, alt: detail ? 'Matched face crop before Identity, showing the eyes, brows, mouth and cheeks' : 'Gray-suit studio portrait before Identity face inpainting'},
          {label: 'After Identity', src: `/articles/img/inpaint-faces/identity-after${suffix}.webp`, alt: detail ? 'Matched face crop after Identity, showing reference-led changes to facial features and skin detail' : 'The same gray-suit portrait after Identity, with revised facial structure, freckles and lip detail'},
        ]}
      />
    </div>
  );
}
