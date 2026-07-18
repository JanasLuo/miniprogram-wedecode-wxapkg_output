$gwx34_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_70 || [];
function gz$gwx34_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'choice-question'])
Z([[2,'>'],[[7],[3,'questionAll']],[1,1]])
Z([[7],[3,'questionAll']])
Z([[7],[3,'questionIndex']])
Z([[7],[3,'isShowOpenQuestion']])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_70=true;
var x=['./hotel-roomService/pkg/customer/roomCard/components/nps/components/choice-question/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_70_1()
var xS1=_n('view')
_rz(z,xS1,'class',0,e,s,gg)
var oT1=_v()
_(xS1,oT1)
if(_oz(z,1,e,s,gg)){oT1.wxVkey=1
var cV1=_mz(z,'question-index',['questionAll',2,'questionIndex',1],[],e,s,gg)
_(oT1,cV1)
}
var fU1=_v()
_(xS1,fU1)
if(_oz(z,4,e,s,gg)){fU1.wxVkey=1
}
oT1.wxXCkey=1
oT1.wxXCkey=3
fU1.wxXCkey=1
_(r,xS1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pkg/customer/roomCard/components/nps/components/choice-question/index.wxml'] = [$gwx34_XC_70, './hotel-roomService/pkg/customer/roomCard/components/nps/components/choice-question/index.wxml'];else __wxAppCode__['hotel-roomService/pkg/customer/roomCard/components/nps/components/choice-question/index.wxml'] = $gwx34_XC_70( './hotel-roomService/pkg/customer/roomCard/components/nps/components/choice-question/index.wxml' );
	;__wxRoute = "hotel-roomService/pkg/customer/roomCard/components/nps/components/choice-question/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pkg/customer/roomCard/components/nps/components/choice-question/index.js";define("hotel-roomService/pkg/customer/roomCard/components/nps/components/choice-question/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0});Component({properties:{questionItem:{type:Object,observer:function(){this.init()}},questionOneByOne:{type:Boolean,value:!1},questionIndex:{type:Number,value:0},questionAll:{type:Number,value:0}},data:{optionTagList:[],choosedOptions:[],maxNumber:1,maxLength:300,isShowOpenQuestion:!1,otherAnswerResult:"",text:"",textLength:0,isEmbedFirstQuestion:!1,isModalFirstQuestion:!1},methods:{init:function(){this.cleanData();var t=this.data.questionItem,e=null==t?void 0:t.answerOptions,s=e&&e.map((function(t){return{optionClass:"optionTag",optionText:t}}))||[];t.otherOption&&s.push({optionClass:"optionTag",optionText:"其他"}),s.length&&this.setData({optionTagList:s});var o=(null==t?void 0:t.isFirstQuestion)||!1,i=o&&"embed"===t.showMode,n=o&&"modal"===t.showMode;this.setData({isEmbedFirstQuestion:i,isModalFirstQuestion:n})},cleanData:function(){this.setData({optionTagList:[],choosedOptions:[],maxNumber:1,maxLength:300,isShowOpenQuestion:!1,otherAnswerResult:"",text:"",textLength:0,isEmbedFirstQuestion:!1,isModalFirstQuestion:!1})},onChooseTag:function(e){var s=this.data.questionItem,o=e.currentTarget.dataset.info||{},i=s.maxNumber,n=this.data.choosedOptions,a=this.data.optionTagList,r=n.indexOf(o.optionText);if(-1===r&&(i>0||i)&&n.length===i)t.showToast({title:"最多选"+i+"项",icon:"none"});else{"其他"===o.optionText&&!n.includes("其他")&&this.setData({isShowOpenQuestion:!0}),"其他"===o.optionText&&n.includes("其他")&&this.setData({isShowOpenQuestion:!1}),-1!==r?n.splice(r,1):n.push(o.optionText);var h=this.data.questionOneByOne?"optionTag active red":"optionTag active",u=a.map((function(t){return t.optionClass=t.optionText===o.optionText&&"optionTag"===t.optionClass&&h||t.optionText===o.optionText&&t.optionClass===h&&"optionTag"||t.optionClass,t}));this.setData({choosedOptions:n,optionTagList:u}),!n.includes("其他")&&this.setData({otherAnswerResult:""});var p={answerValue:"",answerResult:n,otherAnswerResult:this.data.otherAnswerResult};this.triggerEvent("onScore",p)}},textInput:function(e){var s=e.detail.value.length,o=e.detail.value;if(s>this.data.maxLength)return t.showToast({title:"最多可输入"+this.data.maxLength+"个字",icon:"none"}),void this.setData({text:o.slice(0,this.data.maxLength),textLength:this.data.maxLength});this.setData({text:e.detail.value,textLength:s,otherAnswerResult:o});var i={answerValue:"",answerResult:this.data.choosedOptions,otherAnswerResult:this.data.otherAnswerResult};this.triggerEvent("onScore",i)}}});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/pkg/customer/roomCard/components/nps/components/choice-question/index.js'});require("hotel-roomService/pkg/customer/roomCard/components/nps/components/choice-question/index.js");