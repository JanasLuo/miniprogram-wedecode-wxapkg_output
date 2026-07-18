$gwx34_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_74 || [];
function gz$gwx34_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'title-wrap'])
Z([[2,'&&'],[[6],[[7],[3,'questionItem']],[3,'question']],[[2,'!'],[[6],[[7],[3,'questionItem']],[3,'isSubQue']]]])
Z([[2,'>'],[[7],[3,'questionAll']],[1,1]])
Z([[7],[3,'questionAll']])
Z([[7],[3,'questionIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_74=true;
var x=['./hotel-roomService/pkg/customer/roomCard/components/nps/components/open-question/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_74_1()
var tU2=_n('view')
_rz(z,tU2,'class',0,e,s,gg)
var eV2=_v()
_(tU2,eV2)
if(_oz(z,1,e,s,gg)){eV2.wxVkey=1
}
var bW2=_v()
_(tU2,bW2)
if(_oz(z,2,e,s,gg)){bW2.wxVkey=1
var oX2=_mz(z,'question-index',['questionAll',3,'questionIndex',1],[],e,s,gg)
_(bW2,oX2)
}
eV2.wxXCkey=1
bW2.wxXCkey=1
bW2.wxXCkey=3
_(r,tU2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pkg/customer/roomCard/components/nps/components/open-question/index.wxml'] = [$gwx34_XC_74, './hotel-roomService/pkg/customer/roomCard/components/nps/components/open-question/index.wxml'];else __wxAppCode__['hotel-roomService/pkg/customer/roomCard/components/nps/components/open-question/index.wxml'] = $gwx34_XC_74( './hotel-roomService/pkg/customer/roomCard/components/nps/components/open-question/index.wxml' );
	;__wxRoute = "hotel-roomService/pkg/customer/roomCard/components/nps/components/open-question/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pkg/customer/roomCard/components/nps/components/open-question/index.js";define("hotel-roomService/pkg/customer/roomCard/components/nps/components/open-question/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0});Component({properties:{questionItem:{type:Object,observer:function(){this.init()}},questionIndex:{type:Number,value:0},questionAll:{type:Number,value:0},questionOneByOne:{type:Boolean,value:!1}},data:{text:"",textLength:0,maxLength:300,isEmbedFirstQuestion:!1,isModalFirstQuestion:!1},methods:{init:function(){this.cleanData();var t=this.data.questionItem,e=(null==t?void 0:t.isFirstQuestion)||!1,i=e&&"embed"===t.showMode,a=e&&"modal"===t.showMode;this.setData({isEmbedFirstQuestion:i,isModalFirstQuestion:a})},cleanData:function(){this.setData({text:"",textLength:0,maxLength:300,isEmbedFirstQuestion:!1,isModalFirstQuestion:!1})},textInput:function(e){var i=e.detail.value.length;if(i>this.data.maxLength)return t.showToast({title:"最多可输入"+this.data.maxLength+"个字",icon:"none"}),void this.setData({text:e.detail.value.slice(0,this.data.maxLength),textLength:this.data.maxLength});this.setData({text:e.detail.value,textLength:i});var a=e.detail.value;this.triggerEvent("onScore",{answerValue:"",answerResult:[],otherAnswerResult:a})}}});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/pkg/customer/roomCard/components/nps/components/open-question/index.js'});require("hotel-roomService/pkg/customer/roomCard/components/nps/components/open-question/index.js");