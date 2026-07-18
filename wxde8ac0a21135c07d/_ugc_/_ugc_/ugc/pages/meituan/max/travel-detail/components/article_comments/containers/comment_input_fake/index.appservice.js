$gwx98_XC_132=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx98_XC_132 || [];
function gz$gwx98_XC_132_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx98_XC_132_1)return __WXML_GLOBAL__.ops_cached.$gwx98_XC_132_1
__WXML_GLOBAL__.ops_cached.$gwx98_XC_132_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-113']])
Z([[7],[3,'_d0']])
Z([3,'comment_item_avatar'])
})(__WXML_GLOBAL__.ops_cached.$gwx98_XC_132_1);return __WXML_GLOBAL__.ops_cached.$gwx98_XC_132_1
}
__WXML_GLOBAL__.ops_set.$gwx98_XC_132=z;
__WXML_GLOBAL__.ops_init.$gwx98_XC_132=true;
var x=['./ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_input_fake/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx98_XC_132_1()
var l11=_v()
_(r,l11)
if(_oz(z,0,e,s,gg)){l11.wxVkey=1
var a21=_mz(z,'c-bd355e',['__tagId',1,'avatarUrl',1,'className',2],[],e,s,gg)
_(l11,a21)
}
l11.wxXCkey=1
l11.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx98_XC_132";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx98_XC_132();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_input_fake/index.wxml'] = [$gwx98_XC_132, './ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_input_fake/index.wxml'];else __wxAppCode__['ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_input_fake/index.wxml'] = $gwx98_XC_132( './ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_input_fake/index.wxml' );
	;__wxRoute = "ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_input_fake/index";__wxRouteBegin = true;__wxAppCurrentFile__="ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_input_fake/index.js";define("ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_input_fake/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../npm/_babel/runtime_7.21.0/helpers/interopRequireDefault.js"),r=require("../../../../../npm/@max/jsx2mp-runtime_1.0.11"),n=require("../../../../../npm/tslib_2.5.0/tslib.js"),i=require("../../../../store/index"),a=t(require("../../../../utils/TrackHelper")),o=require("../../../../utils/auth/index"),s=require("../../../../constants/index");Component((0,r.createComponent)((function(){var t,r,u=this,l=i.GlobalStore.useStore(),_=l.store,c=l.dispatch,d=l.actions,p=(null===(r=null===(t=null===o.getLoginInstance||void 0===o.getLoginInstance?void 0:(0,o.getLoginInstance)())||void 0===t?void 0:t.userInfo)||void 0===r?void 0:r.avatarURL)||s.DEFAULT_USER_AVATAR_URL;this._updateChildProps("113",{avatarUrl:p,className:"comment_item_avatar"}),this._updateData({_d0:p}),this._updateMethods({_e0:function(){return(0,n.__awaiter)(u,void 0,void 0,e().mark((function t(){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r={bid:"b_hotel_j4obipen_mc",param:{content_id:_.pageParams.articleId}},a.default.getInstance().lxMCTrack(r),c({type:d.SHOW_COMMENT_MODAL}),setTimeout((function(){c({type:d.SET_INPUT_MODAL_VISIBLE,payload:!0})}),100);case 2:case"end":return e.stop()}}),t)})))}})}),{events:["_e0"]}));
},{isPage:false,isComponent:true,currentFile:'ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_input_fake/index.js'});require("ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_input_fake/index.js");