$gwx51_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx51_XC_5 || [];
function gz$gwx51_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx51_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx51_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx51_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx51_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx51_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx51_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx51_XC_5=true;
var x=['./pages/carNew/isd/subPages/sharePoster/index.wxml','../../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx51_XC_5_1()
var o6=e_[x[0]].i
_ai(o6,x[1],e_,x[0],1,1)
var f7=_v()
_(r,f7)
var c8=_oz(z,1,e,s,gg)
var h9=_gd(x[0],c8,e_,d_)
if(h9){
var o0=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
f7.wxXCkey=3
h9(o0,o0,f7,gg)
gg.f=cur_globalf
}
else _w(c8,x[0],2,14)
o6.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx51_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx51_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/carNew/isd/subPages/sharePoster/index.wxml'] = [$gwx51_XC_5, './pages/carNew/isd/subPages/sharePoster/index.wxml'];else __wxAppCode__['pages/carNew/isd/subPages/sharePoster/index.wxml'] = $gwx51_XC_5( './pages/carNew/isd/subPages/sharePoster/index.wxml' );
	;__wxRoute = "pages/carNew/isd/subPages/sharePoster/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/carNew/isd/subPages/sharePoster/index.js";define("pages/carNew/isd/subPages/sharePoster/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[6998],{88996:function(e,r,t){var n=t(32180),o=t(57042),i=t(24460),a=t(20597),c=t(21867),s=t(90201),u=t(92954),l=t.n(u),x=t(71515),f=t(19153),d=t(90139),p=t(42663),w=t(46581),g=t(39741),m=t(74263),j=t(95440),h=t(2269),v=function(){wx.j("Kb9");var e=(0,p.Z)((function(e){return e.shareInfo})),r=(0,s.useCallback)((function(){wx.j("k70"),null!=e&&e.posterUrl&&l().downloadFile({url:e.posterUrl,success:function(e){var r=e.tempFilePath;wx.j("I8j"),r&&l().saveImageToPhotosAlbum({filePath:r,success:function(){wx.j("C1T"),l().showToast({title:"保存成功",duration:2e3})},fail:function(){wx.j("IEq"),l().showToast({title:"保存失败，请检查权限",duration:2e3,icon:"none"})}})}})}),[null==e?void 0:e.posterUrl]);return(0,h.jsxs)(x.View,{className:(0,f.classnames)("page-container",(0,w.getOsName)()),children:[(null==e?void 0:e.posterUrl)&&(0,h.jsx)(x.Image,{mode:"widthFix",className:"poster-image",src:e.posterUrl}),(0,h.jsx)(d.Z,{layout:!0,justifyCenter:!0,className:"footer-buttons",children:(0,h.jsxs)(d.Z,{layout:!0,vertical:!0,center:!0,onClick:r,children:[(0,h.jsx)(x.Image,{className:"button-icon",src:j.ImageUrl.downLoad}),(0,h.jsx)(x.Text,{className:"button-text",children:"保存到本地"})]})})]})},b=function(e){function r(){return(0,o.Z)(this,r),(0,a.Z)(this,r,arguments)}return(0,c.Z)(r,e),(0,i.Z)(r,[{key:"getPageId",value:function(){var e;return wx.j("JJG"),null===(e=m.Channel.getPageId())||void 0===e||null===(e=e.SHARE_POSTER)||void 0===e?void 0:e.ID}},{key:"render",value:function(){return wx.j("iKc"),(0,h.jsx)(v,{})}}])}(g.Z),T=(0,s.memo)(b);Page((0,n.createPageConfig)(T,"pages/carNew/isd/subPages/sharePoster/index",{root:{cn:[]}},{navigationBarTitleText:"分享图片",navigationBarTextStyle:"black",navigationBarBackgroundColor:"#ffffff",backgroundColor:"#f4f4f4"}||{}))},95043:function(e){e.exports=require("../../../../../3rd/coffeebean.record.min.js")},79181:function(e){e.exports=require("../../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../../../cwx/cwx")},65238:function(e){e.exports=require("../../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../../cwx/ext/performance/checkTTI")},33675:function(e){e.exports=require("../../../../../cwx/cwx")},44353:function(e){e.exports=require("../../../../../cwx/cwx.js")},46346:function(e){e.exports=require("../../../../../cwx/ext/global")},2420:function(e){e.exports=require("../../../../../cwx/ext/perInfoProtect/checkRediToGuide")}},function(e){e.O(0,[7606,2107,1216,8592],(function(){return r=88996,e(e.s=r);var r})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/carNew/isd/subPages/sharePoster/index.js'});require("pages/carNew/isd/subPages/sharePoster/index.js");