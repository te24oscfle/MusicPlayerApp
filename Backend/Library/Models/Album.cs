namespace MusicLibrary;

public class Album
{
    public int AlbumId { get; set; }
    public string Title { get; }
    public string Artist { get; }
    public AlbumCover? AlbumCover { get; private set; }
    public DateTime ReleaseDate { get; private set; }
    public int TrackCount {get; private set; }
    public TimeSpan AlbumDuration {get; private set;}
    public Dictionary<int, List<Track>> Discs { get; private set; }

    public Album(int albumId, string title, string artist, AlbumCover? albumCover, Dictionary<int, List<Track>> discs)
    {
        AlbumId = albumId;
        Title = title;
        Artist = artist;
        AlbumCover = albumCover;
        Discs = discs;

        UpdateAlbumMetadata();
    }
    
    public Album(int albumId, string title, string artist)
        : this(albumId, title, artist, null, new Dictionary<int, List<Track>>()) {}

    public Album(string title, string artist)
        : this(0, title, artist, null, new Dictionary<int, List<Track>>()) {}

    private int GetTrackCount()
    {
        return Discs.Values.Sum(disc => disc.Count);
    }

    private DateTime GetReleaseDate()
    {
        // Find the first track with a valid release date and return release date or default if no valid release date is found.
        return Discs
            .SelectMany(disc => disc.Value)
            .Select(track => track.Metadata.Date)
            .FirstOrDefault(date => date != default);
    }

    private TimeSpan GetAlbumDuration()
    {
        return TimeSpan.FromSeconds(
            Discs.Values.Sum(
                disc => disc.Sum(
                    track => track.Metadata.DurationSeconds)));
    }

    private void UpdateAlbumMetadata()
    {
        // Update Track count and album duration
        TrackCount = GetTrackCount();
        AlbumDuration = GetAlbumDuration();

        // Update release date if it has not been set yet
        if(ReleaseDate == default)
        {
            DateTime releaseDate = GetReleaseDate();
            ReleaseDate = releaseDate;
        }
    }
    
    public void InitilizeAlbumCover(AlbumCover albumCover)
    {
        if(AlbumCover is not null)
            throw new InvalidOperationException("The AlbumCover is already initilized.");
        
        AlbumCover = albumCover;
    }
    
    public void AddTrack(Track track)
    {
        // Check if disc exists
        if(!Discs.ContainsKey(track.Metadata.DiscNumber))
        {
            // It doesn't, create it
            Discs.Add(track.Metadata.DiscNumber, new List<Track>());
        }

        // Prevent duplicate tracks
        List<Track> disc = Discs[track.Metadata.DiscNumber];
        if (disc.Contains(track))
            return;
        
        // Add track to disc
        disc.Add(track);

        // Sort the disc
        disc.Sort((a, b) =>
            a.Metadata.TrackNumber.CompareTo(b.Metadata.TrackNumber)
        );

        UpdateAlbumMetadata();
    }

    public void AddTracks(List<Track> tracks)
    {
        // Add tracks
        foreach(Track track in tracks)
        {
            // Check if disc exists
            if(!Discs.ContainsKey(track.Metadata.DiscNumber))
            {
                // It doesn't, create it
                Discs.Add(track.Metadata.DiscNumber, new List<Track>());
            }

            // Prevent duplicate tracks
            List<Track> disc = Discs[track.Metadata.DiscNumber];
            if (disc.Contains(track))
                continue;
            
            // Add track to disc
            disc.Add(track);
        }

        // Sort each disc
        foreach (var pair in Discs)
        {
            pair.Value.Sort((a, b) =>
                a.Metadata.TrackNumber.CompareTo(b.Metadata.TrackNumber)
            );
        }

        UpdateAlbumMetadata();
    }

    public List<Track> GetTracks()
    {
        return Discs
            .OrderBy(pair => pair.Key)
            .SelectMany(pair => pair.Value)
            .ToList();
    }
}