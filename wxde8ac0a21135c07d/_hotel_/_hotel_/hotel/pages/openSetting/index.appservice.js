$gwx35_XC_163=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_163 || [];
function gz$gwx35_XC_163_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_163_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_163_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_163_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'open-setting-warp'])
Z([3,'open-setting-img'])
Z([3,'scaleToFill'])
Z([3,'https://p0.meituan.net/ingee/f7abd89a0dc9c354d6d5b18d768cba3783876.png'])
Z([[7],[3,'title']])
Z([[7],[3,'subTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_163_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_163_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_163=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_163=true;
var x=['./hotel/pages/openSetting/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_163_1()
var oTZB=_n('view')
_rz(z,oTZB,'class',0,e,s,gg)
var hWZB=_mz(z,'image',['class',1,'mode',1,'src',2],[],e,s,gg)
_(oTZB,hWZB)
var fUZB=_v()
_(oTZB,fUZB)
if(_oz(z,4,e,s,gg)){fUZB.wxVkey=1
}
var cVZB=_v()
_(oTZB,cVZB)
if(_oz(z,5,e,s,gg)){cVZB.wxVkey=1
}
fUZB.wxXCkey=1
cVZB.wxXCkey=1
_(r,oTZB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_163";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_163();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/openSetting/index.wxml'] = [$gwx35_XC_163, './hotel/pages/openSetting/index.wxml'];else __wxAppCode__['hotel/pages/openSetting/index.wxml'] = $gwx35_XC_163( './hotel/pages/openSetting/index.wxml' );
	;__wxRoute = "hotel/pages/openSetting/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/openSetting/index.js";define("hotel/pages/openSetting/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),t=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js"),o={userInfo:{info:"点击尝试获取用户信息",type:["userInfo"]},userLocation:{info:"点击尝试获取地理位置",type:["userLocation"]},all:{info:"点击尝试获取相应权限",type:["userInfo","userLocation"]},userWritePhotosAlbum:{info:"点击尝试获取保存到相册权限",type:["writePhotosAlbum"]}},n={userLocation:{info:"打开定位权限",title:"获取定位失败",subTitle:"请打开定位权限，或者检查网络环境",type:["userLocation"]}};t({data:{info:"",type:[],subTitle:"",title:"",backurl:i.Nifty.Config.getConfig().shareUrls[i.Nifty.Core.env.getEnv().hostEnv],completeRedirectTimeout:0},onLoad:function(e){var t=e.type,r=void 0===t?"":t,a=e.backurl,c=void 0===a?"":a,l=e.completeRedirectTimeout,s=void 0===l?0:l,u=e.source,d=void 0===u?"":u,p=e.qr,m=void 0===p?"":p,f=o[r];"roomCard"===d&&(this.qr=m,i.Nifty.Core.lx.pageView("c_hotel_60j90v9l",{custom:{qrcode_id:m}},{category:"hotel"}),"userLocation"===r&&(f=n[r])),f?(f.backurl=decodeURIComponent(c)||this.data.backurl,f.completeRedirectTimeout=s,this.setData(f)):this.completeHandle()},completeHandle:function(){var t=getCurrentPages()||[],i=this.data.backurl;setTimeout((function(){(null==t?void 0:t.length)>1?e.navigateBack({delta:1}):e.redirectTo({url:i})}),this.data.completeRedirectTimeout)},confirmSettinghandle:function(e){var t=e.authSetting,i=void 0===t?{}:t;this.data.type.every((function(e){return i["scope."+e]}))&&this.completeHandle()},openSettingHandle:function(){e.canIUse("openSetting")&&e.openSetting({complete:this.confirmSettinghandle})},mge:function(){this.qr&&i.Nifty.Core.lx.click("b_hotel_yllepqil_mc",{qrcode_id:this.qr},{category:"hotel"})}});
},{isPage:true,isComponent:true,currentFile:'hotel/pages/openSetting/index.js'});require("hotel/pages/openSetting/index.js");