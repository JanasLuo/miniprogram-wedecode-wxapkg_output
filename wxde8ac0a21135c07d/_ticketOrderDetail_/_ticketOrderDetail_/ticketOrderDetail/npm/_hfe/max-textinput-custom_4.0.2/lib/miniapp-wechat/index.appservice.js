$gwx79_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_49 || [];
function gz$gwx79_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_49=true;
var x=['./ticketOrderDetail/npm/_hfe/max-textinput-custom_4.0.2/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_49_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/npm/_hfe/max-textinput-custom_4.0.2/lib/miniapp-wechat/index.wxml'] = [$gwx79_XC_49, './ticketOrderDetail/npm/_hfe/max-textinput-custom_4.0.2/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['ticketOrderDetail/npm/_hfe/max-textinput-custom_4.0.2/lib/miniapp-wechat/index.wxml'] = $gwx79_XC_49( './ticketOrderDetail/npm/_hfe/max-textinput-custom_4.0.2/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "ticketOrderDetail/npm/_hfe/max-textinput-custom_4.0.2/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/npm/_hfe/max-textinput-custom_4.0.2/lib/miniapp-wechat/index.js";define("ticketOrderDetail/npm/_hfe/max-textinput-custom_4.0.2/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../_babel/runtime_7.23.5/helpers/interopRequireDefault.js")(require("./fmtEvent")),t=["text","number","idcard","digit"];Component({data:{previousValue:""},properties:{className:{type:String,value:""},styleSheet:{type:String,value:""},placeholderColor:{type:String,value:"#999999"},multiline:{type:Boolean,value:!1},autoFocus:{type:Boolean,value:!1},editable:{type:Boolean,value:!0},fixed:{type:Boolean,value:!1},keyboardType:{type:String,value:"text"},maxLength:{type:Number,value:140},placeholder:{type:String,value:""},password:{type:Boolean,value:!1},secureTextEntry:{type:Boolean,value:!1},value:{type:String,value:""},defaultValue:{type:String,value:""},confirmType:{type:String,value:""},showCount:{type:Boolean,value:!0},selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1},accessibilityLabel:{type:String,value:""},accessibilityRole:{type:String,value:"textbox"},confirmHold:{type:Boolean,value:!1},holdKeyboard:{type:Boolean,value:!1},ajustPosition:{type:Boolean,value:!0},showConfirmBar:{type:Boolean,value:!0}},options:{styleIsolation:"apply-shared"},observers:{keyboardType:function(e){var t=this.properties.keyboardType,a=this.getKeyboardType(t),o=this.getKeyboardType(this.getRealKeyboardType(e));a!==o&&this.setData({keyboardType:o})}},attached:function(){var e=this.properties,t=e.value,a=e.defaultValue,o=e.keyboardType,r=this.getKeyboardType(o),i={previousValue:t||a};r!==o&&Object.assign(i,{keyboardType:r}),this.setData(i)},methods:{onBlur:function(t){var a=(0,e.default)(this.properties,t);this.triggerEvent("onBlur",a)},onFocus:function(t){var a=(0,e.default)(this.properties,t);this.triggerEvent("onFocus",a)},onConfirm:function(t){var a=(0,e.default)(this.properties,t);this.triggerEvent("onConfirm",a)},onInput:function(t){var a=(0,e.default)(this.properties,t);this.triggerEvent("onChangeText",a.detail.value)},getKeyboardType:function(e){return-1!==t.indexOf(e)?e:"text"},getRealKeyboardType:function(e){return"number-pad"===e?"number":"decimal-pad"===e?"digit":"idcard-pad"===e?"idcard":-1!==t.indexOf(e)?e:"text"}}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/npm/_hfe/max-textinput-custom_4.0.2/lib/miniapp-wechat/index.js'});require("ticketOrderDetail/npm/_hfe/max-textinput-custom_4.0.2/lib/miniapp-wechat/index.js");