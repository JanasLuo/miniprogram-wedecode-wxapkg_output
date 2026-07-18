$gwx1_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_43 || [];
function gz$gwx1_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'phoneCodeOptions']],[[2,'>'],[[6],[[7],[3,'phoneCodeOptions']],[3,'length']],[1,1]]])
Z([3,'onOpenFollowerTelPrefix'])
Z([[7],[3,'flowerPhonePrefix']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_43=true;
var x=['./package/preview/flower-phone/flower-phone.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_43_1()
var oDV=_v()
_(r,oDV)
if(_oz(z,0,e,s,gg)){oDV.wxVkey=1
var fEV=_mz(z,'select-phone-prefix',['bindonOpenPrefixModal',1,'currPrefix',1,'needShowModal',2],[],e,s,gg)
_(oDV,fEV)
}
oDV.wxXCkey=1
oDV.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/flower-phone/flower-phone.wxml'] = [$gwx1_XC_43, './package/preview/flower-phone/flower-phone.wxml'];else __wxAppCode__['package/preview/flower-phone/flower-phone.wxml'] = $gwx1_XC_43( './package/preview/flower-phone/flower-phone.wxml' );
	;__wxRoute = "package/preview/flower-phone/flower-phone";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/flower-phone/flower-phone.js";define("package/preview/flower-phone/flower-phone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{flowerPhonePrefix:{type:String,value:86},phoneCodeOptions:{type:Array,value:[]},flowerPhone:{type:String,value:null,observer:function(e,n){e!==n&&(this.setData({flowerPhone:e,_flowerPhone:e}),this.triggerEvent("onFlowerMessageChange",{phone:e}))}},isFlowerFocus:{type:Boolean,value:!1}},data:{},methods:{onInputChange:function(e){var n=e.detail.value;this.setData({_flowerPhone:n})},onBlurPhone:function(e){var n=e.detail.value,o=this.data.flowerPhonePrefix,t=null,r=o?Number(o):"",a=0;switch(Number(r)){case 86:t=/\d{11}/,a=11;break;case 852:case 853:t=/\d{8}/,a=8;break;case 886:t=/\d{9}/,a=9;break;default:t=/\d{11}/,a=11}t.test(n)&&String(n).length===a||wx.showToast({title:"请输入正确的手机号",icon:"none"}),this.triggerEvent("onFlowerMessageChange",{phone:n})},onBlurMessage:function(e){this.triggerEvent("onFlowerMessageChange",{message:e.detail.value.slice(0,50)})},onInputMessage:function(e){e.detail.value.length>=50&&wx.showToast({title:"最多填写50字哦～",icon:"none"})},onOpenFollowerTelPrefix:function(){this.triggerEvent("_onOpenFollowerTelPrefix")}}});
},{isPage:false,isComponent:true,currentFile:'package/preview/flower-phone/flower-phone.js'});require("package/preview/flower-phone/flower-phone.js");