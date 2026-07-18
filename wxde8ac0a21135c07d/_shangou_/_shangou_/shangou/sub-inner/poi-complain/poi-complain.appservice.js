$gwx56_XC_166=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_166 || [];
function gz$gwx56_XC_166_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_166_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_166_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_166_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'complaintPreview']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_166_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_166_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_166=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_166=true;
var x=['./shangou/sub-inner/poi-complain/poi-complain.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_166_1()
var e4SB=_v()
_(r,e4SB)
if(_oz(z,0,e,s,gg)){e4SB.wxVkey=1
var b5SB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,e4SB,gg);
b5SB.pop()
}
e4SB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_166";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_166();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/sub-inner/poi-complain/poi-complain.wxml'] = [$gwx56_XC_166, './shangou/sub-inner/poi-complain/poi-complain.wxml'];else __wxAppCode__['shangou/sub-inner/poi-complain/poi-complain.wxml'] = $gwx56_XC_166( './shangou/sub-inner/poi-complain/poi-complain.wxml' );
	;__wxRoute = "shangou/sub-inner/poi-complain/poi-complain";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/sub-inner/poi-complain/poi-complain.js";define("shangou/sub-inner/poi-complain/poi-complain.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=(e(require("../../app.js")),require("../../adapter/index.js")),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),n=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,s=require("../../api/index.js"),u=s.complaintPreview,o=s.complaintSubmit,p=require("../../utils/mix.js"),c=require("../../pages/base.js"),l={pageName:"refund-progress",data:{view_id:0,result:{},refund_record_list:[],complaintPreview:null,inputValue:""},onInputCaution:function(e){var t=e.detail.value;this.setData({inputValue:t})},submitForm:function(){var e=this;return r(t().mark((function r(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.loading(!0),t.prev=1,e.data.inputValue){t.next=5;break}return e.toast({message:"请填写投诉内容"}),t.abrupt("return");case 5:return t.next=7,o({order_view_id:e.view_id,complaint_content:e.data.inputValue});case 7:t.next=13;break;case 9:t.prev=9,t.t0=t.catch(1),a=t.t0.message,e.toast({message:a});case 13:e.loading(!1),e.toast({message:"已收到您的投诉，客服会尽快与您联系，并为您处理"}),e._setTimeout((function(){i.navigateBack()}),1500);case 16:case"end":return t.stop()}}),r,null,[[1,9]])})))()},loadComplaintPreview:function(){var e=this;return r(t().mark((function r(){var a,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.loading(!0),t.prev=1,t.next=4,u({order_view_id:e.view_id});case 4:a=t.sent,e.setData({complaintPreview:a}),t.next=12;break;case 8:t.prev=8,t.t0=t.catch(1),i=t.t0.message,e.toast({message:i});case 12:e.loading(!1);case 13:case"end":return t.stop()}}),r,null,[[1,8]])})))()},onLoad:function(e){var t=e.view_id;this.view_id=t,this.loadComplaintPreview()}};(0,a.InitPage)(p(l,c),n);
},{isPage:true,isComponent:true,currentFile:'shangou/sub-inner/poi-complain/poi-complain.js'});require("shangou/sub-inner/poi-complain/poi-complain.js");