$gwx25_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_0 || [];
function gz$gwx25_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'image'])
Z([3,'widthFix'])
Z([3,'https://images4.c-ctrip.com/img3/marketing/2017/08/wx_marathon/user_photo03.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_0=true;
var x=['./pages/market/unlimitQRCode/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_0_1()
var oB=_mz(z,'cimage',['class',0,'mode',1,'src',1],[],e,s,gg)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/unlimitQRCode/index.wxml'] = [$gwx25_XC_0, './pages/market/unlimitQRCode/index.wxml'];else __wxAppCode__['pages/market/unlimitQRCode/index.wxml'] = $gwx25_XC_0( './pages/market/unlimitQRCode/index.wxml' );
	;__wxRoute = "pages/market/unlimitQRCode/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/unlimitQRCode/index.js";define("pages/market/unlimitQRCode/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../cwx/cwx.js"),t=require("./../common/utils");(0,e.CPage)({pageId:"10320667769",data:{},onLoad:function(e){var t=e.scene?decodeURIComponent(e.scene):"";this.ubtTrace(101070,{scene:t}),t&&this.getSceneConfig(t)},getSceneConfig:function(t){wx.j("Oop");var r,a=this,i=new Date;r={appid:e.cwx.appId,scene:t,path:this.route,exInfo:null},this.ubtTrace(101069,{request:r,requestTime:i}),e.cwx.request({url:"/restapi/soa2/12673/exchangeAppPath",method:"POST",data:r,success:function(e){wx.j("IQM"),e&&e.data&&e.data.ResponseStatus&&"Success"==e.data.ResponseStatus.Ack?0==Number(e.data.errcode)?a.goTargetUrl(e.data.fullpath):(a.ubtTrace(101100,{timeDuration:new Date-i+"ms",errcode:e.data.errcode,errmsg:e.data.errmsg}),a.goHome()):(a.ubtTrace(101064,{timeDuration:new Date-i+"ms",response:JSON.stringify(e||"")}),a.goHome())},fail:function(e){wx.j("uV2"),a.ubtTrace(101065,{timeDuration:new Date-i+"ms",response:"错误信息："+e}),a.goHome()}})},goTargetUrl:function(r){wx.j("BAb");var a=this;if(-1!==r.indexOf("pages/home/homepage"))e.cwx.reLaunch({url:"/"+r.trim()});else if(r.includes("pages/you/destination/destination")||r.includes("pages/you/lvpaiHome/lvpaiHome")||r.includes("pages/schedule/index/index")||r.includes("pages/myctrip/index/index")){var i=decodeURIComponent(r);e.cwx.mkt.setUnion({allianceid:(0,t.getUrlQuery)(i,"allianceid")||"",sid:(0,t.getUrlQuery)(i,"sid")||"",ouid:(0,t.getUrlQuery)(i,"ouid")||"",sourceid:(0,t.getUrlQuery)(i,"sourceid")||""}),e.cwx.switchTab({url:"/"+r.trim()})}else r?e.cwx.redirectTo({url:"/"+r.trim(),fail:function(e){wx.j("lYe"),a.ubtTrace(101066,{targetUrl:r,errmsg:"错误信息："+(e.errMsg||e)}),a.goHome()}}):a.goHome()},goHome:function(){wx.j("2CE"),e.cwx.switchTab({url:"/pages/home/homepage"})}});
},{isPage:true,isComponent:true,currentFile:'pages/market/unlimitQRCode/index.js'});require("pages/market/unlimitQRCode/index.js");