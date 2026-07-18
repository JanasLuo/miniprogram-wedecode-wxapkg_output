$gwx67_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_89 || [];
function gz$gwx67_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'list']])
Z([[7],[3,'idx']])
Z([3,'poiView'])
Z(z[3])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'poi_id_str']])
Z([3,'evaluateEntry'])
Z([1,2])
Z([3,'closeInvalid'])
Z([3,'comment'])
Z([3,'delete'])
Z([3,'poiClick'])
Z(z[4])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_89=true;
var x=['./waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/list/list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_89_1()
var c2MB=_v()
_(r,c2MB)
var h3MB=function(c5MB,o4MB,o6MB,gg){
var a8MB=_mz(z,'midas-simple',['bind:impressionend',4,'data-index',1,'data-item',2,'data-poiid',3,'groupName',4,'skullFor',5],[],c5MB,o4MB,gg)
var t9MB=_mz(z,'evaluate',['bind:closeInvalid',10,'bind:comment',1,'bind:delete',2,'bind:poiClick',3,'bind:poiView',4,'prop',5],[],c5MB,o4MB,gg)
_(a8MB,t9MB)
_(o6MB,a8MB)
return o6MB
}
c2MB.wxXCkey=4
_2z(z,2,h3MB,e,s,gg,c2MB,'item','idx','{{idx}}')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_89";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/list/list.wxml'] = [$gwx67_XC_89, './waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/list/list.wxml'];else __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/list/list.wxml'] = $gwx67_XC_89( './waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/list/list.wxml' );
	;__wxRoute = "waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/list/list";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/list/list.js";define("waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/list/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../../../waimai-mt/mt-app-adaptor.js").Component,t=require("../../../../../waimai-mt/npm/wmfe/mp-perf1_0_7-beta_1/index.js");(t.perfFSTComponent?t.perfFSTComponent:i)({properties:{list:{type:Array,value:[]}},data:{num:0},methods:{poiClick:function(i){var t=i.detail,e=t.poi_id,a=t.scheme,r=t.biz_type,n=t.poi_id_str;this.triggerEvent("poiClick",{poi_id:e,scheme:a,biz_type:r,poi_id_str:n})},poiView:function(i){var t="";i&&i.currentTarget&&i.currentTarget.dataset?t=i.currentTarget.dataset.poiid:i&&i.target&&i.target.dataset&&(t=i.target.dataset.poiid),this.triggerEvent("poiView",{poi_id:t})},comment:function(i){var t=i.detail,e=t.can_additional,a=t.disable_additional_msg,r=t.wm_comment_id;this.triggerEvent("comment",{can_additional:e,disable_additional_msg:a,wm_comment_id:r})},delete:function(i){var t=i.detail,e=t.wm_comment_id,a=t.poi_id,r=t.poi_id_str;this.triggerEvent("delete",{wm_comment_id:e,poi_id:a,poi_id_str:r})},closeInvalid:function(i){var t=i.detail.wm_comment_id;this.triggerEvent("closeInvalid",{wm_comment_id:t})}},ready:function(){}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/list/list.js'});require("waimai-mt-sub-2/sub_inner_pages/evaluate-list/components/list/list.js");