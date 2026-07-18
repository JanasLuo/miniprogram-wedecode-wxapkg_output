$gwx6_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_7 || [];
function gz$gwx6_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'fixTop']])
Z([3,'touchMoveReturn'])
Z([3,'filterLayer-box'])
Z([a,[3,'top: '],z[0]])
Z([[7],[3,'isPrice']])
Z([3,'priceChange'])
Z([1,100])
Z([[7],[3,'sliderValue']])
Z([3,'black'])
Z([[7],[3,'renderValues']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_7=true;
var x=['./package2/components/rankings/filterLayer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_7_1()
var cLB=_v()
_(r,cLB)
if(_oz(z,0,e,s,gg)){cLB.wxVkey=1
var hMB=_mz(z,'view',['catchtouchmove',1,'class',1,'style',2],[],e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,4,e,s,gg)){oNB.wxVkey=1
var cOB=_mz(z,'price-slider',['bind:change',5,'maxprice',1,'ranges',2,'theme',3,'values',4],[],e,s,gg)
_(oNB,cOB)
}
oNB.wxXCkey=1
oNB.wxXCkey=3
_(cLB,hMB)
}
cLB.wxXCkey=1
cLB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/rankings/filterLayer/index.wxml'] = [$gwx6_XC_7, './package2/components/rankings/filterLayer/index.wxml'];else __wxAppCode__['package2/components/rankings/filterLayer/index.wxml'] = $gwx6_XC_7( './package2/components/rankings/filterLayer/index.wxml' );
	;__wxRoute = "package2/components/rankings/filterLayer/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/rankings/filterLayer/index.js";define("package2/components/rankings/filterLayer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{filterdata:{type:Array},name:{type:String},styledata:{type:String},topValue:{type:Number},isPrice:{type:Boolean},priceSelectName:{type:String,observer:"handlePriceSelectName"},priceSelectValue:{type:Object,observer:"handlePriceSelectValue"}},data:{navigationBarHeight:getApp().globalData.navigationBarHeight,fixTop:"0px",sliderValue:[0,101],temporarySliderValue:[0,101],sliderShowPrice:"不限",temporarySliderShowPrice:"不限",renderValues:[0,5,10,15,20,25,40,60,80,100,101]},methods:{closeLayer:function(){this.triggerEvent("filterlayerclose")},filterLayerItemTap:function(e){var t=e.currentTarget.dataset.index,a=this.data.filterdata;this.data.isPrice?this.triggerEvent("filterlayertap",{value:a[t].value,text:a[t].name,priceSelectName:a[t].name}):this.triggerEvent("filterlayertap",{selindex:t})},touchMoveReturn:function(){},priceChange:function(e){var t=this;e.detail[0]<=1&&101==e.detail[1]?this.data.temporarySliderShowPrice="不限":e.detail[0]>1&&101==e.detail[1]?this.data.temporarySliderShowPrice=e.detail[0]+"万以上":e.detail[0]>1&&e.detail[1]<101?this.data.temporarySliderShowPrice=e.detail[0]+"-"+e.detail[1]+"万":e.detail[0]<=1&&e.detail[1]<101&&(this.data.temporarySliderShowPrice=e.detail[1]+"万以内");var a=this.data.filterdata.map((function(e){return e.selected=e.name==t.data.temporarySliderShowPrice?1:0,e}));this.setData({filterdata:a,temporarySliderShowPrice:this.data.temporarySliderShowPrice,temporarySliderValue:e.detail})},priceBtnClick:function(){var e=this.data,t=e.temporarySliderShowPrice,a=e.temporarySliderValue,r=a[0],i=a[1],l={priceSelectName:t,minprice:r,maxprice:i};l.value="不限"==t?"0-9000":i>100?"".concat(r,"-9000"):"".concat(r,"-").concat(i),l.text=t,this.triggerEvent("filterlayertap",l)},handlePriceSelectName:function(){this.setData({temporarySliderShowPrice:this.data.priceSelectName})},handlePriceSelectValue:function(){if(this.data.priceSelectValue){var e=[this.data.priceSelectValue.minprice,this.data.priceSelectValue.maxprice];this.setData({temporarySliderValue:e,sliderValue:e})}}},attached:function(){var e=this;this.createSelectorQuery().select(".filterLayer").boundingClientRect((function(t){t&&e.setData({fixTop:"".concat(t.top,"px")})})).exec()}});
},{isPage:false,isComponent:true,currentFile:'package2/components/rankings/filterLayer/index.js'});require("package2/components/rankings/filterLayer/index.js");