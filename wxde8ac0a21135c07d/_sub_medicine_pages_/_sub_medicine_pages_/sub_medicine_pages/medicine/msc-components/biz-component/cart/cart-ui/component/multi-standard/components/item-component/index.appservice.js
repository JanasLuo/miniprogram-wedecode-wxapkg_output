$gwx63_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_27 || [];
function gz$gwx63_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onItemClick'])
Z([a,[3,'reset-view '],[[2,'?:'],[[7],[3,'newStyle']],[1,'box-new-style'],[1,'box-style']]])
Z([[6],[[7],[3,'adProductType']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_27=true;
var x=['./sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/multi-standard/components/item-component/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_27_1()
var f3L=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var c4L=_v()
_(f3L,c4L)
if(_oz(z,2,e,s,gg)){c4L.wxVkey=1
}
c4L.wxXCkey=1
_(r,f3L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/multi-standard/components/item-component/index.wxml'] = [$gwx63_XC_27, './sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/multi-standard/components/item-component/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/multi-standard/components/item-component/index.wxml'] = $gwx63_XC_27( './sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/multi-standard/components/item-component/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/multi-standard/components/item-component/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/multi-standard/components/item-component/index.js";define("sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/multi-standard/components/item-component/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../constants.js");Component({properties:{supportDeselect:{value:0,type:Number},status:{value:0,type:Number},text:{value:"",type:String},index:{value:0,type:Number},adProductType:{value:"",type:String},newStyle:{value:!1,type:Boolean}},observers:{"status, newStyle":function(e,s){var a=s||!1,i=a?"status-default-new-style":"status-default";e===t.SELECTED?i=a?"status-active-new-style":"status-active":e===t.UNCLICKBLE&&(i=a?"status-disable-new-style":"status-disable"),this.setData({statusStyle:i})}},data:{statusStyle:""},lifetimes:{attached:function(){console.warn("attached",this.is)}},methods:{onItemClick:function(){if(0!==this.properties.supportDeselect||1!==this.properties.status){var t=0;0===this.properties.status?t=1:1===this.properties.status?t=0:2===this.properties.status&&(t=2),this.triggerEvent("onClick",{currentStatus:t,index:this.properties.index})}}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/multi-standard/components/item-component/index.js'});require("sub_medicine_pages/medicine/msc-components/biz-component/cart/cart-ui/component/multi-standard/components/item-component/index.js");