const urls = [
  "https://kommodo.ai/i/Cm3cpvhAyJzAVJ4iANZF",
  "https://kommodo.ai/i/jmx4kkGAwoAm5vLelH9R",
  "https://kommodo.ai/i/bxpA2IPJmk2WYl31kEDT",
  "https://kommodo.ai/i/CZJzaAQybwlXtl21wVGc",
  "https://kommodo.ai/i/8DzkELy6T4XKVat9xFLb",
  "https://kommodo.ai/i/abvOjW1MU3RPPZeXaNt6",
  "https://kommodo.ai/i/AWHtTv0PpZ8Ad7FTeOq8",
  "https://kommodo.ai/i/j8618nq89YgvuiRH11hd",
  "https://kommodo.ai/i/9iMNAiCzWM8awBmx1wqW",
  "https://kommodo.ai/i/gOkkN4HwtrRyvR8Y4AF4",
  "https://kommodo.ai/i/xkoMRGHsmfUmcZEWTqDn",
  "https://kommodo.ai/i/oNGaEkE0aY8RQEnb1j9s",
  "https://kommodo.ai/i/aMQdCJQgMwVlL2gzCoH7",
  "https://kommodo.ai/i/T6TKuTa0Y9C9252swtc7",
  "https://kommodo.ai/i/26Wbi4dVLXaTiSaE6m6e",
  "https://kommodo.ai/i/X2IwCUEUXvRIMxXs5Anh",
  "https://kommodo.ai/i/f3BY0Of9wCrOjULNs1SZ",
  "https://kommodo.ai/i/DixwD1hAbN76OH5hBF2n",
  "https://kommodo.ai/i/EGT2TrtFo7ps5O2tTynK",
  "https://kommodo.ai/i/pA6zz4K4KuiWYgUy5CjY",
  "https://kommodo.ai/i/nMVz1FteZMm1coKCda8N",
  "https://kommodo.ai/i/ZAjNX19nmCFALrkZfcC8",
  "https://kommodo.ai/i/feidehO82ta8Qso35awC",
  "https://kommodo.ai/i/O5q9dIQ80ICnwJbJw243",
  "https://kommodo.ai/i/Cg4dEgHIw91EOWNcJECp",
  "https://kommodo.ai/i/YpcE5isiAfwIcv5DaPI3",
  "https://kommodo.ai/i/NGbES8hZipDcUTcfbzTf"
];

async function run() {
  const map = {};
  for (const url of urls) {
    try {
      const res = await fetch(url);
      const html = await res.text();
      const match = html.match(/<meta property="og:image" content="([^"]+)"/);
      if (match && match[1]) {
        map[url] = match[1];
      } else {
        map[url] = "NO_MATCH";
      }
    } catch (err) {
      console.log(err);
    }
  }
  console.log(JSON.stringify(map, null, 2));
}

run();
