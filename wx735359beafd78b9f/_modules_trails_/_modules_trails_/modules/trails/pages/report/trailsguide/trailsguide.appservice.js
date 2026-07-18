$gwx18_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_36 || [];
function gz$gwx18_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
Z([3,'position: absolute;'])
Z([3,'dark'])
Z([3,'onReportPageTouch'])
Z([3,'trails-guide'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'subscribeBtnHide']]],[[2,'==='],[[7],[3,'type']],[1,'map']]])
Z([[7],[3,'timesTip']])
Z([[7],[3,'hidden']])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_36=true;
var x=['./modules/trails/pages/report/trailsguide/trailsguide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_36_1()
var oNK=_mz(z,'tms-navbar',['backgroundColor',0,'style',1,'styleName',1],[],e,s,gg)
_(r,oNK)
var lOK=_mz(z,'view',['bind:touchstart',3,'class',1],[],e,s,gg)
var aPK=_v()
_(lOK,aPK)
if(_oz(z,5,e,s,gg)){aPK.wxVkey=1
}
aPK.wxXCkey=1
_(r,lOK)
var oLK=_v()
_(r,oLK)
if(_oz(z,6,e,s,gg)){oLK.wxVkey=1
}
var cMK=_v()
_(r,cMK)
if(_oz(z,7,e,s,gg)){cMK.wxVkey=1
}
oLK.wxXCkey=1
cMK.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/report/trailsguide/trailsguide.wxml'] = [$gwx18_XC_36, './modules/trails/pages/report/trailsguide/trailsguide.wxml'];else __wxAppCode__['modules/trails/pages/report/trailsguide/trailsguide.wxml'] = $gwx18_XC_36( './modules/trails/pages/report/trailsguide/trailsguide.wxml' );
	;__wxRoute = "modules/trails/pages/report/trailsguide/trailsguide";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/pages/report/trailsguide/trailsguide.js";define("modules/trails/pages/report/trailsguide/trailsguide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=r(require("../../../../../@babel/runtime/regenerator")),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=r(require("../../../logic/report/controller")),n=r(require("../../../logic/report/gateway")),i=r(require("../../../logic/report/presenter")),s=r(require("../../../logic/Controller"));function r(e){return e&&e.__esModule?e:{default:e}}var c=new n.default,o=new i.default,u=new a.default(c,o);Page({data:{type:"",imgSrc:"",cdnBaseUrl:"https://static.img.tai.qq.com/mp/trailreport/",hidden:!1,TmplId:"TEmk5vlPQ2ePCqJjSIz-6HFt8voj5w0pVUXhGFnEghA",timesTip:!1,subscribeBtnHide:!1,date:"2021-01-07",time:"12:00",dateTimeArray:null,dateTime:null,dateTimeArray1:null,dateTime1:null,startYear:2e3,endYear:2021},onLoad:function(e){var t=this,a=e.type;this.setData({type:a});var n,i=new Date,s=i.getMonth()+1>10?i.getMonth()+1:"0".concat(i.getMonth()+1);n=i.getHours()>=18?i.getDate()>10?i.getDate()+1:"0".concat(i.getDate()+1):i.getDate()>10?i.getDate():"0".concat(i.getDate());var r="".concat(i.getFullYear(),"-").concat(s,"-").concat(n);this.setData({date:r}),u.getSubscribeCfg().then((function(e){t.setData({startVaildDate:r,endVaildDate:e.end,pushTime:e.pushTime})})),c.report({26:"E",27:"014",34:"map"===a?"subscribe":"trailguide"})},bindDateChange:function(e){var t=this;this.setData({date:e.detail.value});var a=new Date("".concat(this.data.date.replace(/-/g,"/")," ").concat(this.data.pushTime)).getTime()/1e3;u.reportSubscribe(a).then((function(){wx.showToast({title:"设置成功"}),t.setData({timesTip:!1,subscribeBtnHide:!0})})).catch((function(){t.setData({timesTip:!1,subscribeBtnHide:!0})}))},bindDateCancel:function(){var e=this,t=new Date("".concat(this.data.date.replace(/-/g,"/")," ").concat(this.data.pushTime)).getTime()/1e3;this.setData({timesTip:!1}),u.reportSubscribe(t).then((function(){e.setData({timesTip:!1,subscribeBtnHide:!0})})).catch((function(){e.setData({timesTip:!1,subscribeBtnHide:!0})}))},clickSubscribe:function(){if(this.setData({hidden:!0}),wx.requestSubscribeMessage){var e=this;wx.requestSubscribeMessage({tmplIds:[this.data.TmplId],success:function(t){e.setData({hidden:!1}),"accept"===t["TEmk5vlPQ2ePCqJjSIz-6HFt8voj5w0pVUXhGFnEghA"]&&e.setData({timesTip:!0})}})}},downloadImage:function(){var a=this;return t(e.default.mark((function t(){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,s.default.getSetting();case 2:if(!(n=e.sent).authSetting["scope.writePhotosAlbum"]){e.next=7;break}a.saveImage(),e.next=14;break;case 7:if(!1!==n.authSetting["scope.writePhotosAlbum"]){e.next=11;break}a.getSettingModal(),e.next=14;break;case 11:return e.next=13,s.default.getAuthorize();case 13:a.saveImage();case 14:case"end":return e.stop()}}),t)})))()},saveImage:function(){wx.downloadFile({url:"".concat(this.data.cdnBaseUrl,"map_guide.png"),success:function(e){wx.saveImageToPhotosAlbum({filePath:e.tempFilePath,success:function(){wx.showToast({title:"保存成功",icon:"success"})},fail:function(){wx.showToast({title:"保存失败",icon:"none"})}})},fail:function(){wx.showToast({title:"保存失败",icon:"none"})}})},getSettingModal:function(){try{s.default.getSettingModal(),this.openSave()}catch(e){s.default.showToastFail()}},catchTouchMove:function(){return!0},openSave:function(a,n){var i=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,s.default.openSetting();case 2:return e.next=4,i.downloadImage(a,n);case 4:case"end":return e.stop()}}),t)})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"downloadImage",type:"bind:tap"},{name:"clickSubscribe",type:"bind:tap"},{name:"bindDateCancel",type:"bind:cancel"},{name:"bindDateChange",type:"bind:change"}]});
},{isPage:true,isComponent:true,currentFile:'modules/trails/pages/report/trailsguide/trailsguide.js'});require("modules/trails/pages/report/trailsguide/trailsguide.js");