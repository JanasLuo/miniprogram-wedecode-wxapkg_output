$gwx46_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_7 || [];
function gz$gwx46_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_7=true;
var x=['./pages/ugc/travels/list.wxml','../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_7_1()
var lCB=e_[x[0]].i
_ai(lCB,x[1],e_,x[0],1,1)
var aDB=_v()
_(r,aDB)
var tEB=_oz(z,1,e,s,gg)
var eFB=_gd(x[0],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[0],2,14)
lCB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ugc/travels/list.wxml'] = [$gwx46_XC_7, './pages/ugc/travels/list.wxml'];else __wxAppCode__['pages/ugc/travels/list.wxml'] = $gwx46_XC_7( './pages/ugc/travels/list.wxml' );
	;__wxRoute = "pages/ugc/travels/list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ugc/travels/list.js";define("pages/ugc/travels/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[7842],{54271:function(e,t,s){var o=s(32180),a=s(57042),i=s(24460),n=s(20597),r=s(21867),l=s(99804),c=s(42598),d=(s(90201),s(2269)),h=function(e){var t=e.loadMoreFailed,s=e.hasNextPage,o=void 0!==s&&s,a=e.loadingRetryTaped,i=void 0===a?function(){}:a,n=e.isFromTravel,r=void 0!==n&&n;return wx.j("zjz"),(0,d.jsx)(l.XView,{className:"loading-more",children:t?(0,d.jsxs)(l.XView,{onClick:function(){return i()},children:[(0,d.jsx)(l.XIcon,{className:"loading-more-icon",type:"warn",color:"#999",size:"18"}),(0,d.jsx)(l.XText,{children:"加载失败, 请点击重试"})]}):(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(l.XIcon,{className:"loading-more-icon",type:"waiting",color:"#999",size:"18"}),(0,d.jsx)(l.XText,{children:o?"加载中...":r?"为保证内容时效性，仅展示近5年的游记~":"没有更多结果了"})]})})},u=function(e){function t(e){var s;return(0,a.Z)(this,t),(s=(0,n.Z)(this,t,[e])).districtId=0,s.orderField=2,s.hotPageIndex=1,s.latestPageIndex=1,s.pageCount=20,s.hotTravelCount=0,s.latestTravelCount=0,s.systemInfo={},s.pageId="10650074080",s.taroEnv="",s.state={selected:0,travelLists:[],loadMoreFailed:!1,scrollTop:0,isIphoneX:!1},s}return(0,r.Z)(t,e),(0,i.Z)(t,[{key:"onLoad",value:function(e){var t=e.districtId;if(this.taroEnv="mini",console.log("districtId",t),this.districtId=parseInt(t,10),this.fetchTravelList(),this.systemInfo=this.cwx.util.systemInfo,this.systemInfo&&"model"in this.systemInfo){var s=this.systemInfo.model;console.log("model",s,-1!==s.search("iPhone X"),-1!==s.search("iPhone 12")),this.setState({isIphoneX:-1!==s.search("iPhone X")||-1!==s.search("iPhone 12")})}console.log("this.taroEnv: ",this.taroEnv)}},{key:"componentDidMount",value:function(){wx.j("rgA"),console.log("travels/list")}},{key:"dateFormat",value:function(){wx.j("rtp");var e=new Date,t=e.getFullYear(),s=e.getMonth()+1,o=e.getDate(),a=e.getHours(),i=e.getMinutes(),n=e.getSeconds();return t+"-"+(s<10?"0"+s:s)+"-"+(o<10?"0"+o:o)+" "+(a<10?"0"+a:a)+":"+(i<10?"0"+i:i)+":"+(n<10?"0"+n:n)}},{key:"fetchTravelList",value:function(){var e=this;wx.j("poo");var t=this.taroEnv,s=this.state,o=s.selected,a=s.travelLists,i=0,n=!1;0===o?(this.orderField=2,i=this.hotPageIndex,(0===this.hotTravelCount||this.pageCount*(i-1)<this.hotTravelCount)&&(n=!0)):1===o&&(this.orderField=0,i=this.latestPageIndex,(0===this.latestTravelCount||this.pageCount*(i-1)<this.latestTravelCount)&&(n=!0)),n&&this.cwx.request({url:"/restapi/soa2/10129/GetTravelListForMobile",data:{DistrictId:this.districtId,OrderByField:this.orderField,PageIndex:i,PageSize:this.pageCount,PhotoWidth:640,PhotoHeight:320,TemplateVersion:2,PoiId:"",CompanionTypeList:"",Keyword:"",RecommendTypeList:"",TravelDaysMax:"-1",TravelDaysMin:"-1",TravelMonth:""},success:function(s){if(wx.j("F1A"),console.log("GetTravelListForMobile_res",s),s.data&&s.data.ResponseStatus&&"Success"===s.data.ResponseStatus.Ack&&s.data.Result){var o=s.data,i=o.Result,n=o.TotalCount,r=o.NewTravelCount,l=o.DistrictName;e.setState({travelLists:a.concat(i)}),e.hotTravelCount=n,e.latestTravelCount=r;var c=l;void 0===c&&(c="");for(var d=[],h=0;h<3;h++){var u=i[h];u&&d.push(u.CoverImageUrl)}"swan"===t&&Taro.setPageInfo({title:c+"旅游游记,"+c+"游记攻略,"+c+"精品/热门/最新游记推荐【携程攻略】",keywords:c+"游记,"+c+"游记攻略,"+c+"旅游游记,"+c+"热门游记,"+c+"精品游记,"+c+"游记推荐",description:c+"游记攻略，携程攻略社区! 百万旅行家与驴友分享"+c+"旅游心得、旅行玩法、游玩天数、行程路线、必去景点、美食推荐、当地特产、旅游花费等实用信息。要旅行，从携程开始。",releaseDate:e.dateFormat(),image:d})}else e.setState({loadMoreFailed:!0})},fail:function(t){wx.j("G4a"),console.log("GetTravelListForMobile_e",t),e.setState({loadMoreFailed:!0})}})}},{key:"setHotList",value:function(){var e=this;wx.j("1mn"),console.log("setHotList"),this.hotPageIndex=1,this.setState({selected:0,travelLists:[],scrollTop:Math.random()},(function(){wx.j("3Gy"),e.fetchTravelList()}))}},{key:"setLatestList",value:function(){var e=this;wx.j("bP6"),console.log("setLatestList"),this.latestPageIndex=1,this.setState({selected:1,travelLists:[],scrollTop:Math.random()},(function(){wx.j("zHV"),e.fetchTravelList()}))}},{key:"onScrollToLower",value:function(){wx.j("GcD"),console.log("onScrollToLower");var e=this.state.selected;0===e?this.hotPageIndex++:1===e&&this.latestPageIndex++,this.fetchTravelList()}},{key:"loadingRetryTaped",value:function(){wx.j("bYh"),this.fetchTravelList()}},{key:"jumpDetail",value:function(e){if(wx.j("qXu"),"swan"===this.taroEnv)this.navigateTo({url:"/pages/gs/travels/detail",data:{id:e}});else{var t="https://m.ctrip.com/webapp/you/travels/wx1/"+e+".html?fromMiniApp=true&autoawaken=close&popup=close";this.cwx.component.cwebview({data:{url:encodeURIComponent(t),isShareWebUrl:!0,shareData:{}}})}}},{key:"render",value:function(){var e=this;wx.j("aRY");var t=this.state,s=t.selected,o=t.scrollTop,a=t.travelLists,i=t.loadMoreFailed,n=t.isIphoneX,r=!0,c=this.pageCount;if(0===s){var u=this.hotPageIndex,x=this.hotTravelCount;x>0&&c*u>=x&&(r=!1)}else if(1===s){var v=this.latestPageIndex,m=this.latestTravelCount;m>0&&c*v>=m&&(r=!1)}return(0,d.jsxs)(l.XView,{className:"container",children:[(0,d.jsx)("perinfo-protect-float",{}),(0,d.jsxs)(l.XView,{className:"filter",children:[(0,d.jsx)(l.XView,{className:"item "+(0===s?"theme-selected":"theme-unselected"),onClick:function(){return e.setHotList()},children:(0,d.jsx)(l.XText,{className:"hot-theme",children:"最热"})}),(0,d.jsx)(l.XView,{className:"item "+(1===s?"theme-selected":"theme-unselected"),onClick:function(){return e.setLatestList()},children:(0,d.jsx)(l.XText,{className:"hot-theme",children:"最新"})})]}),(0,d.jsx)(l.XView,{className:"content",style:n?{bottom:34}:{},children:(0,d.jsxs)(l.XScrollView,{className:"scrollview",scrollY:!0,scrollWithAnimation:!0,scrollTop:o,lowerThreshold:50,onScrollToLower:function(){return e.onScrollToLower()},children:[a&&a.length>0&&a.map((function(t,s){wx.j("zL7");var o=t.Id,a=t.Title,i=t.CoverImageUrl,n=t.VisitCount;return n>1e4?n=(n/1e4).toFixed(1)+"万":n>1e3&&(n=(n/1e3).toFixed(1)+"千"),(0,d.jsx)(l.XView,{className:"content-item",onClick:function(){return e.jumpDetail(o)},children:(0,d.jsxs)(l.XView,{className:"bg-view",children:[(0,d.jsx)(l.XText,{className:"gs-iconfont gs-icon-c-logo default-img"}),(0,d.jsx)(l.XImageExposure,{className:"pic",src:i,lazyLoad:!0,mode:"aspectFill"}),(0,d.jsxs)(l.XView,{className:"content-area",children:[(0,d.jsx)(l.XText,{className:"title",children:a}),(0,d.jsxs)(l.XView,{className:"read-view",children:[(0,d.jsx)(l.XText,{className:"gs-iconfont gs-icon-watch read-img"}),(0,d.jsx)(l.XText,{className:"read-count",children:n})]})]})]})},"content"+o)})),(0,d.jsx)(h,{loadMoreFailed:i,hasNextPage:r,isFromTravel:!0,loadingRetryTaped:function(){return e.loadingRetryTaped()}})]})})]})}}])}(c.Z);Page((0,o.createPageConfig)(u,"pages/ugc/travels/list",{root:{cn:[]}},{navigationBarTitleText:"携程攻略-游记列表",usingComponents:{"perinfo-protect-float":"@miniapp/cwx/component/perInfoProtectFloat/index",cimage:"/cwx/component/cimage/cimage"}}||{}))},79181:function(e){e.exports=require("../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../cwx/cwx")},71504:function(e){e.exports=require("../../../cwx/ext/cdnDowngrade/index")},65238:function(e){e.exports=require("../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../cwx/ext/performance/checkTTI")}},function(e){e.O(0,[3040,2107,1216,8592],(function(){return t=54271,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/ugc/travels/list.js'});require("pages/ugc/travels/list.js");