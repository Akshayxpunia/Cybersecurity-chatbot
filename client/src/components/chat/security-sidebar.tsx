import { useQuery } from "@tanstack/react-query";
import { Shield, Lock, Wifi, Download, AlertTriangle, Info, CheckCircle, GraduationCap, TrendingUp, Phone } from "lucide-react";

interface SecurityAlert {
  id: string;
  type: string;
  severity: string;
  title: string;
  description: string;
  timestamp: string;
}

interface SecurityStatus {
  overall: string;
  passwordStrength: string;
  networkSecurity: string;
  softwareUpdates: string;
  recentAlerts: SecurityAlert[];
}

export default function SecuritySidebar() {
  const { data: securityStatus } = useQuery<SecurityStatus>({
    queryKey: ["/api/security-status"],
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "good":
      case "strong":
      case "secure":
        return <Shield className="text-success-green" size={16} />;
      case "pending":
        return <Download className="text-yellow-600" size={16} />;
      default:
        return <AlertTriangle className="text-alert-red" size={16} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "good":
      case "strong":
      case "secure":
        return "text-success-green";
      case "pending":
        return "text-yellow-600";
      default:
        return "text-alert-red";
    }
  };

  const getAlertIcon = (type: string, severity: string) => {
    if (severity === "high") {
      return <AlertTriangle className="text-alert-red mr-3 mt-0.5" size={16} />;
    } else if (severity === "info") {
      return <Info className="text-yellow-600 mr-3 mt-0.5" size={16} />;
    } else {
      return <CheckCircle className="text-success-green mr-3 mt-0.5" size={16} />;
    }
  };

  const getAlertBgColor = (severity: string) => {
    if (severity === "high") {
      return "bg-red-50 border-red-200";
    } else if (severity === "info") {
      return "bg-yellow-50 border-yellow-200";
    } else {
      return "bg-green-50 border-green-200";
    }
  };

  const getAlertTextColor = (severity: string) => {
    if (severity === "high") {
      return "text-red-800";
    } else if (severity === "info") {
      return "text-yellow-800";
    } else {
      return "text-green-800";
    }
  };

  const getAlertDescColor = (severity: string) => {
    if (severity === "high") {
      return "text-red-600";
    } else if (severity === "info") {
      return "text-yellow-600";
    } else {
      return "text-green-600";
    }
  };

  const getAlertTimeColor = (severity: string) => {
    if (severity === "high") {
      return "text-red-500";
    } else if (severity === "info") {
      return "text-yellow-500";
    } else {
      return "text-green-500";
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = Math.abs(now.getTime() - time.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return `${Math.floor(diffInHours * 60)} minutes ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`;
    } else {
      return `${Math.floor(diffInHours / 24)} days ago`;
    }
  };

  return (
    <aside className="w-72 bg-white border-l border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Status</h3>
        
        <div className="space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-green-800">Overall Security</span>
              <Shield className="text-success-green" size={16} />
            </div>
            <div className="text-2xl font-bold text-success-green capitalize">
              {securityStatus?.overall || "Good"}
            </div>
            <p className="text-xs text-green-700 mt-1">No immediate threats detected</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <Lock className="text-success-green mr-3" size={16} />
                <span className="text-sm text-gray-700">Password Strength</span>
              </div>
              <span className={`text-xs font-medium capitalize ${getStatusColor(securityStatus?.passwordStrength || "strong")}`}>
                {securityStatus?.passwordStrength || "Strong"}
              </span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <Wifi className="text-success-green mr-3" size={16} />
                <span className="text-sm text-gray-700">Network Security</span>
              </div>
              <span className={`text-xs font-medium capitalize ${getStatusColor(securityStatus?.networkSecurity || "secure")}`}>
                {securityStatus?.networkSecurity || "Secure"}
              </span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div className="flex items-center">
                <Download className="text-yellow-600 mr-3" size={16} />
                <span className="text-sm text-gray-700">Software Updates</span>
              </div>
              <span className={`text-xs font-medium capitalize ${getStatusColor(securityStatus?.softwareUpdates || "pending")}`}>
                {securityStatus?.softwareUpdates || "Pending"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 border-b border-gray-200">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Recent Security Alerts</h3>
        <div className="space-y-3">
          {securityStatus?.recentAlerts?.length ? (
            securityStatus.recentAlerts.map((alert) => (
              <div key={alert.id} className={`p-3 border rounded-lg ${getAlertBgColor(alert.severity)}`}>
                <div className="flex items-start">
                  {getAlertIcon(alert.type, alert.severity)}
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${getAlertTextColor(alert.severity)}`}>
                      {alert.title}
                    </p>
                    <p className={`text-xs mt-1 ${getAlertDescColor(alert.severity)}`}>
                      {alert.description}
                    </p>
                    <span className={`text-xs ${getAlertTimeColor(alert.severity)}`}>
                      {formatTimeAgo(alert.timestamp)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-4">
              <Shield className="mx-auto h-8 w-8 text-gray-400 mb-2" />
              <p className="text-sm text-professional-gray">No recent alerts</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Quick Resources</h3>
        <div className="space-y-2">
          <a href="#" className="block p-3 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex items-center">
              <GraduationCap className="text-trust-blue mr-3" size={16} />
              <div>
                <p className="text-sm font-medium text-gray-900">Security Training</p>
                <p className="text-xs text-professional-gray">Interactive tutorials</p>
              </div>
            </div>
          </a>
          
          <a href="#" className="block p-3 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex items-center">
              <TrendingUp className="text-trust-blue mr-3" size={16} />
              <div>
                <p className="text-sm font-medium text-gray-900">Security Report</p>
                <p className="text-xs text-professional-gray">Monthly analysis</p>
              </div>
            </div>
          </a>
          
          <a href="#" className="block p-3 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex items-center">
              <Phone className="text-trust-blue mr-3" size={16} />
              <div>
                <p className="text-sm font-medium text-gray-900">Emergency Contact</p>
                <p className="text-xs text-professional-gray">24/7 support</p>
              </div>
            </div>
          </a>
        </div>
      </div>
    </aside>
  );
}
