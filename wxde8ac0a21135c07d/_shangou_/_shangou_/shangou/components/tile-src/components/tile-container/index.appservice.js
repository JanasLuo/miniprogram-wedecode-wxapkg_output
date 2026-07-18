$gwx56_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_66 || [];
function gz$gwx56_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'block'])
Z([[7],[3,'id']])
Z([3,'list'])
Z([a,[3,'tile-block '],[[7],[3,'layout_type']],[3,' '],z[1],[3,' mach-render '],[[2,'?:'],[[2,'!'],[[12],[[7],[3,'isNaN']],[[5],[[7],[3,'index']]]]],[[2,'+'],[1,'renderItemIndex-'],[[7],[3,'index']]],[1,'']]])
Z(z[1])
Z(z[1])
Z([a,[[7],[3,'layout']],[[6],[[6],[[7],[3,'stickyInfo']],[[7],[3,'id']]],[3,'stickStyle']],[[7],[3,'customStyle']]])
Z(z[1])
Z([3,'load-more'])
Z([3,'alert'])
Z([[12],[[6],[[7],[3,'utils']],[3,'getModuleData']],[[5],[[5],[[7],[3,'dataset']]],[[7],[3,'id']]]])
Z(z[1])
Z([[7],[3,'tid']])
Z([[7],[3,'type']])
Z([3,'float'])
Z(z[1])
Z([3,'page'])
Z([[7],[3,'module_list']])
Z([3,'id'])
Z(z[17])
Z([[2,'?:'],[[12],[[6],[[7],[3,'utils']],[3,'isBlock']],[[5],[[6],[[7],[3,'item']],[3,'block_type']]]],[1,'block'],[[6],[[7],[3,'item']],[3,'block_type']]])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'dataset',[[7],[3,'dataset']]]],[[8],'stickyInfo',[[7],[3,'stickyInfo']]]])
Z(z[20])
Z([3,'native-top'])
Z([3,'page-bg-img'])
Z([[6],[[7],[3,'modules']],[3,'tile_type']])
Z([[9],[[9],[[9],[[10],[[7],[3,'modules']]],[[8],'dataset',[[7],[3,'modulesData']]]],[[8],'stickyInfo',[[7],[3,'stickyInfo']]]],[[8],'background',[[7],[3,'background']]]])
Z(z[25])
Z([3,'sg_tile_act_list'])
Z([[7],[3,'loading']])
Z([3,'loading'])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_66=true;
var x=['./shangou/components/tile-src/components/tile-container/index.wxml'];d_[x[0]]={}
d_[x[0]]["block"]=function(e,s,r,gg){
var z=gz$gwx56_XC_66_1()
var b=x[0]+':block'
r.wxVkey=b
gg.f=$gdc(f_["./shangou/components/tile-src/components/tile-container/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('slot')
_rz(z,oB,'name',1,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["list"]=function(e,s,r,gg){
var z=gz$gwx56_XC_66_1()
var b=x[0]+':list'
r.wxVkey=b
gg.f=$gdc(f_["./shangou/components/tile-src/components/tile-container/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',3,'data-id',1,'id',2,'style',3],[],e,s,gg)
var xC=_n('slot')
_rz(z,xC,'name',7,e,s,gg)
_(oB,xC)
var oD=_n('slot')
_rz(z,oD,'name',8,e,s,gg)
_(oB,oD)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["alert"]=function(e,s,r,gg){
var z=gz$gwx56_XC_66_1()
var b=x[0]+':alert'
r.wxVkey=b
gg.f=$gdc(f_["./shangou/components/tile-src/components/tile-container/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'tile-modal',['machData',10,'moduleId',1,'tid',2,'type',3],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["float"]=function(e,s,r,gg){
var z=gz$gwx56_XC_66_1()
var b=x[0]+':float'
r.wxVkey=b
gg.f=$gdc(f_["./shangou/components/tile-src/components/tile-container/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('slot')
_rz(z,oB,'name',15,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["page"]=function(e,s,r,gg){
var z=gz$gwx56_XC_66_1()
var b=x[0]+':page'
r.wxVkey=b
gg.f=$gdc(f_["./shangou/components/tile-src/components/tile-container/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
if(_oz(z,19,fE,oD,gg)){oH.wxVkey=1
var cI=_v()
_(oH,cI)
if(_oz(z,20,fE,oD,gg)){cI.wxVkey=1
var oJ=_v()
_(cI,oJ)
var lK=_oz(z,22,fE,oD,gg)
var aL=_gd(x[0],lK,e_,d_)
if(aL){
var tM=_1z(z,21,fE,oD,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[0],1,1286)
}
cI.wxXCkey=1
}
oH.wxXCkey=1
return cF
}
oB.wxXCkey=2
_2z(z,17,xC,e,s,gg,oB,'item','index','id')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_66_1()
var oV4=_n('slot')
_rz(z,oV4,'name',23,e,s,gg)
_(r,oV4)
var xW4=_n('slot')
_rz(z,xW4,'name',24,e,s,gg)
_(r,xW4)
var bU4=_v()
_(r,bU4)
if(_oz(z,25,e,s,gg)){bU4.wxVkey=1
var oX4=_v()
_(bU4,oX4)
var fY4=_oz(z,27,e,s,gg)
var cZ4=_gd(x[0],fY4,e_,d_)
if(cZ4){
var h14=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
oX4.wxXCkey=3
cZ4(h14,h14,oX4,gg)
gg.f=cur_globalf
}
else _w(fY4,x[0],1,1543)
}
var o24=_n('slot')
_rz(z,o24,'name',28,e,s,gg)
_(r,o24)
bU4.wxXCkey=1
var eT4=_v()
_(r,eT4)
if(_oz(z,29,e,s,gg)){eT4.wxVkey=1
var c34=_n('slot')
_rz(z,c34,'name',30,e,s,gg)
_(eT4,c34)
}
eT4.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/components/tile-src/components/tile-container/index.wxml'] = [$gwx56_XC_66, './shangou/components/tile-src/components/tile-container/index.wxml'];else __wxAppCode__['shangou/components/tile-src/components/tile-container/index.wxml'] = $gwx56_XC_66( './shangou/components/tile-src/components/tile-container/index.wxml' );
	;__wxRoute = "shangou/components/tile-src/components/tile-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/components/tile-src/components/tile-container/index.js";define("shangou/components/tile-src/components/tile-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../@babel/runtime/helpers/defineProperty"),i=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),a=(e(require("../../../../app.js")),require("./utils.js")),n=require("../../../../adapter/index.js"),s=require("../../../wm-sticky/index.outlet.js"),o=s.onScroll,u=s.offScroll,c=require("../../../wm-sticky/is-sticky-available.js");Component({options:{multipleSlots:!0},properties:{useSticky:{type:Boolean,value:!1},name:{type:String,value:""},baseTop:{type:Number,value:0},style:{type:String,value:""},background:{type:String,value:""},baseBottom:{type:Number,value:0},modules:{type:Object,value:null},modulesData:{type:Object,value:{}},loading:{type:Boolean,value:!1}},data:{stickyInfo:{},supportSticky:!0},lifetimes:{ready:function(){var e=this;return r(i().mark((function t(){var r,a;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.properties.name,n.eventBus.on("onModuleMounted",(function(t){e.onModuleMounted({detail:t})})),e.data.useSticky){t.next=4;break}return t.abrupt("return");case 4:return(r=e.createSelectorQuery()).selectAll(".sticky").boundingClientRect(),t.next=8,c();case 8:a=t.sent,e.scrollListener=o((function(){r.exec((function(t){var i=e.data.stickyInfo,r=!1;t[0]&&(t[0].forEach((function(e){var t=e.top,a=e.dataset.id;if(i[a]){var n=i[a]||{},s=n.stickyTop,o=n.status,u=Math.round(t),c=Math.round(s);if(u>c&&o)return i[a].status=0,void(r=!0);u<=c&&!o&&(i[a].status=1,r=!0)}})),r&&(e.setData({stickyInfo:i}),e.triggerEvent("message",{type:"stickyChange",payload:i}),n.eventBus.fire("stickyChange",i)))}))}),e.properties.name||"tileContainer"),e.setData({supportSticky:a});case 11:case"end":return t.stop()}}),t)})))()},detached:function(){this.scrollListener&&u(this.scrollListener,this.properties.name||"tileContainer")}},methods:{onMessage:function(e){this.triggerEvent("message",e)},onLXEvent:function(e){this.triggerEvent("lx",e)},processSticky:function(e){var i=this;if(this.data.useSticky)if(this.data.modules&&"{}"!==JSON.stringify(this.data.modules)){var r=(0,a.findModule)(this.data.modules,e);if(r&&"sticky"===r.layout_type){var n=this.createSelectorQuery();n.select("#".concat(e)).boundingClientRect(),n.exec((function(r){if(r&&r[0]){var a=r[0],n=a.height,s=(a.dataset.top||0)+i.data.baseTop,o="",u={height:n,stickyTop:s,status:0,stickStyle:o+="top:".concat(s,"px;")};i.setData(t({},"stickyInfo.".concat(e),u))}}))}}else setTimeout((function(){i.processSticky(e)}),200)},onModuleMounted:function(e){var t=e.detail.id;this.processSticky(t)}}});
},{isPage:false,isComponent:true,currentFile:'shangou/components/tile-src/components/tile-container/index.js'});require("shangou/components/tile-src/components/tile-container/index.js");