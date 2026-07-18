$gwx45_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_23 || [];
function gz$gwx45_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_23=true;
var x=['./pages/train/awakeMidPage/awakeMidPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_23_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/awakeMidPage/awakeMidPage.wxml'] = [$gwx45_XC_23, './pages/train/awakeMidPage/awakeMidPage.wxml'];else __wxAppCode__['pages/train/awakeMidPage/awakeMidPage.wxml'] = $gwx45_XC_23( './pages/train/awakeMidPage/awakeMidPage.wxml' );
	;__wxRoute = "pages/train/awakeMidPage/awakeMidPage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/awakeMidPage/awakeMidPage.js";define("pages/train/awakeMidPage/awakeMidPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../cwx/cwx"),e="https://images3.c-ctrip.com/train/2021/app/V8.40.6/maipiao/img-renwu.png";(0,t.CPage)({checkPerformance:!0,pageId:"",data:{appId:"",path:"",imgUrl:e,title:"该页面是跳转页面",btnTxt:"点击跳转活动页面",subtitle:"若未自动跳转，请点击下方按钮进行跳转"},onLoad:function(t){var o=this,a=t.appId,i=void 0===a?"":a,n=t.path,p=void 0===n?"":n,d=t.btnTxt,c=void 0===d?"点击跳转活动页面":d,s=t.subtitle,r=void 0===s?"若未自动跳转，请点击下方按钮进行跳转":s,h=t.title,m=void 0===h?"该页面是跳转页面":h,I=t.imgUrl,u=void 0===I?e:I;i=decodeURIComponent(i),p=decodeURIComponent(p),c=decodeURIComponent(c),r=decodeURIComponent(r),m=decodeURIComponent(m),u=decodeURIComponent(u),this.setData({appId:i,path:p,btnTxt:c,subtitle:r,title:m,imgUrl:u}),wx.nextTick((function(){wx.j("Bsw"),o.toOtherApp()}))},noop:function(){},toOtherApp:function(){wx.j("7tk"),this.data.appId&&this.data.path&&t.cwx.navigateToMiniProgram({appId:this.data.appId,path:this.data.path,envVersion:"release",success:function(){}})}});
},{isPage:true,isComponent:true,currentFile:'pages/train/awakeMidPage/awakeMidPage.js'});require("pages/train/awakeMidPage/awakeMidPage.js");