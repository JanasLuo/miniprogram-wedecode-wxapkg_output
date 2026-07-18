$gwx_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_31 || [];
function gz$gwx_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-wraper bg-darkblue'])
Z([1,true])
Z([3,'#2a2a52'])
Z(z[2])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#fff'])
Z(z[1])
Z([3,'white'])
Z([1,false])
Z([3,'下一场月食'])
Z([3,'container2 padding-xs bg-night flex align-center justify-around'])
Z([3,'z-index:2;'])
Z([[2,'=='],[[7],[3,'showChart']],[1,true]])
Z([3,'mychart-line'])
Z([[7],[3,'ec']])
Z([3,'mychart'])
Z([[2,'=='],[[7],[3,'showChart']],[1,false]])
Z([[6],[[7],[3,'riseSet']],[3,'rise']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_31=true;
var x=['./pages/toolbox/lunareclipse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_31_1()
var o8K=_n('view')
_rz(z,o8K,'class',0,e,s,gg)
var x9K=_mz(z,'navBar',['back',1,'background',1,'backgroundColorTop',2,'bindback',3,'bindhome',4,'color',5,'home',6,'iconTheme',7,'searchBar',8,'title',9],[],e,s,gg)
_(o8K,x9K)
var o0K=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var fAL=_v()
_(o0K,fAL)
if(_oz(z,13,e,s,gg)){fAL.wxVkey=1
var hCL=_mz(z,'ec-canvas',['canvasId',14,'ec',1,'id',2],[],e,s,gg)
_(fAL,hCL)
}
else if(_oz(z,17,e,s,gg)){fAL.wxVkey=2
}
var cBL=_v()
_(o0K,cBL)
if(_oz(z,18,e,s,gg)){cBL.wxVkey=1
}
fAL.wxXCkey=1
fAL.wxXCkey=3
cBL.wxXCkey=1
_(o8K,o0K)
_(r,o8K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_31";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/toolbox/lunareclipse.wxml'] = [$gwx_XC_31, './pages/toolbox/lunareclipse.wxml'];else __wxAppCode__['pages/toolbox/lunareclipse.wxml'] = $gwx_XC_31( './pages/toolbox/lunareclipse.wxml' );
	;__wxRoute = "pages/toolbox/lunareclipse";__wxRouteBegin = true;__wxAppCurrentFile__="pages/toolbox/lunareclipse.js";define("pages/toolbox/lunareclipse.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,a,e,o=(0,require("../../@babel/runtime/helpers/interopRequireWildcard").default)(require("../../30FB9687E2B8798C569DFE80B3BB92E0.js")),i=getApp(),l=require("../../F2DFF927E2B8798C94B99120A3DB92E0.js"),n=require("../../E4124953E2B8798C82742154E45C92E0.js");Page({data:{ec:{lazyLoad:!0}},init_echarts:function(){var t=this;this.echartsComponnet.init((function(a,e,i,l){var n=o.init(a,null,{width:e,height:i,devicePixelRatio:l});return a.setChart(n),t.setOption(n),n}))},setOption:function(t){t.clear(),t.setOption(this.getOption())},getOption:function(){return{xAxis:{scale:!0,axisLine:{lineStyle:{color:"#8888ae"}},interval:5,axisLabel:{formatter:function(t,a){return t=0==t?"正北":90==t?"正东":180==t?"正南":270==t?"正西":45==t?"东北":135==t?"东南":225==t?"西南":315==t?"西北":t+"°"}},splitLine:{show:!1}},yAxis:{scale:!0,min:0,axisLine:{lineStyle:{color:"#8888ae"}},axisLabel:{formatter:function(t,a){return t+"°"}},splitLine:{show:!1}},grid:{left:"0%",right:"4%",top:"4%",bottom:"0%",containLabel:!0},tooltip:{formatter:function(t){return t.data[2]+"\n高度："+t.data[1]+"\n方位："+t.data[0]}},series:[{type:"line",data:this.data.eclipseData,z:0,symbol:"none",symbolSize:0,showsymbol:!1,smooth:!0,lineStyle:{type:"dotted",color:"rgba(255,255,255,0.2)",opacity:.5},animationDelay:function(t){return 500*t}},{type:"scatter",z:10,symbolSize:10,label:{show:!0,position:"left",color:"#EEEEEE",distance:8,formatter:"{@[3]}"},data:this.data.eclipseData,animationDelay:function(t){return 500*t},itemStyle:{normal:{color:function(t){return"食甚"===t.data[3]?"#540000":"食既"===t.data[3]||"生光"===t.data[3]?"#a43538":"复圆"===t.data[3]||"初亏"===t.data[3]?"#9f8e94":"#EEEEEE"}}}}]}},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/guide/guide"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},openAddress:function(){wx.navigateTo({url:"/pages/user/location"})},PrintEclipse:function(t){var e=[],o=[],n=t.peak.AddDays(-t.sd_penum/1440),s=l.Equator("Moon",n.date,a,!0,!0),d=l.Horizon(n.date,a,s.ra,s.dec,"normal");if(e.push({time:n.date.Format("yyyy-MM-dd hh:mm:ss"),alt:parseFloat(d.altitude.toFixed(2)),azi:parseFloat(d.azimuth.toFixed(2)),stage:"半影食始"}),o.push([parseFloat(d.azimuth.toFixed(2)),parseFloat(d.altitude.toFixed(2)),n.date.Format("hh:mm:ss"),"半影食始"]),"penumbral"!=t.kind){var r=t.peak.AddDays(-t.sd_partial/1440),u=l.Equator("Moon",r.date,a,!0,!0),m=l.Horizon(r.date,a,u.ra,u.dec,"normal");e.push({time:r.date.Format("yyyy-MM-dd hh:mm:ss"),alt:parseFloat(m.altitude.toFixed(2)),azi:parseFloat(m.azimuth.toFixed(2)),stage:"初亏"}),o.push([parseFloat(m.azimuth.toFixed(2)),parseFloat(m.altitude.toFixed(2)),r.date.Format("hh:mm:ss"),"初亏"])}if(t.sd_total>0){var c=t.peak.AddDays(-t.sd_total/1440),p=l.Equator("Moon",c.date,a,!0,!0),h=l.Horizon(c.date,a,p.ra,p.dec,"normal");e.push({time:c.date.Format("yyyy-MM-dd hh:mm:ss"),alt:parseFloat(h.altitude.toFixed(2)),azi:parseFloat(h.azimuth.toFixed(2)),stage:"食既"}),o.push([parseFloat(h.azimuth.toFixed(2)),parseFloat(h.altitude.toFixed(2)),c.date.Format("hh:mm:ss"),"食既"])}var F=l.Equator("Moon",t.peak.date,a,!0,!0),g=l.Horizon(t.peak.date,a,F.ra,F.dec,"normal");if(e.push({time:t.peak.date.Format("yyyy-MM-dd hh:mm:ss"),alt:parseFloat(g.altitude.toFixed(2)),azi:parseFloat(g.azimuth.toFixed(2)),stage:"食甚"}),o.push([parseFloat(g.azimuth.toFixed(2)),parseFloat(g.altitude.toFixed(2)),t.peak.date.Format("hh:mm:ss"),"食甚"]),t.sd_total>0){var y=t.peak.AddDays(+t.sd_total/1440),D=l.Equator("Moon",y.date,a,!0,!0),x=l.Horizon(y.date,a,D.ra,D.dec,"normal");e.push({time:y.date.Format("yyyy-MM-dd hh:mm:ss"),alt:parseFloat(x.altitude.toFixed(2)),azi:parseFloat(x.azimuth.toFixed(2)),stage:"生光"}),o.push([parseFloat(x.azimuth.toFixed(2)),parseFloat(x.altitude.toFixed(2)),y.date.Format("hh:mm:ss"),"生光"])}if("penumbral"!=t.kind){var b=t.peak.AddDays(+t.sd_partial/1440),f=l.Equator("Moon",b.date,a,!0,!0),z=l.Horizon(b.date,a,f.ra,f.dec,"normal");e.push({time:b.date.Format("yyyy-MM-dd hh:mm:ss"),alt:parseFloat(z.altitude.toFixed(2)),azi:parseFloat(z.azimuth.toFixed(2)),stage:"复圆"}),o.push([parseFloat(z.azimuth.toFixed(2)),parseFloat(z.altitude.toFixed(2)),b.date.Format("hh:mm:ss"),"复圆"])}var M=t.peak.AddDays(+t.sd_penum/1440),E=l.Equator("Moon",M.date,a,!0,!0),w=l.Horizon(M.date,a,E.ra,E.dec,"normal");e.push({time:M.date.Format("yyyy-MM-dd hh:mm:ss"),alt:parseFloat(w.altitude.toFixed(2)),azi:parseFloat(w.azimuth.toFixed(2)),stage:"半影食终"}),o.push([parseFloat(w.azimuth.toFixed(2)),parseFloat(w.altitude.toFixed(2)),M.date.Format("hh:mm:ss"),"半影食终"]),a=new l.Observer(i.globalData.latitude,i.globalData.longitude,i.globalData.altitude?i.globalData.altitude:0);var v=l.SearchRiseSet("Moon",a,1,new Date(new Date(n.date).Format("yyyy/M/d 00:00:00")),1.1),k=l.SearchRiseSet("Moon",a,-1,new Date(new Date(n.date).Format("yyyy/M/d 00:00:00")),1.1),L=!1;e.forEach((function(t){t.alt>0&&(L=!0)})),this.setData({date:t.peak.date.Format("yyyy年M月d日"),eclipseInfo:e,eclipseTpye:"total"===t.kind?"月全食":"partial"===t.kind?"月偏食":"半影月食",showChart:L,riseSet:{rise:v.date.Format("hh:mm"),set:k.date.Format("hh:mm")}}),this.data.eclipseData=o,this.echartsComponnet=this.selectComponent("#mychart"),null!=this.echartsComponnet&&this.init_echarts()},getLocationByLonglat:function(a,e){var o=this;o.setData({locationname:"",city:""}),t.reverseGeocoder({location:{latitude:a,longitude:e},success:function(t){console.log(t),getApp().globalData.locationname=t.result.formatted_addresses?t.result.formatted_addresses.recommend:t.result.address,getApp().globalData.city=t.result.address_component.city,o.setData({locationname:i.globalData.locationname,city:i.globalData.city})},complete:function(){o.setData({latitude:parseFloat(i.globalData.latitude.toFixed(2)),longitude:parseFloat(i.globalData.longitude.toFixed(2))}),o.getContent()}})},getContent:function(){var t=new Date(new Date-432e5);a=new l.Observer(i.globalData.latitude,i.globalData.longitude,i.globalData.altitude?i.globalData.altitude:0);var o=0;for(e=l.SearchLunarEclipse(t),console.log(e);this.PrintEclipse(e),1!=++o;)e=l.NextLunarEclipse(e.peak)},nextEclipse:function(){e=l.NextLunarEclipse(e.peak),this.PrintEclipse(e),console.log("next:",e)},onLoad:function(a){var e=this;t=new n({key:"6DCBZ-AYZC3-ATE3O-YPOB5-MZ7LQ-QIBJ2"}),""==i.globalData.locationname?i.hasLoad().then((function(t){console.log("从首页获取了全局定位",i.globalData.latitude,i.globalData.longitude),e.getLocationByLonglat(i.globalData.latitude,i.globalData.longitude)})):(e.setData({locationname:i.globalData.locationname,latitude:parseFloat(i.globalData.latitude.toFixed(2)),longitude:parseFloat(i.globalData.longitude.toFixed(2))}),e.getContent());var o=new Date;e.setData({loadtime:o.Format("yyyy/MM/dd hh:mm")})},onReady:function(){},onShow:function(){i.globalData.locationname!=this.data.locationname&&null!=i.globalData.locationname&&(console.log("位置不一样",i.globalData.locationname),console.log(this.data.locationname),this.setData({locationname:i.globalData.locationname,city:i.globalData.city,latitude:parseFloat(i.globalData.latitude.toFixed(2)),longitude:parseFloat(i.globalData.longitude.toFixed(2))}),this.getContent())},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:"下一场月食是什么时候？",desc:"天文通月食模拟与计算器",path:"/pages/toolbox/lunareclipse"}}});
},{isPage:true,isComponent:true,currentFile:'pages/toolbox/lunareclipse.js'});require("pages/toolbox/lunareclipse.js");