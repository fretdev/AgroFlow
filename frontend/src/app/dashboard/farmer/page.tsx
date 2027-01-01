import Link from "next/link";

type ListingStatus = "ACTIVE" | "RESERVED" | "SOLD";
type BookingStatus = "PENDING" | "CONFIRMED" | "EXPIRED";

interface CropListing {
  id: string;
  cropName: string;
  quantityKg: number;
  pricePerKg: number;
  status: ListingStatus;
  harvestDate: string;
}

interface IncomingBooking {
  id: string;
  cropName: string;
  buyerName: string;
  quantityKg: number;
  status: BookingStatus;
  expiresAt: string;
}

const stats = [
  { label: "Active Listings", value: "4", hint: "Available on marketplace" },
  { label: "Pending Bookings", value: "2", hint: "Awaiting confirmation" },
  { label: "Confirmed Orders", value: "5", hint: "Ready for transport" },
  { label: "Total Listed Volume", value: "1,250 kg", hint: "Across all active crops" },
];

const mockListings: CropListing[] = [
  {
    id: "lst-1",
    cropName: "Yellow Maize",
    quantityKg: 500,
    pricePerKg: 650,
    status: "ACTIVE",
    harvestDate: "2026-12-20",
  },
  {
    id: "lst-2",
    cropName: "Roma Tomatoes",
    quantityKg: 250,
    pricePerKg: 1200,
    status: "RESERVED",
    harvestDate: "2026-12-28",
  },
  {
    id: "lst-3",
    cropName: "Cassava Tubers",
    quantityKg: 500,
    pricePerKg: 420,
    status: "ACTIVE",
    harvestDate: "2026-12-18",
  },
];

const mockBookings: IncomingBooking[] = [
  {
    id: "bkg-101",
    cropName: "Roma Tomatoes",
    buyerName: "Adeyemi Fresh Market",
    quantityKg: 150,
    status: "PENDING",
    expiresAt: "In 14 mins",
  },
  {
    id: "bkg-102",
    cropName: "Yellow Maize",
    buyerName: "Ibadan Grain Traders",
    quantityKg: 300,
    status: "CONFIRMED",
    expiresAt: "—",
  },
];

function getStatusBadge(status: ListingStatus | BookingStatus) {
  switch (status) {
    case "ACTIVE":
    case "CONFIRMED":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "PENDING":
    case "RESERVED":
      return "bg-amber-50 text-amber-700 border-amber-200";
    case "SOLD":
      return "bg-zinc-100 text-zinc-700 border-zinc-200";
    case "EXPIRED":
      return "bg-red-50 text-red-700 border-red-200";
  }
}

export  default function FarmerDashboardPage() {
  return (
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
              Farmer Workspace
            </h1>
            <p className="mt-1 text-sm text-zinc-600">
              Manage your crop listings, track incoming bookings, and monitor harvest availability.
            </p>
          </div>

          <Link
              href="/dashboard/farmer/listings/new"
              className="inline-flex items-center justify-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-emerald-700"
          >
            + New Crop Listing
          </Link>
        </div>

        {/* KPI Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
              <div
                  key={stat.label}
                  className="rounded-lg border border-zinc-200 bg-white p-5 shadow-xs"
              >
                <p className="text-sm font-medium text-zinc-600">{stat.label}</p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-zinc-900">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-zinc-500">{stat.hint}</p>
              </div>
          ))}
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Crop Listings */}
          <section className="lg:col-span-2 rounded-lg border border-zinc-200 bg-white shadow-xs overflow-hidden">
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
              <h2 className="text-base font-semibold text-zinc-900">
                Your Crop Listings
              </h2>
              <span className="text-xs font-medium text-zinc-500">
              {mockListings.length} shown
            </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-zinc-50 text-xs uppercase text-zinc-500 border-b border-zinc-200">
                <tr>
                  <th className="px-5 py-3 font-medium">Crop</th>
                  <th className="px-5 py-3 font-medium">Quantity</th>
                  <th className="px-5 py-3 font-medium">Price / kg</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Harvested</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                {mockListings.map((listing) => (
                    <tr key={listing.id} className="hover:bg-zinc-50">
                      <td className="px-5 py-3.5 font-medium text-zinc-900">
                        {listing.cropName}
                      </td>
                      <td className="px-5 py-3.5 text-zinc-700">
                        {listing.quantityKg} kg
                      </td>
                      <td className="px-5 py-3.5 text-zinc-700">
                        ₦{listing.pricePerKg.toLocaleString()}
                      </td>
                      <td className="px-5 py-3.5">
                      <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${getStatusBadge(listing.status)}`}
                      >
                        {listing.status}
                      </span>
                      </td>
                      <td className="px-5 py-3.5 text-right text-zinc-500">
                        {listing.harvestDate}
                      </td>
                    </tr>
                ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Recent Incoming Bookings */}
          <section className="rounded-lg border border-zinc-200 bg-white shadow-xs overflow-hidden">
            <div className="border-b border-zinc-200 px-5 py-4">
              <h2 className="text-base font-semibold text-zinc-900">
                Incoming Bookings
              </h2>
            </div>

            <div className="divide-y divide-zinc-200">
              {mockBookings.map((booking) => (
                  <div key={booking.id} className="p-5 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-zinc-900">
                          {booking.cropName}
                        </p>
                        <p className="text-xs text-zinc-600">{booking.buyerName}</p>
                      </div>
                      <span
                          className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${getStatusBadge(booking.status)}`}
                      >
                    {booking.status}
                  </span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-zinc-500">
                      <span>{booking.quantityKg} kg requested</span>
                      <span>
                    {booking.status === "PENDING"
                        ? `Expires: ${booking.expiresAt}`
                        : "Confirmed"}
                  </span>
                    </div>
                  </div>
              ))}
            </div>
          </section>
        </div>
      </div>
  );
}