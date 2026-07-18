$gwx33_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx33_XC_10 || [];
function gz$gwx33_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx33_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx33_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx33_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'widthFix'])
Z([[7],[3,'img']])
})(__WXML_GLOBAL__.ops_cached.$gwx33_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx33_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx33_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx33_XC_10=true;
var x=['./pages/market/directory/assistNew/poster.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx33_XC_10_1()
var cAI=_mz(z,'cimage',['mode',0,'src',1],[],e,s,gg)
_(r,cAI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx33_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx33_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/directory/assistNew/poster.wxml'] = [$gwx33_XC_10, './pages/market/directory/assistNew/poster.wxml'];else __wxAppCode__['pages/market/directory/assistNew/poster.wxml'] = $gwx33_XC_10( './pages/market/directory/assistNew/poster.wxml' );
	;__wxRoute = "pages/market/directory/assistNew/poster";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/directory/assistNew/poster.js";define("pages/market/directory/assistNew/poster.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../cwx/cwx.js"),o=require("../../common/utils"),n=require("../mktCommon/picture.js"),r=require("./model");function c(e){wx.j("Rj7");var t=e.replace("，",",").trim();return t?t.split(",").map((function(e){return e/2})):[0,0]}(0,i.CPage)({pageId:"10650061112",ubtCode:193800,keyname:"mkt_newAssistActivity",checkPerformance:!0,data:{renderData:null,poster:null,avatarUrl:"",activityId:""},onLoad:function(e){console.log(e);var t=decodeURIComponent(e.activityId),a=decodeURIComponent(e.qrUrl),i=e&&e.avatarUrl?decodeURIComponent(e.avatarUrl):this.data.defaultHeading,o=e&&e.nickName?decodeURIComponent(e.nickName):this.data.defaultName;this.setData({"poster.qrUrl":a,avatarUrl:i,nickName:o,activityId:t}),this.getActivityConfig(),this.logTrace("posterLoad",{actionMsg:"海报页PV"})},getActivityConfig:function(){var i=this;return a(e().mark((function a(){var o,d,l,s,g,m,u,p,v,h,f,w,C,I,y,x,k;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("PPS"),o=i,d=i.data.activityId,e.next=5,r.api.getActivityConfig({activityId:d});case 5:0==(l=e.sent).errcode?(s=l.activitlyConfig,g=l.activityCustomfields,m=t(t({},s),g),o.setData({renderData:m}),wx.setNavigationBarTitle({title:m.pageTitle}),u=m.headSize,p=m.headCoordinate,v=m.nicknameSize,h=m.nicknameColor,f=m.nicknameCoordinate,w=m.qrCodeSize,C=m.qrCodeCoordinate,console.log("headSize",u),console.log("headCoordinate",p),console.log("nicknameSize",v),console.log("nicknameColor",h),console.log("nicknameCoordinate",f),console.log("qrCodeSize",w),console.log("qrCodeCoordinate",C),v=v>0?v/2:0,h=h||"#333",I=c(f),u=u>0?u/2:0,y=c(p),w=w>0?w/2:0,x=c(C),(k=new n("mycanvas",375,603)).getImgInfo(o.data.renderData.posterBg,(function(e){wx.j("SFm"),k.drawImg(e.path,{left:0,top:0},{width:375,height:603}),k.drawText(decodeURIComponent(o.data.nickName),{size:v,color:h,align:"center"},{left:I[0],top:I[1]}),k.getImgInfo(o.data.avatarUrl,(function(e){wx.j("xfD"),k.imgToArc(e.path,{left:y[0]-u/2,top:y[1]-u/2},{width:u,height:u,radius:u/2}),k.draw(),k.getImgInfo(o.data.poster.qrUrl,(function(e){wx.j("3Rk"),k.imgToArc(e.path,{left:x[0]-w/2,top:x[1]-w/2},{width:w,height:w,radius:w/2}),k.draw((function(){wx.j("jT2"),k.canvasToImgPath((function(e){wx.j("476"),o.setData({img:e})}))}))}))}))}))):o.logTrace("getActivityConfig",{type:"error",result:l});case 7:case"end":return e.stop()}}),a)})))()},savePic:function(){wx.j("f2w"),o.toSave(this.data.img),this.logTrace("savepic")},logTrace:function(e){var a=this,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};wx.j("9EH");var n=this;e=e.split(",");try{i._.map(e,(function(e,r){var c,d;wx.j("LTw"),a.ubtTrace(a.ubtCode,t({actioncode:e,openid:i.cwx.cwx_mkt.openid,clientID:i.cwx.clientID,allianceid:null===(c=n.data.renderData)||void 0===c?void 0:c.allianceid,sid:null===(d=n.data.renderData)||void 0===d?void 0:d.sid,keyname:a.keyname,pageId:n.pageId,activityID:n.data.activityId},o))}))}catch(e){console.log(e)}}});
},{isPage:true,isComponent:true,currentFile:'pages/market/directory/assistNew/poster.js'});require("pages/market/directory/assistNew/poster.js");