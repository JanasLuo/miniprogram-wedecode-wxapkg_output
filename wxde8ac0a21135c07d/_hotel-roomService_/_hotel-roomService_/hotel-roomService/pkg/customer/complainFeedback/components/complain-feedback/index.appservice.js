$gwx34_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_54 || [];
function gz$gwx34_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'complain-feedback'])
Z([3,'input-illegal'])
Z([[7],[3,'isComplainIllegal']])
Z(z[2])
Z([[7],[3,'isRoomInfoIllegal']])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_54=true;
var x=['./hotel-roomService/pkg/customer/complainFeedback/components/complain-feedback/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_54_1()
var h1W=_n('view')
_rz(z,h1W,'class',0,e,s,gg)
var c3W=_n('view')
_rz(z,c3W,'class',1,e,s,gg)
var o4W=_v()
_(c3W,o4W)
if(_oz(z,2,e,s,gg)){o4W.wxVkey=1
}
var l5W=_v()
_(c3W,l5W)
if(_oz(z,3,e,s,gg)){l5W.wxVkey=1
}
o4W.wxXCkey=1
l5W.wxXCkey=1
_(h1W,c3W)
var o2W=_v()
_(h1W,o2W)
if(_oz(z,4,e,s,gg)){o2W.wxVkey=1
}
o2W.wxXCkey=1
_(r,h1W)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pkg/customer/complainFeedback/components/complain-feedback/index.wxml'] = [$gwx34_XC_54, './hotel-roomService/pkg/customer/complainFeedback/components/complain-feedback/index.wxml'];else __wxAppCode__['hotel-roomService/pkg/customer/complainFeedback/components/complain-feedback/index.wxml'] = $gwx34_XC_54( './hotel-roomService/pkg/customer/complainFeedback/components/complain-feedback/index.wxml' );
	;__wxRoute = "hotel-roomService/pkg/customer/complainFeedback/components/complain-feedback/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pkg/customer/complainFeedback/components/complain-feedback/index.js";define("hotel-roomService/pkg/customer/complainFeedback/components/complain-feedback/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isComplainIllegal:{type:Boolean,value:!1},isRoomInfoIllegal:{type:Boolean,value:!1},roomNo:{type:String,value:""}},data:{roomNoPlaceholder:"请输入您所在的房间号，以便问题处理",roomInfo:"",contentPlaceholder:"请输入您对本酒店的反馈或建议吧",content:"",isCanSubmit:!1,contentLength:0,roomNumberMaxLength:20,maxContentLength:300},observers:{contentLength:function(){var t=this.data,o=t.contentLength,n=t.maxContentLength;this.setData({isCanSubmit:o&&o<n+1})},roomNo:function(){var t=("功能预览"!==this.data?this.data:"").roomNo;this.setData({roomInfo:t})}},methods:{editComplain:function(t){var o=t.detail.value.replace(/[\r\n\s]/g,"");this.setData({contentLength:o.length,content:o})},editRoomInfo:function(t){var o=t.detail.value.replace(/[\r\n\s]/g,"");this.setData({roomInfo:o})},submit:function(){var t=this.data,o=t.isCanSubmit,n=t.content,e=t.roomInfo;o&&this.triggerEvent("clickSubmitButton",{content:n,roomInfo:e})},startInputComplain:function(){this.triggerEvent("startInputComplain")},startInputRoomNo:function(){this.triggerEvent("startInputRoomNo")}}});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/pkg/customer/complainFeedback/components/complain-feedback/index.js'});require("hotel-roomService/pkg/customer/complainFeedback/components/complain-feedback/index.js");