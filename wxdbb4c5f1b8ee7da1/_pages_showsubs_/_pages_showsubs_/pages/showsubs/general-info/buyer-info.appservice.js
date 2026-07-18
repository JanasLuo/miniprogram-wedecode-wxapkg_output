$gwx14_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_47 || [];
function gz$gwx14_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([[7],[3,'areaCode']])
Z([3,'submitError'])
Z([3,'saveSuccess'])
Z([[7],[3,'projectId']])
Z([[7],[3,'errorTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_47=true;
var x=['./pages/showsubs/general-info/buyer-info.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_47_1()
var o6N=e_[x[0]].j
var l7N=_n('view')
_rz(z,l7N,'class',0,e,s,gg)
var t9N=_mz(z,'add-buyerInfo',['areaCode',1,'bind:submitError',1,'bind:submitSuccess',2,'projectId',3],[],e,s,gg)
_(l7N,t9N)
var a8N=_v()
_(l7N,a8N)
if(_oz(z,5,e,s,gg)){a8N.wxVkey=1
}
a8N.wxXCkey=1
_(r,l7N)
_ic(x[1],e_,x[0],e,s,r,gg);
o6N.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/general-info/buyer-info.wxml'] = [$gwx14_XC_47, './pages/showsubs/general-info/buyer-info.wxml'];else __wxAppCode__['pages/showsubs/general-info/buyer-info.wxml'] = $gwx14_XC_47( './pages/showsubs/general-info/buyer-info.wxml' );
	;__wxRoute = "pages/showsubs/general-info/buyer-info";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/general-info/buyer-info.js";define("pages/showsubs/general-info/buyer-info.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";require("../../../scripts/store");getApp().MoviePage({data:{id:0,projectId:0,areaCode:"86"},onShow:function(){},onLoad:function(t){var i=t.projectId;this.setData({projectId:i})},submitError:function(t){this.showTip(t.detail)},saveSuccess:function(){wx.navigateBack({url:"/pages/showsubs/general-info/index?id="+this.data.id+"&activeTab="+this.data.activeTab})},showTip:function(t){var i=this;this.setData({errorTips:t}),setTimeout((function(){return i.setData({errorTips:!1})}),1e3)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/general-info/buyer-info.js'});require("pages/showsubs/general-info/buyer-info.js");