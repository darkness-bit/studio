export function Logo() {
  return (
    <div className="mb-6 flex items-center justify-center gap-2">
      <svg
        className="h-8 w-8 text-primary"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
      >
        <defs>
          <linearGradient id="yellow-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: '#FFC300'}} />
            <stop offset="100%" style={{stopColor: '#FFD633'}} />
          </linearGradient>
          <linearGradient id="blue-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: '#0077CC'}} />
            <stop offset="100%" style={{stopColor: '#0088DD'}} />
          </linearGradient>
          <linearGradient id="green-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: '#00A65A'}} />
            <stop offset="100%" style={{stopColor: '#2ECC71'}} />
          </linearGradient>
        </defs>
        <path
          d="M65.4,14.3C61.4,15.6,56.5,18,52,21.1c-12.7,8.7-19.1,21.5-17.5,35.4c1.1,9.8,7.3,18.9,16.2,25.2c5.9,4.1,12.1,6.5,18.4,7.1c4.2,0.4,8.3-0.5,12.2-2.5c-4.2,4.8-9.6,8.5-15.8,10.7C42.8,104.5,23.1,94,15.8,74.5C8.5,55,14.2,33.5,31.5,22.1C48.8,10.7,71.2,8.4,86.2,18.8c-7.3-3.6-15-4.8-22.6-4.5c-0.8,0-1.6,0-2.4,0.1L65.4,14.3z"
          fill="url(#yellow-gradient)"
        />
        <path
          d="M84.2,30.3c-7.9-6.9-17.5-10.7-27.5-10.7c-4.5,0-8.9,0.8-13.1,2.4c-13,4.8-21.3,17-21.3,31.2c0,10.1,4.7,19.5,12.6,26c4.9,4,10.6,6.6,16.8,7.5c5.1,0.7,10.1-0.2,14.6-2.5C88.4,77,100,62.1,100,45.8C100,39.9,98.3,34.4,95.3,29.8C91.9,31.1,88.1,31.4,84.2,30.3z"
          fill="url(#blue-gradient)"
        />
        <path
          d="M32.5,70.1c-3.1-4.7-4.8-10.2-4.8-15.9c0-6.1,2.1-11.9,5.9-16.6c11.1-13.9,29.5-20.4,46.7-15.4c-2.3-10-8.4-18.7-16.9-24.6C51.2-2.1,30.4,3.8,17.4,19.3S1.6,50.7,14.5,66.2c9.5,11.4,24,16.6,38.1,14.2c-6.8-2.9-12.7-7.8-17.1-14.3C34.5,74.2,33.4,72.2,32.5,70.1z"
          fill="url(#green-gradient)"
        />
      </svg>
      <h1 className="text-2xl font-bold text-primary">MMSBIZ</h1>
    </div>
  );
}
