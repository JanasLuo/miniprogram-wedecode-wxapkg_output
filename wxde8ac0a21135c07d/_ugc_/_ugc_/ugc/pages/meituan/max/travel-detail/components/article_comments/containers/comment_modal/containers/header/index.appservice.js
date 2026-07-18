$gwx98_XC_144=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx98_XC_144 || [];
function gz$gwx98_XC_144_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx98_XC_144_1)return __WXML_GLOBAL__.ops_cached.$gwx98_XC_144_1
__WXML_GLOBAL__.ops_cached.$gwx98_XC_144_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([3,'_e0'])
Z([3,'__rax-view'])
Z([a,[[7],[3,'__tagId']],[3,'-149']])
Z([3,'comment-modal-header-close-btn-icon'])
Z([[7],[3,'_d1']])
})(__WXML_GLOBAL__.ops_cached.$gwx98_XC_144_1);return __WXML_GLOBAL__.ops_cached.$gwx98_XC_144_1
}
__WXML_GLOBAL__.ops_set.$gwx98_XC_144=z;
__WXML_GLOBAL__.ops_init.$gwx98_XC_144=true;
var x=['./ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_modal/containers/header/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx98_XC_144_1()
var eN3=_v()
_(r,eN3)
if(_oz(z,0,e,s,gg)){eN3.wxVkey=1
var bO3=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var oP3=_mz(z,'c-1e1318',['__tagId',3,'className',1,'source',2],[],e,s,gg)
_(bO3,oP3)
_(eN3,bO3)
}
eN3.wxXCkey=1
eN3.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx98_XC_144";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx98_XC_144();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_modal/containers/header/index.wxml'] = [$gwx98_XC_144, './ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_modal/containers/header/index.wxml'];else __wxAppCode__['ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_modal/containers/header/index.wxml'] = $gwx98_XC_144( './ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_modal/containers/header/index.wxml' );
	;__wxRoute = "ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_modal/containers/header/index";__wxRouteBegin = true;__wxAppCurrentFile__="ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_modal/containers/header/index.js";define("ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_modal/containers/header/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@max/jsx2mp-runtime_1.0.11"),t=require("../../../../../../store/index"),o=require("../../../../../../utils/dataFormat"),r={uri:require("../../../../../../constants/index").ICON_COMMENT_CLOSE_BTN};Component((0,e.createComponent)((function(e){var n=e.closeBtnOnClickHandler,a=t.GlobalStore.useStore().store.commentTotalNum||0;this._updateChildProps("149",{className:"comment-modal-header-close-btn-icon",source:r}),this._updateData({_d0:(0,o.dfViewCount)(a),_d1:r}),this._updateMethods({_e0:n})}),{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_modal/containers/header/index.js'});require("ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_modal/containers/header/index.js");