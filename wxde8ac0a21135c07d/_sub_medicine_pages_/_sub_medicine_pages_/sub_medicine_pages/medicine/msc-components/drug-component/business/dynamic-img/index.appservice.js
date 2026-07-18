$gwx63_XC_105=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_105 || [];
function gz$gwx63_XC_105_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_105_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_105_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_105_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dynamicText']])
Z([[7],[3,'dynamicPriceDecimal']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_105_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_105_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_105=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_105=true;
var x=['./sub_medicine_pages/medicine/msc-components/drug-component/business/dynamic-img/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_105_1()
var oVBB=_v()
_(r,oVBB)
if(_oz(z,0,e,s,gg)){oVBB.wxVkey=1
var lWBB=_v()
_(oVBB,lWBB)
if(_oz(z,1,e,s,gg)){lWBB.wxVkey=1
}
lWBB.wxXCkey=1
}
oVBB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_105";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_105();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/msc-components/drug-component/business/dynamic-img/index.wxml'] = [$gwx63_XC_105, './sub_medicine_pages/medicine/msc-components/drug-component/business/dynamic-img/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/msc-components/drug-component/business/dynamic-img/index.wxml'] = $gwx63_XC_105( './sub_medicine_pages/medicine/msc-components/drug-component/business/dynamic-img/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/msc-components/drug-component/business/dynamic-img/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/msc-components/drug-component/business/dynamic-img/index.js";define("sub_medicine_pages/medicine/msc-components/drug-component/business/dynamic-img/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../@babel/runtime/helpers/Arrayincludes");var e=["DAILY_MARKETING","SUPER_MARKETING"];Component({properties:{product:{type:Object,value:{}},dataSource:{type:String,value:""}},data:{dynamicText:"",dynamicPriceInt:"",dynamicPriceDecimal:""},observers:{product:function(e){var i=this.getDynamicPriceInfo(e),c=i.dynamicText,n=i.dynamicPriceInt,r=i.dynamicPriceDecimal;this.setData({dynamicText:c,dynamicPriceInt:n,dynamicPriceDecimal:r})}},methods:{getDynamicPriceInfo:function(i){var c="",n="",r="";if(!e.includes(i.pic_extend.dynamic.priceGroupLayerName))return{dynamicText:"",dynamicPriceInt:"",dynamicPriceDecimal:""};if(i.single_sku_price){var a=i.single_sku_price.split(".")||[];a.length>1?(n=a[0],r=a[1]):n=i.single_sku_price,i.single_sku_count>0&&(c=i.single_sku_count+"件单价约")}if(c&&n)return{dynamicText:c,dynamicPriceInt:n,dynamicPriceDecimal:r};var t="channelSearchRecommendNearby"===this.properties.dataSource?i.price_info:i.hand_price_info,d="channelSearchRecommendNearby"===this.properties.dataSource?null==t?void 0:t.hand_price:null==t?void 0:t.hand_activity_price;if(d||0===d){c="预估到手约";var m=d.toString().split(".")||[];return m.length>1?(n=m[0],r=m[1]):(n=d.toString(),r=""),{dynamicText:c,dynamicPriceInt:n,dynamicPriceDecimal:r}}return{dynamicText:"",dynamicPriceInt:"",dynamicPriceDecimal:""}}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/msc-components/drug-component/business/dynamic-img/index.js'});require("sub_medicine_pages/medicine/msc-components/drug-component/business/dynamic-img/index.js");