$gwx6_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_11 || [];
function gz$gwx6_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tf-wraper'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'extdata']],[[6],[[7],[3,'extdata']],[3,'list']]],[[6],[[6],[[7],[3,'extdata']],[3,'list']],[3,'length']]])
Z([[7],[3,'filterlayer']])
Z([3,'filterlayerclose'])
Z([3,'filterlayertap'])
Z([[7],[3,'filterlayerData']])
Z([[7],[3,'isPrice']])
Z([[7],[3,'filterlayername']])
Z([[7],[3,'priceSelectName']])
Z([[7],[3,'priceSelectValue']])
Z([[7],[3,'styledata']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_11=true;
var x=['./package2/components/rankings/topFilter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_11_1()
var oHC=_n('view')
_rz(z,oHC,'class',0,e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,1,e,s,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(oHC,aJC)
if(_oz(z,2,e,s,gg)){aJC.wxVkey=1
var tKC=_mz(z,'filterlayer',['bind:filterlayerclose',3,'bind:filterlayertap',1,'filterdata',2,'isPrice',3,'name',4,'priceSelectName',5,'priceSelectValue',6,'styledata',7],[],e,s,gg)
_(aJC,tKC)
}
lIC.wxXCkey=1
aJC.wxXCkey=1
aJC.wxXCkey=3
_(r,oHC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/components/rankings/topFilter/index.wxml'] = [$gwx6_XC_11, './package2/components/rankings/topFilter/index.wxml'];else __wxAppCode__['package2/components/rankings/topFilter/index.wxml'] = $gwx6_XC_11( './package2/components/rankings/topFilter/index.wxml' );
	;__wxRoute = "package2/components/rankings/topFilter/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/components/rankings/topFilter/index.js";define("package2/components/rankings/topFilter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{city:{type:String},brand:{type:String},topfilter:{type:Array},extdata:{type:Object},scrollInit:{type:Number,observer:function(){this.setData({scrollLeft:0})}}},data:{type:"",openIndex:-1,isPrice:!1,priceSelectValue:{minprice:0,maxprice:101},scrollLeft:0},methods:{itemTap:function(e){var t=this,a=e.currentTarget.dataset,i=a.type,r=a.styledata,l=a.index,c=e.currentTarget.offsetLeft;if("cityid"!=i)if("provinceid"!=i)if("brandid"!=i){var n=this.data.topfilter[l].list,s=this.data.topfilter[l].name;try{this.createSelectorQuery().select(".topfilter").boundingClientRect((function(e){t.setData({filterlayerTop:e.top+41})})).exec()}catch(e){}var o={},f="";if("price"==i){var p=this.data.topfilter[l].value.split("-");o={minprice:p[0],maxprice:p[1]>101?101:p[1]},"价格"==(f=this.data.topfilter[l].selectName)&&(f="不限")}this.setData({styledata:r||"4",filterlayer:!0,filterlayerData:n,filterlayername:s,openIndex:l,isPrice:"price"==i,priceSelectValue:o,priceSelectName:f});try{var d=c,u=getApp().globalData.windowWidth;wx.createSelectorQuery().in(this).selectAll(".topfilter-item").boundingClientRect((function(e){if(e.length){var a=e[l],i=d-(u-a.width)/2;i<0&&(i=0),t.setData({scrollLeft:i})}})).exec()}catch(e){console.error(e)}}else wx.navigateTo({url:"/view/select/brand?selectBrand=1&showAll=1"});else wx.navigateTo({url:"/publicPackage/pages/selectProvince/index?selectProvince=1"});else wx.navigateTo({url:"/view/city/index"})},filterlayerclose:function(e){this.setData({filterlayer:!1})},filterlayertap:function(e){console.log("e",e);var t=e.detail,a=t.selindex,i=t.value,r=t.text;this.data.isPrice&&"不限"==r&&(r="价格");var l=this.data.openIndex,c=JSON.parse(JSON.stringify(this.data.topfilter)),n=c[l];"salecounttype"==n.parameter&&0==a&&c.find((function(e){return"cityid"==e.parameter&&e.selectValue}))?wx.showToast({icon:"none",title:"仅支持全国销量查询"}):(i?(n.list.forEach((function(e,t){e.value==i?e.selected=1:e.selected=0})),n.selectName=r,n.value=i,n.selectValue=i):n.list.forEach((function(e,t){t==a?(e.selected=1,n.selectName=e.name,n.value=e.value,n.selectValue=e.value):e.selected=0})),this.triggerEvent("topfiltertap",c),this.setData({filterlayer:!1,openIndex:-1}))},tagsClick:function(e){var t=this,a=e.currentTarget.dataset.index,i=e.currentTarget.offsetLeft,r=JSON.parse(JSON.stringify(this.data.extdata));r.list.forEach((function(e,t){e.selected=a==t?1:0})),this.triggerEvent("topexttap",r);try{var l=i,c=getApp().globalData.windowWidth;wx.createSelectorQuery().in(this).selectAll(".tags-item").boundingClientRect((function(e){if(e.length){var i=e[a],r=l-(c-i.width)/2;r<0&&(r=0),t.setData({scrollLeft:r})}})).exec()}catch(e){console.error(e)}}},attached:function(){}});
},{isPage:false,isComponent:true,currentFile:'package2/components/rankings/topFilter/index.js'});require("package2/components/rankings/topFilter/index.js");