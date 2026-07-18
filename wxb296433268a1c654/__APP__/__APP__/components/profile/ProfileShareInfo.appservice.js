$gwx_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_18 || [];
function gz$gwx_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_18=true;
var x=['./components/profile/ProfileShareInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_18_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/profile/ProfileShareInfo.wxml'] = [$gwx_XC_18, './components/profile/ProfileShareInfo.wxml'];else __wxAppCode__['components/profile/ProfileShareInfo.wxml'] = $gwx_XC_18( './components/profile/ProfileShareInfo.wxml' );
	;__wxRoute = "components/profile/ProfileShareInfo";__wxRouteBegin = true;__wxAppCurrentFile__="components/profile/ProfileShareInfo.js";define("components/profile/ProfileShareInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../B26897A0C2DFB9CFD40EFFA786590F17.js"),r=require("../../9A098844C2DFB9CFFC6FE043310A0F17.js"),a=n.defineComponent({__name:"ProfileShareInfo",props:{authorInfo:{}},emits:["success"],setup:function(a,i){var s=i.emit,o=a,c=s,u="",f="",l=[],m=n.ref(""),p=r.Image.profileHeaderBg,h=n.getCurrentInstance(),d=function(){var r=t(e().mark((function t(){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return(r=n.index.createCanvasContext("share-canvas",h)).setFillStyle("#000"),r.fillRect(0,0,400,320),e.next=4,function(e){return new Promise((function(t){n.index.getImageInfo({src:p,success:function(n){e.drawImage(n.path,0,0,400,320),t()}})}))}(r);case 4:n.index.getImageInfo({src:f,success:function(e){r.save(),r.beginPath(),r.arc(200,113,50,0,2*Math.PI),r.clip(),r.drawImage(e.path,150,63,100,100),r.restore(),r.beginPath(),r.arc(200,113,50.5,0,2*Math.PI),r.setStrokeStyle("rgba(255, 255, 255, 0.50)"),r.setLineWidth(1),r.stroke(),r.setFontSize(24),r.font='500 24px "PingFang SC"',r.setFillStyle("#FFF"),r.setTextAlign("center"),r.fillText(u,200,201),g(r,221)}});case 5:case"end":return e.stop()}}),t)})));return function(){return r.apply(this,arguments)}}(),g=function(e,t){var r=[],a=[];l.forEach((function(e){r.push(e.name),a.push(e.count)})),e.setFontSize(20),e.font="500 20px sans-serif";var i=a.map((function(t){return e.measureText(String(t)).width}));e.setFontSize(18),e.font="400 18px sans-serif";var s=r.map((function(t){return e.measureText(t).width})),o=r.map((function(e,t){return Math.max(s[t],i[t])})),u=(400-(o.reduce((function(e,t){return e+t}),0)+20*(o.length-1)))/2;r.forEach((function(n,r){e.setFontSize(20),e.font="500 20px sans-serif",e.setFillStyle("#FFF"),e.fillText(a[r],u+o[r]/2,t+20),e.setFontSize(18),e.font="400 18px sans-serif",e.setFillStyle("#FFF"),e.fillText(n,u+o[r]/2,t+20+20+8),u+=o[r]+20})),e.draw(!1,(function(){n.index.canvasToTempFilePath({canvasId:"share-canvas",success:function(e){m.value=e.tempFilePath,c("success",{imageUrl:e.tempFilePath})},fail:function(e){console.error(e)}},h)}))};return n.watch((function(){return o.authorInfo}),(function(e){if(e&&e.interactions&&e.basicInfo){var t=e.basicInfo,n=void 0===t?{}:t,a=e.interactions,i=void 0===a?[]:a;u=n.nickname||"",f=(n.images||"").replace("/webp","")||r.Image.defaultAvatar,l=i,d()}}),{immediate:!0}),function(e,t){return{}}}}),i=n._export_sfc(a,[["__scopeId","data-v-59457b25"]]);wx.createComponent(i);
},{isPage:false,isComponent:true,currentFile:'components/profile/ProfileShareInfo.js'});require("components/profile/ProfileShareInfo.js");