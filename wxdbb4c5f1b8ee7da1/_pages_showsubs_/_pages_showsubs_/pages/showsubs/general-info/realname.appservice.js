$gwx14_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_53 || [];
function gz$gwx14_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'submitError'])
Z([3,'saveSuccess'])
Z([[7],[3,'errorTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_53=true;
var x=['./pages/showsubs/general-info/realname.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_53_1()
var x5O=e_[x[0]].j
var o6O=_n('view')
_rz(z,o6O,'class',0,e,s,gg)
var c8O=_mz(z,'add-realname',['bind:submitError',1,'bind:submitSuccess',1],[],e,s,gg)
_(o6O,c8O)
var f7O=_v()
_(o6O,f7O)
if(_oz(z,3,e,s,gg)){f7O.wxVkey=1
}
f7O.wxXCkey=1
_(r,o6O)
_ic(x[1],e_,x[0],e,s,r,gg);
x5O.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/general-info/realname.wxml'] = [$gwx14_XC_53, './pages/showsubs/general-info/realname.wxml'];else __wxAppCode__['pages/showsubs/general-info/realname.wxml'] = $gwx14_XC_53( './pages/showsubs/general-info/realname.wxml' );
	;__wxRoute = "pages/showsubs/general-info/realname";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/general-info/realname.js";define("pages/showsubs/general-info/realname.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MoviePage({val_cid:"c_movie_9s1k14tx",data:{id:0},onLoad:function(t){this.setData(t)},onShow:function(){},submitError:function(t){this.showTip(t.detail)},saveSuccess:function(){wx.navigateBack({url:"/pages/showsubs/general-info/index?id="+this.data.id+"&activeTab="+this.data.activeTab}),this.stats("b_plx1to7g"),this.stats("b_j9w9dzoe")},showTip:function(t){var i=this;this.setData({errorTips:t}),setTimeout((function(){return i.setData({errorTips:!1})}),1e3)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/general-info/realname.js'});require("pages/showsubs/general-info/realname.js");