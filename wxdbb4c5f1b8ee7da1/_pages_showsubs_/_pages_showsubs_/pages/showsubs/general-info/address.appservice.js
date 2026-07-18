$gwx14_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_46 || [];
function gz$gwx14_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'closeNavigationBack'])
Z([3,'showNavigationBack'])
Z([3,'submitError'])
Z([3,'saveSuccess'])
Z([1,false])
Z([[7],[3,'info']])
Z([[7],[3,'errorTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_46=true;
var x=['./pages/showsubs/general-info/address.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_46_1()
var f1N=e_[x[0]].j
var c2N=_n('view')
_rz(z,c2N,'class',0,e,s,gg)
var o4N=_mz(z,'address-edit',['bind:closeNavigationBack',1,'bind:showNavigationBack',1,'bind:submitError',2,'bind:submitSuccess',3,'hasMarginTop',4,'info',5],[],e,s,gg)
_(c2N,o4N)
var h3N=_v()
_(c2N,h3N)
if(_oz(z,7,e,s,gg)){h3N.wxVkey=1
}
h3N.wxXCkey=1
_(r,c2N)
_ic(x[1],e_,x[0],e,s,r,gg);
f1N.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/general-info/address.wxml'] = [$gwx14_XC_46, './pages/showsubs/general-info/address.wxml'];else __wxAppCode__['pages/showsubs/general-info/address.wxml'] = $gwx14_XC_46( './pages/showsubs/general-info/address.wxml' );
	;__wxRoute = "pages/showsubs/general-info/address";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/general-info/address.js";define("pages/showsubs/general-info/address.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var a=arguments[i];for(var s in a)Object.prototype.hasOwnProperty.call(a,s)&&(t[s]=a[s])}return t},i=getApp(),a=require("../../../scripts/store");i.MoviePage({val_cid:"c_movie_vymluwwe",data:{id:0,showBack:!0,info:{}},onShow:function(){this.initEditInfo()},onLoad:function(t){this.setData(t);var a=i.$systemInfo;this.setData({showBackContainer:getCurrentPages().length>1,navigtaionHeight:a.statusBarHeight})},submitError:function(t){this.showTip(t.detail)},saveSuccess:function(){this.stats("b_p64rxads"),this.stats("b_pih6xg5p"),wx.navigateBack({url:"/pages/showsubs/general-info/index?id="+this.data.id+"&activeTab="+this.data.activeTab})},initEditInfo:function(){var i=this.data.listLength,s=a.get("_address_edit_info");s?this.setData({info:t({},s),regionText:s.regionText}):"0"===i&&this.setData({info:{isDefault:!0,firstAdd:!0}})},showTip:function(t){var i=this;this.setData({errorTips:t}),setTimeout((function(){return i.setData({errorTips:!1})}),1e3)},closeNavigationBack:function(){this.setData({showBack:!1})},showNavigationBack:function(){this.setData({showBack:!0})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/general-info/address.js'});require("pages/showsubs/general-info/address.js");