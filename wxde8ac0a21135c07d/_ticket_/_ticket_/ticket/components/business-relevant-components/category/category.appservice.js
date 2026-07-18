$gwx78_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_4 || [];
function gz$gwx78_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'availableCates']],[3,'length']])
Z([[7],[3,'availableCates']])
Z([3,'index'])
Z([3,'clickCate'])
Z([a,[3,'category '],[[2,'?:'],[[2,'<'],[[7],[3,'index']],[1,5]],[1,'category-big'],[1,'category-small']]])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([3,'hover-bg'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'icon']])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_4=true;
var x=['./ticket/components/business-relevant-components/category/category.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_4_1()
var c3B=_v()
_(r,c3B)
if(_oz(z,0,e,s,gg)){c3B.wxVkey=1
var o4B=_v()
_(c3B,o4B)
var l5B=function(t7B,a6B,e8B,gg){
var o0B=_mz(z,'view',['bind:tap',3,'class',1,'data-cate',2,'data-index',3,'hoverClass',4],[],t7B,a6B,gg)
var xAC=_mz(z,'image',['mode',8,'src',1],[],t7B,a6B,gg)
_(o0B,xAC)
_(e8B,o0B)
return e8B
}
o4B.wxXCkey=4
_2z(z,1,l5B,e,s,gg,o4B,'item','index','index')
}
c3B.wxXCkey=1
c3B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/business-relevant-components/category/category.wxml'] = [$gwx78_XC_4, './ticket/components/business-relevant-components/category/category.wxml'];else __wxAppCode__['ticket/components/business-relevant-components/category/category.wxml'] = $gwx78_XC_4( './ticket/components/business-relevant-components/category/category.wxml' );
	;__wxRoute = "ticket/components/business-relevant-components/category/category";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/components/business-relevant-components/category/category.js";define("ticket/components/business-relevant-components/category/category.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=i(require("../../../common/WXAPI")),t=i(require("../../../controller/index")),a=require("../../../common/utils/resovleUrl");function i(e){return e&&e.__esModule?e:{default:e}}function n(){return(n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(e[i]=a[i])}return e}).apply(this,arguments)}var s=t.default.getInstance(),r=global.TripLibs.qs;Component({properties:{cates:{type:Array,default:[],observer:function(e){e&&e.length&&(this.data.cates.length<=10?this.setData({availableCates:this.data.cates}):this.reduceCates())}},redirectMaxPOIList:{type:Boolean,value:!1}},data:{defaultMax:10,availableCates:[]},methods:{clickCate:function(t){var i=t.currentTarget.dataset||{},c=i.cate,l=i.index;if(this.triggerEvent("clickCate",{event:t,cate:c,index:l}),-1===c.id)this.addCates(),this.triggerEvent("catesChanged");else if(-2===c.id)this.reduceCates(),this.triggerEvent("catesChanged");else{var d="",o=(0,a.resolveUrl)(c.jumpUrl),u=o.pureUrl,h=o.pageQuery,g=s.get("$city")||{},v=g.id,f=g.name,p=s.get("$location")||{},m=p.lat,C=void 0===m?"":m,y=p.lng,x=void 0===y?"":y,b=s.get("locatedCityId");d=this.data.redirectMaxPOIList?"/pages/max-poilist/pages/Home/index?"+r.stringify(n({},h,{cityId:v,cateId:h.id,cateName:c.name,cityName:f,locCityId:b,lat:C,lng:x})):u+"?"+r.stringify(n({},h,{name:c.name})),e.default.navigateTo(d)}},reduceCates:function(){var e=this.data,t=e.cates,a=e.defaultMax,i=t.slice(0,a-1);t.length>a-1&&i.push(t[t.length-2]),this.setData({availableCates:i})},addCates:function(){var e=this,t=[].concat(this.data.cates);t.splice(t.length-2,1);var a={index:[],cate_name:[],cate_id:[]};this.setData({availableCates:t},(function(){e.data.availableCates.slice(9).forEach((function(e,t){a.index.push(t+9),a.cate_name.push(e.name),a.cate_id.push(e.id)}))})),this.triggerEvent("mvCategory",n({},a))}},ready:function(){var e={index:[],cate_name:[],cate_id:[]},t=this.data.availableCates;t.length&&t.forEach((function(t,a){e.index.push(a),e.cate_name.push(t.name),e.cate_id.push(t.id)})),this.triggerEvent("mvCategory",n({},e))}});
},{isPage:false,isComponent:true,currentFile:'ticket/components/business-relevant-components/category/category.js'});require("ticket/components/business-relevant-components/category/category.js");