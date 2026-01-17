require('dotenv').config();

console.log('--- Cloudinary Config Check ---');
console.log('CLOUDINARY_CLOUD_NAME:', process.env.CLOUDINARY_CLOUD_NAME ? '✅ Present' : '❌ MISSING');
console.log('CLOUDINARY_API_KEY:', process.env.CLOUDINARY_API_KEY ? '✅ Present' : '❌ MISSING');
console.log('CLOUDINARY_API_SECRET:', process.env.CLOUDINARY_API_SECRET ? '✅ Present' : '❌ MISSING');

if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    console.error('\n⚠️  CRITICAL: Cloudinary credentials are missing in .env file!');
    process.exit(1);
} else if (process.env.CLOUDINARY_API_KEY === 'your_api_key' || process.env.CLOUDINARY_CLOUD_NAME === 'your_cloud_name') {
    console.error('\n⚠️  CRITICAL WARNING: You are using PLACEHOLDER credentials (e.g. "your_api_key").');
    console.error('Image uploads will FAIL. Please open /backend/.env and replace them with REAL Cloudinary keys.');
    // process.exit(1); // Don't crash, just warn
} else {
    console.log('\n✅ Configuration looks good (syntactically).');
}
