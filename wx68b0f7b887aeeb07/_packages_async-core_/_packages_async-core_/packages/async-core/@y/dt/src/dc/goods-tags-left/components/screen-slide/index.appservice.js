$gwx61_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_36 || [];
function gz$gwx61_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dc-goods-tags-left'])
Z([[9],[[8],'navList',[[6],[[7],[3,'opt']],[3,'tags']]],[[8],'selectedGroup',[[7],[3,'selectedGroup']]]])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'handleChange',[[8],'en',[1,'handleNavChange']]])
Z(z[3])
Z(z[3])
Z([3,'group-container'])
Z([[9],[[8],'scroll',[[8],'en',[1,'handleGroupScroll']]],[[8],'touchstart',[[8],'en',[1,'handleGroupTouch']]]])
Z([[7],[3,'scrollPosition']])
Z([1,true])
Z([[7],[3,'scrollStyle']])
Z([3,'group'])
Z([[7],[3,'tags']])
Z([3,'alias'])
Z([[2,'+'],[1,'GROUP'],[[6],[[7],[3,'group']],[3,'alias']]])
Z([[6],[[7],[3,'loadTag']],[[6],[[7],[3,'group']],[3,'alias']]])
Z([[9],[[9],[[10],[[7],[3,'groupItemOpt']]],[[8],'groupItem',[[7],[3,'group']]]],[[8],'type',[[6],[[7],[3,'opt']],[3,'type']]]])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z([[9],[[9],[[8],'setHeight',[[8],'en',[1,'setItemHeight']]],[[8],'buy',[[8],'en',[1,'handleBuyClick']]]],[[8],'itemClick',[[8],'en',[1,'handleItemClick']]]])
Z(z[2])
Z(z[3])
Z([[8],'load',[[9],[[8],'en',[1,'addGroup']],[[8],'args',[[4],[[5],[[6],[[7],[3,'group']],[3,'alias']]]]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_36=true;
var x=['./packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_36_1()
var lIJ=_n('view')
_rz(z,lIJ,'class',0,e,s,gg)
var aJJ=_mz(z,'a',['_opt',1,'bind:_init',1,'bind:handle-change',2,'data-t',3],[],e,s,gg)
_(lIJ,aJJ)
var tKJ=_mz(z,'scroll-view',['bind:scroll',5,'bind:touchstart',1,'class',2,'data-t',3,'scrollTop',4,'scrollY',5,'style',6],[],e,s,gg)
var eLJ=_v()
_(tKJ,eLJ)
var bMJ=function(xOJ,oNJ,oPJ,gg){
var cRJ=_n('view')
_rz(z,cRJ,'id',15,xOJ,oNJ,gg)
var hSJ=_v()
_(cRJ,hSJ)
if(_oz(z,16,xOJ,oNJ,gg)){hSJ.wxVkey=1
var oTJ=_mz(z,'c',['_opt',17,'bind:_init',1,'bind:buy',2,'bind:item-click',3,'bind:set-height',4,'data-t',5],[],xOJ,oNJ,gg)
_(hSJ,oTJ)
}
else{hSJ.wxVkey=2
var cUJ=_mz(z,'b',['bind:_init',23,'bind:load',1,'data-t',2],[],xOJ,oNJ,gg)
_(hSJ,cUJ)
}
hSJ.wxXCkey=1
hSJ.wxXCkey=3
hSJ.wxXCkey=3
_(oPJ,cRJ)
return oPJ
}
eLJ.wxXCkey=4
_2z(z,13,bMJ,e,s,gg,eLJ,'group','index','alias')
_(lIJ,tKJ)
_(r,lIJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index.wxml'] = [$gwx61_XC_36, './packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index.wxml'];else __wxAppCode__['packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index.wxml'] = $gwx61_XC_36( './packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index.wxml' );
	;__wxRoute = "packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index.js";define("packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("9DFH",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"9DFH":function(t,i,a){a.r(i);var e=a("Fcif"),s=a("Ix7h"),o=a("R7Zb"),h=a("GGNd"),l=a("5JV4"),r=a("82CI"),d={mixins:[Object(o.a)({optDesc:h.a})],props:{kdtId:{type:Number},offlineId:{type:Number,default:0},appId:{type:String}},data:()=>({selectedGroup:"",tags:[],scrollPosition:0,loadTag:{}}),logicData:()=>({selectedTag:"",aliasHeightMap:{},aliasTagGroupHeightMap:{}}),computed:{isShowGoodsAddNumber(){var t;return(null==(t=this._opt)?void 0:t.isShowGoodsAddNumber)||!1},groupItemOpt(){return Object(e.a)({offlineId:this.offlineId,kdtId:this.kdtId,appId:this.appId},this.opt.tagGroupOpt,{isShowGoodsAddNumber:this.isShowGoodsAddNumber})},scrollStyle:()=>"height: calc(100vh - "+(Object(l.a)()+50)+"px);"},watch:{opt(){this.init()}},created(){this.initComponent()},methods:{addGroup(t){var i=Object(e.a)({},this.loadTag);i[t]=!0,this.loadTag=i},init(){this.selectedGroup="",this.selectedTag="",this.tags=[],this.$nextTick(()=>{this.initComponent()})},onPullDownRefresh(){this.init()},initComponent(){var{tags:t=[],tagGroupOpt:i={}}=this.opt,{goodsMargin:a}=i,s=0,o=+a+(i.itemCardOpt&&i.itemCardOpt.imgHeight||r.b),h={};t.forEach((t,i)=>{if(0===i||1===i){var a=Object(e.a)({},this.loadTag);a[t.alias]=!0,this.loadTag=a}h[t.alias]=[s];var l=(t.number>0?o*t.number:r.a)+r.d;s+=l,h[t.alias].push(s),t.height=l}),this.aliasHeightMap=h,this.itemHeight=o,this.selectedGroup=(t[0]||{}).alias,this.tags=t},handleNavChange(t){var{alias:i}=t;this.selectedGroup=i,this.selectedTag=i,this.isTapNavBeforeScroll=!0,this.scrollPosition=this.aliasHeightMap[i][0]},handleGroupScroll:Object(s.a)(function(t){this.isTapNavBeforeScroll||this.focusTabOnScroll(t)},300),handleGroupTouch(){this.isTapNavBeforeScroll=!1},focusTabOnScroll(t){var{detail:{scrollTop:i}}=t,a="";Object.keys(this.aliasHeightMap).forEach(t=>{var[e,s]=this.aliasHeightMap[t];i>=e&&i<s&&(a=t)}),this.selectedGroup!==a&&(this.selectedGroup=a)},setItemHeight(t){var{alias:i,number:a,tagGroupHeight:e}=t,{tags:s=[]}=this.opt;this.aliasTagGroupHeightMap[i]=e;var{aliasHeightMap:o,aliasTagGroupHeightMap:h,itemHeight:l}=this,d=[...s],p=0;d.forEach(t=>{t.alias===i&&(t.number=a),o[t.alias]=[p];var e;e=(t.number>0?h[t.alias]||l*t.number:r.a)+r.d,p+=e,o[t.alias].push(p),t.height=e}),this.aliasHeightMap=o,this.tags=d,this.isTapNavBeforeScroll&&(this.scrollPosition=o[this.selectedTag][0])},handleBuyClick(t){this.$emit("button-click",t)},handleItemClick(t){this.$emit("item-click",t)}},ud:!0},p=a("9ZMt");i.default=p.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index.js'});require("packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index.js");