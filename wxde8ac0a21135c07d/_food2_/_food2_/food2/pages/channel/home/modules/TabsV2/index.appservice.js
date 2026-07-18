$gwx54_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_57 || [];
function gz$gwx54_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([[7],[3,'_d4']])
Z([a,[[7],[3,'__tagId']],[3,'-108']])
Z([[7],[3,'_d2']])
Z([[7],[3,'_d3']])
Z([[7],[3,'_d0']])
Z([1,false])
Z([[7],[3,'_d1']])
Z([3,'_e0'])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_57=true;
var x=['./food2/pages/channel/home/modules/TabsV2/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_57_1()
var t7P=_v()
_(r,t7P)
if(_oz(z,0,e,s,gg)){t7P.wxVkey=1
var e8P=_v()
_(t7P,e8P)
if(_oz(z,1,e,s,gg)){e8P.wxVkey=1
var b9P=_mz(z,'_max_leez-tab',['__tagId',2,'activeIndex',1,'contentContainerStyle',2,'data',3,'enableAnimation',4,'mode',5,'onItemPress',6],[],e,s,gg)
_(e8P,b9P)
}
e8P.wxXCkey=1
e8P.wxXCkey=3
}
t7P.wxXCkey=1
t7P.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food2/pages/channel/home/modules/TabsV2/index.wxml'] = [$gwx54_XC_57, './food2/pages/channel/home/modules/TabsV2/index.wxml'];else __wxAppCode__['food2/pages/channel/home/modules/TabsV2/index.wxml'] = $gwx54_XC_57( './food2/pages/channel/home/modules/TabsV2/index.wxml' );
	;__wxRoute = "food2/pages/channel/home/modules/TabsV2/index";__wxRouteBegin = true;__wxAppCurrentFile__="food2/pages/channel/home/modules/TabsV2/index.js";define("food2/pages/channel/home/modules/TabsV2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../../npm/@max/jsx2mp-runtime_1.0.11"),a=require("../../../../npm/_max/mobx-max_1.0.2/lib/index.js"),r=require("../../../../npm/mobx_6.10.0/dist/index.js"),i=require("../../components/MainListRender/modules/Tab/context"),o=require("../../store/hooks"),s=require("../../utils/lx"),u=require("./constant");function c(){var a=(0,n.useContext)(i.TabContext),c=a.data,m=a.mode,d=a.activeIndex,_=a.onItemPress,b=a.isTabShow,p=a.onItemVisibleChange,T=(0,o.useOperateState)({key:"activeTab"}),v=t(T,2)[1],l=(0,o.useOperateStateCB)();(0,n.useEffect)((function(){if(b){var e=c.map((function(e,t){return t}));p(e)}}),[c,b,p]),this._updateChildProps("108",{data:(0,r.toJS)(c),mode:m,activeIndex:d,contentContainerStyle:u.CONTENT_CONTAINER_STYLE,enableAnimation:!1,onItemPress:function(t){(0,r.runInAction)((function(){null==_||_(t);var n={index:t,tab:a.activeTab};v.setActiveTab(n);var r=a.getBaseMcParams(t);(0,s.mcReport)(s.BID_TAB_MC,e(e({},r),{},{status:l("isHoverAtTop")?1:0}))}))}}),this._updateData({_d0:(0,r.toJS)(c),_d1:m,_d2:d,_d3:u.CONTENT_CONTAINER_STYLE,_d4:b}),this._updateMethods({_e0:function(t){(0,r.runInAction)((function(){null==_||_(t);var n={index:t,tab:a.activeTab};v.setActiveTab(n);var r=a.getBaseMcParams(t);(0,s.mcReport)(s.BID_TAB_MC,e(e({},r),{},{status:l("isHoverAtTop")?1:0}))}))}})}var m;m=(0,a.observer)(c),Component((0,n.createComponent)(m,{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'food2/pages/channel/home/modules/TabsV2/index.js'});require("food2/pages/channel/home/modules/TabsV2/index.js");