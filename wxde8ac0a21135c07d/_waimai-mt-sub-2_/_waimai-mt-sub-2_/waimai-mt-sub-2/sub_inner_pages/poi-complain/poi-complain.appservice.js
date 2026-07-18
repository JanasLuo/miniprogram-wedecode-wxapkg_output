$gwx67_XC_117=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_117 || [];
function gz$gwx67_XC_117_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_117_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_117_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_117_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'complaintPreview']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_117_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_117_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_117=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_117=true;
var x=['./waimai-mt-sub-2/sub_inner_pages/poi-complain/poi-complain.wxml','../../pages/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_117_1()
var aF8B=_v()
_(r,aF8B)
if(_oz(z,0,e,s,gg)){aF8B.wxVkey=1
var tG8B=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,aF8B,gg);
tG8B.pop()
}
aF8B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_117";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_117();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/poi-complain/poi-complain.wxml'] = [$gwx67_XC_117, './waimai-mt-sub-2/sub_inner_pages/poi-complain/poi-complain.wxml'];else __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/poi-complain/poi-complain.wxml'] = $gwx67_XC_117( './waimai-mt-sub-2/sub_inner_pages/poi-complain/poi-complain.wxml' );
	;__wxRoute = "waimai-mt-sub-2/sub_inner_pages/poi-complain/poi-complain";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/sub_inner_pages/poi-complain/poi-complain.js";define("waimai-mt-sub-2/sub_inner_pages/poi-complain/poi-complain.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../waimai-mt/mt-app-adaptor.js").wx,t=require("../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js")(require("../../../waimai-mt/npm/babel/runtime7_2_0/regenerator/index.js")),i=require("../../../waimai-mt/npm/wmfe/mp-perf1_0_7-beta_1/index.js"),a=(require("../../../waimai-mt/npm/promise-polyfill6_0_2/promise.js"),require("../../../waimai-mt/api/index.js")),r=a.complaintPreview,s=a.complaintSubmit,n=require("../../../waimai-mt/utils/mix.js"),u=require("../../../waimai-mt/pages/base.js"),m={pageName:"refund-progress",data:{view_id:0,result:{},refund_record_list:[],complaintPreview:null,inputValue:""},onInputCaution:function(e){var t=e.detail.value;this.setData({inputValue:t})},submitForm:function(){var i;return t.default.async((function(a){for(;;)switch(a.prev=a.next){case 0:if(this.loading(!0),a.prev=1,this.data.inputValue){a.next=6;break}return this.toast({message:"请填写投诉内容"}),this.loading(!1),a.abrupt("return");case 6:return a.next=8,t.default.awrap(s({order_view_id:this.view_id,complaint_content:this.data.inputValue}));case 8:a.sent,a.next=15;break;case 11:a.prev=11,a.t0=a.catch(1),i=a.t0.message,this.toast({message:i});case 15:this.loading(!1),this.toast({message:"已收到您的投诉，客服会尽快与您联系，并为您处理"}),this.setTimeout((function(){e.navigateBack()}),1500);case 18:case"end":return a.stop()}}),null,this,[[1,11]])},loadComplaintPreview:function(){var e,i;return t.default.async((function(a){for(;;)switch(a.prev=a.next){case 0:return this.loading(!0),a.prev=1,a.next=4,t.default.awrap(r({order_view_id:this.view_id}));case 4:e=a.sent,this.setData({complaintPreview:e}),a.next=12;break;case 8:a.prev=8,a.t0=a.catch(1),i=a.t0.message,this.toast({message:i});case 12:this.loading(!1);case 13:case"end":return a.stop()}}),null,this,[[1,8]])},onLoad:function(e){var t=e.view_id;this.view_id=t,this.loadComplaintPreview()}};(0,i.page)(n(m,u));
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-2/sub_inner_pages/poi-complain/poi-complain.js'});require("waimai-mt-sub-2/sub_inner_pages/poi-complain/poi-complain.js");