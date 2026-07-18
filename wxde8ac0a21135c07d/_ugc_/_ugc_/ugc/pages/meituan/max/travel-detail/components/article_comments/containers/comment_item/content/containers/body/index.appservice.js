$gwx98_XC_136=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx98_XC_136 || [];
function gz$gwx98_XC_136_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx98_XC_136_1)return __WXML_GLOBAL__.ops_cached.$gwx98_XC_136_1
__WXML_GLOBAL__.ops_cached.$gwx98_XC_136_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$ready']])
Z([a,[[7],[3,'__tagId']],[3,'-271']])
Z([3,'comment-item-content-body-text'])
Z([1,3])
Z([[7],[3,'_s0']])
Z([[7],[3,'_d0']])
})(__WXML_GLOBAL__.ops_cached.$gwx98_XC_136_1);return __WXML_GLOBAL__.ops_cached.$gwx98_XC_136_1
}
__WXML_GLOBAL__.ops_set.$gwx98_XC_136=z;
__WXML_GLOBAL__.ops_init.$gwx98_XC_136=true;
var x=['./ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_item/content/containers/body/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx98_XC_136_1()
var lE2=_v()
_(r,lE2)
if(_oz(z,0,e,s,gg)){lE2.wxVkey=1
var aF2=_mz(z,'c-e9987c',['__tagId',1,'className',1,'numberOfLines',2,'styleSheet',3,'textContent',4],[],e,s,gg)
_(lE2,aF2)
}
lE2.wxXCkey=1
lE2.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx98_XC_136";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx98_XC_136();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_item/content/containers/body/index.wxml'] = [$gwx98_XC_136, './ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_item/content/containers/body/index.wxml'];else __wxAppCode__['ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_item/content/containers/body/index.wxml'] = $gwx98_XC_136( './ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_item/content/containers/body/index.wxml' );
	;__wxRoute = "ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_item/content/containers/body/index";__wxRouteBegin = true;__wxAppCurrentFile__="ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_item/content/containers/body/index.js";define("ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_item/content/containers/body/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../npm/@max/jsx2mp-runtime_1.0.11");Component((0,e.createComponent)((function(t){var n=t.contentText,a=t.replyUserName,s=t.commentLevel,c="".concat(3===s?"回复@".concat(a,"："):"").concat(n);this._updateChildProps("271",{className:"comment-item-content-body-text",numberOfLines:3,textContent:c,styleSheet:(0,e.createStyle)("",{type:"ellipsisStyle",value:3})}),this._updateData({_d0:c,_s0:(0,e.createStyle)((0,e.createStyle)("",{type:"ellipsisStyle",value:3}))}),this._updateMethods({})}),{}));
},{isPage:false,isComponent:true,currentFile:'ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_item/content/containers/body/index.js'});require("ugc/pages/meituan/max/travel-detail/components/article_comments/containers/comment_item/content/containers/body/index.js");