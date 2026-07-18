$gwx_XC_176=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_176 || [];
function gz$gwx_XC_176_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_176_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_176_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_176_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list-container'])
Z([[7],[3,'resultList']])
Z([3,'index'])
Z([3,'goToCoachDetail'])
Z([3,'list-item'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'resultList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_176_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_176_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_176=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_176=true;
var x=['./pages/venue/coachList/coachList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_176_1()
var bKYB=_n('view')
_rz(z,bKYB,'class',0,e,s,gg)
var xMYB=_v()
_(bKYB,xMYB)
var oNYB=function(cPYB,fOYB,hQYB,gg){
var cSYB=_mz(z,'coach-item',['bind:tap',3,'class',1,'data-index',2,'profile',3],[],cPYB,fOYB,gg)
_(hQYB,cSYB)
return hQYB
}
xMYB.wxXCkey=4
_2z(z,1,oNYB,e,s,gg,xMYB,'item','index','index')
var oLYB=_v()
_(bKYB,oLYB)
if(_oz(z,7,e,s,gg)){oLYB.wxVkey=1
}
oLYB.wxXCkey=1
_(r,bKYB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_176";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_176();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/venue/coachList/coachList.wxml'] = [$gwx_XC_176, './pages/venue/coachList/coachList.wxml'];else __wxAppCode__['pages/venue/coachList/coachList.wxml'] = $gwx_XC_176( './pages/venue/coachList/coachList.wxml' );
	;__wxRoute = "pages/venue/coachList/coachList";__wxRouteBegin = true;__wxAppCurrentFile__="pages/venue/coachList/coachList.js";define("pages/venue/coachList/coachList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("@/common/openCustomerServiceChat"),e=require("@/request/venue-server");Page({data:{venueId:"",resultList:[],loading:!1},onLoad:function(t){var e=t.venueId;this.setData({venueId:e}),this.loadNextPage()},initListData:function(){this.setData({resultList:[],loading:!1})},loadNextPage:function(){var t=this;if(!this.data.loading){this.setData({loading:!0});var a={venuesId:this.data.venueId,pageNum:1,pageSize:10};(0,e.reqVenuesCoachList)(a).then((function(e){var a=e.data.records;t.setData({resultList:a,loading:!1}),console.log(a,t.data.resultList,t.data.resultList.length,"resultList666666666666")}))}},goToCoachDetail:function(t){var e=t.currentTarget.dataset.index,a=this.data.resultList[e];wx.navigateTo({url:"/pages/coach/details/details?id="+a.id})},onOpenCustomerServiceChat:function(){(0,t.openCustomerServiceChat)()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/venue/coachList/coachList.js'});require("pages/venue/coachList/coachList.js");