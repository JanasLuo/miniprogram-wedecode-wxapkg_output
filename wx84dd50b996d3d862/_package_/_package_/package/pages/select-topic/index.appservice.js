$gwx5_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_29 || [];
function gz$gwx5_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'!'],[[7],[3,'pageEmpty']]])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_29=true;
var x=['./package/pages/select-topic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_29_1()
var f3E=_n('view')
_rz(z,f3E,'class',0,e,s,gg)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,1,e,s,gg)){c4E.wxVkey=1
}
else{c4E.wxVkey=2
var h5E=_n('page-empty')
_(c4E,h5E)
}
c4E.wxXCkey=1
c4E.wxXCkey=3
_(r,f3E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/select-topic/index.wxml'] = [$gwx5_XC_29, './package/pages/select-topic/index.wxml'];else __wxAppCode__['package/pages/select-topic/index.wxml'] = $gwx5_XC_29( './package/pages/select-topic/index.wxml' );
	;__wxRoute = "package/pages/select-topic/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/select-topic/index.js";define("package/pages/select-topic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/toConsumableArray"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=(e=require("../../../requests/request"))&&e.__esModule?e:{default:e};Page({data:{pageIndex:1,pageSize:20,pageEnd:!1,pageLoading:!0,pageEmpty:!1,topicList:[]},onLoad:function(e){this.getTopicList()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){var e=this.data,t=e.pageEnd,a=e.pageLoading;t||a||this.getTopicList()},onShareAppMessage:function(){},getTopicList:function(e){var o=this;return n(t().mark((function e(){var n,r,s,p,c,u,g,d,l,f,h;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=o.data,r=n.pageIndex,s=n.pageSize,p=n.topicList,o.data.pageLoading=!0,o.setData({pageLoading:!0}),e.prev=3,c={pageIndex:r,pageSize:s,_appid:"minipro"},e.next=7,i.default.getTopicList({data:c});case 7:if(0==(u=e.sent).returncode){e.next=10;break}throw u;case 10:console.log(u),g=u.result,d=g.list,l=g.rowCount,d=d.map((function(e){var t=parseInt(e.pvCount)/1e4;return t>=1&&(e.pvCount=t.toFixed(1)+"w"),e})),f=[].concat(a(p),a(d)),h=f.length>=l,o.setData({topicList:f,pageIndex:h?r:r+1,pageEnd:h}),e.next=22;break;case 18:e.prev=18,e.t0=e.catch(3),console.log(e.t0),o.setData({topicList:[],pageEnd:!1,pageEmpty:!0});case 22:return e.prev=22,o.setData({pageLoading:!1}),e.finish(22);case 25:case"end":return e.stop()}}),e,null,[[3,18,22,25]])})))()},clickTopic:function(e){var t=e.currentTarget.dataset.item,a=getCurrentPages();a[a.length-2].setData({selectedTopic:t}),wx.navigateBack({delta:1})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/select-topic/index.js'});require("package/pages/select-topic/index.js");