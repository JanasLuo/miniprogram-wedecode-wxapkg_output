$gwx26_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx26_XC_0 || [];
function gz$gwx26_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx26_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx26_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx26_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[6],[[7],[3,'activity']],[3,'status']],[[6],[[7],[3,'STATUS']],[3,'OK']]])
})(__WXML_GLOBAL__.ops_cached.$gwx26_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx26_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx26_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx26_XC_0=true;
var x=['./pages/memberActivity/detail.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx26_XC_0_1()
var oB=e_[x[0]].j
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
xC.wxXCkey=1
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx26_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx26_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/memberActivity/detail.wxml'] = [$gwx26_XC_0, './pages/memberActivity/detail.wxml'];else __wxAppCode__['pages/memberActivity/detail.wxml'] = $gwx26_XC_0( './pages/memberActivity/detail.wxml' );
	;__wxRoute = "pages/memberActivity/detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/memberActivity/detail.js";define("pages/memberActivity/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../scripts/activity/api"),i=require("./static/_constant"),a=getApp();a.MoviePage({val_cid:"c_t2fqcq6a",data:{},onLoad:function(t){this.options=t,this.loadActivity()},loginRefresh:function(){this.loadActivity()},loadActivity:function(){var e=this;if(a.$user.token){var o=this.options.activityId;this.loading(!0),t.activityApi.getActivityInfo(o).then((function(a){var o=a.data;e.loading(!1),o?wx.showShareMenu&&wx.showShareMenu({}):wx.hideShareMenu&&wx.hideShareMenu();var s=o.status,n=o.activityName,c=void 0===n?"":n;s!==i.STATUS.OK?(o.btnText=i.POPSETTING[s].btnText,wx.setNavigationBarTitle({title:c}),e.setData({activity:o,STATUS:i.STATUS})):t.activityGoto.gotoActivityUrl(o)}))}},onShareAppMessage:function(t){var i=this.data.activity,e=this.options.activityId;if(i){var o=i.shareImageUrl,s=i.activityName,n="pages/memberActivity/detail?activityId="+e;return{path:"pages/movie/index?"+a.shareParams({redirect:"/"+n}),imageUrl:o,title:s}}},gotoTap:function(e){this.data.activity.status===i.STATUS.UNGRADE?a.goto("https://m.maoyan.com/apollo/vip?growth=true"):"list"===this.options.from?wx.navigateBack():t.activityGoto.gotoActivityList()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/memberActivity/detail.js'});require("pages/memberActivity/detail.js");