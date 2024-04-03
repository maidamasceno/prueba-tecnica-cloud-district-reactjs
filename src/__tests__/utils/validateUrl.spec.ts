import { validateUrl } from '../../utils/validateUrl';

describe('validateUrl function', () => {
  it('should be able validate a url', async () => {
    const url = 'https://clouddistrict.com/hubfs/favicon1.png';

    const result = await validateUrl(url);

    expect(result).toEqual(true);
  });

  it('should not be able validate a url', async () => {
    const url = 'https://clouddistrict.com/hubfs/favicon1.';

    const result = await validateUrl(url);

    expect(result).toEqual(false);
  });

  it('should not be possible to validate a URL by catch error', async () => {
    const result = await validateUrl('');

    expect(result).toEqual(false);
  });
});
