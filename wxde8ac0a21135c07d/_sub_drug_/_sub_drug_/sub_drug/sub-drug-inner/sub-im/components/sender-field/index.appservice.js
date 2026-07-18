$gwx59_XC_109=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_109 || [];
function gz$gwx59_XC_109_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_109_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_109_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_109_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'class-name mt-sender'])
Z([[7],[3,'showMoreBtn']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_109_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_109_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_109=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_109=true;
var x=['./sub_drug/sub-drug-inner/sub-im/components/sender-field/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_109_1()
var h7IB=_n('view')
_rz(z,h7IB,'class',0,e,s,gg)
var o8IB=_v()
_(h7IB,o8IB)
if(_oz(z,1,e,s,gg)){o8IB.wxVkey=1
}
var c9IB=_v()
_(h7IB,c9IB)
if(_oz(z,2,e,s,gg)){c9IB.wxVkey=1
}
o8IB.wxXCkey=1
c9IB.wxXCkey=1
_(r,h7IB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_109";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_109();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/sub-im/components/sender-field/index.wxml'] = [$gwx59_XC_109, './sub_drug/sub-drug-inner/sub-im/components/sender-field/index.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/sub-im/components/sender-field/index.wxml'] = $gwx59_XC_109( './sub_drug/sub-drug-inner/sub-im/components/sender-field/index.wxml' );
	;__wxRoute = "sub_drug/sub-drug-inner/sub-im/components/sender-field/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_drug/sub-drug-inner/sub-im/components/sender-field/index.js";define("sub_drug/sub-drug-inner/sub-im/components/sender-field/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../utils/uploadImg.js"),t=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0});Component({options:{styleIsolation:"apply-shared"},externalClasses:["class-name"],properties:{placeholder:{type:String,value:"说点什么..."},initValue:{type:String,value:"",observer:function(e){this.setData({value:e})}},safeBottomHeight:{type:Number,value:0},confirmHold:{type:Boolean,value:!0},showMoreBtn:{type:Boolean,value:!0},keyboardWatch:{type:Boolean,value:!1},adjustPosition:{type:Boolean,value:!0,observer:function(e){this.setData({justPosition:e})}}},observers:{initValue:function(e){this.setData({value:e})}},data:{value:"",keyboardHeight:0,showMore:!1,justPosition:!0,cursorSpacing:25,needAutoClose:!1,maxlength:"-1"},attached:function(){var e=this;!this.properties.adjustPosition&&this.properties.keyboardWatch&&t.onKeyboardHeightChange((function(t){var o=t.height;e.triggerEvent("onFocus",{type:!0,value:o}),e.setKeyboard(o)}))},methods:{onInput:function(e){var t=e.detail.value;this.triggerEvent("inputing",{value:t}),this.setData({value:t})},submit:function(){this.triggerEvent("submit",{value:this.data.value}),this.setData({value:"",submit:!0})},showMoreClick:function(){var e=this;setTimeout((function(){var t=e.data.showMore;e.data.needAutoClose&&e.setData({needAutoClose:!1,showMore:!0}),e.setKeyboard(0,!t),e.properties.adjustPosition||(e.clickType=t?"closeMore":"showMore",e.triggerEvent("onBlur",{type:t?"":"show-more",value:t?0:210})),e.triggerEvent("showMore",{value:!t})}),500)},onFocus:function(e){this.clickType="";var t=e.detail.height;this.properties.adjustPosition||(this.data.showMore&&this.setData({needAutoClose:!0,showMore:!1}),t&&this.setKeyboard(Math.max(t-this.data.safeBottomHeight,0))),this.triggerEvent("onFocus",{type:!0,value:t})},onBlur:function(){this.data.needAutoClose&&this.setData({needAutoClose:!1,showMore:!1}),this.setData({keyboardHeight:0}),"showMore"!==this.clickType?this.triggerEvent("onBlur",{type:!1,value:0}):this.clickType=""},chooseImg:function(){var t=this;(0,e.uploadImg)(1,"dj-a26b3314d19dbbcb").then((function(e){var o=e[0];t.triggerEvent("uploadimage",{file:o.file,fileUrl:o.fileUrl})}))},setKeyboard:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.setData({showMore:t,keyboardHeight:e})}}});
},{isPage:false,isComponent:true,currentFile:'sub_drug/sub-drug-inner/sub-im/components/sender-field/index.js'});require("sub_drug/sub-drug-inner/sub-im/components/sender-field/index.js");