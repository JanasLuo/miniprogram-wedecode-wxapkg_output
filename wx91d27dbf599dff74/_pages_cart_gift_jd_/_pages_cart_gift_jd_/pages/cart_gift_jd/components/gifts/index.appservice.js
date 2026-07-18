$gwx44_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx44_XC_0 || [];
function gz$gwx44_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx44_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx44_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx44_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loading']])
Z([3,'gifts'])
Z([3,'gifts_wrap'])
Z([[9],[[8],'mainSku',[1,true]],[[10],[[7],[3,'mainGoods']]]])
Z([3,'tplGoods'])
Z([3,'pool'])
Z([[7],[3,'list']])
Z([3,'no'])
Z([3,'list_item'])
Z([[2,'!'],[[7],[3,'allowMulti']]])
Z([[6],[[7],[3,'pool']],[3,'items']])
Z([3,'id'])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'allowMulti',[[7],[3,'allowMulti']]]],[[8],'mainGoods',[[7],[3,'mainGoods']]]])
Z(z[4])
Z([[7],[3,'showMask']])
Z(z[4])
Z([3,'doAction'])
Z([a,[3,'goods '],[[2,'?:'],[[7],[3,'mainSku']],[1,'main'],[1,'']]])
Z([[7],[3,'id']])
Z([[2,'!'],[[7],[3,'mainSku']]])
Z([3,'bubble'])
Z([3,'goods_content'])
Z([3,'gotoItemDetail'])
Z([3,'goods_content_line'])
Z(z[22])
Z([[7],[3,'mainSku']])
Z([3,'goods_content_line_num'])
Z(z[9])
Z([[9],[[9],[[9],[[8],'num',[[7],[3,'num']]],[[8],'min',[1,1]]],[[8],'max',[[6],[[7],[3,'mainGoods']],[3,'num']]]],[[8],'id',[[7],[3,'id']]]])
Z([3,'tplNumberPicker'])
Z(z[29])
})(__WXML_GLOBAL__.ops_cached.$gwx44_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx44_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx44_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx44_XC_0=true;
var x=['./pages/cart_gift_jd/components/gifts/index.wxml'];d_[x[0]]={}
d_[x[0]]["tplGoods"]=function(e,s,r,gg){
var z=gz$gwx44_XC_0_1()
var b=x[0]+':tplGoods'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cart_gift_jd/components/gifts/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',16,'class',1,'data-id',2],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,19,e,s,gg)){xC.wxVkey=1
}
var oD=_mz(z,'view',['bind:tap',20,'class',1,'data-action',2],[],e,s,gg)
var fE=_mz(z,'view',['class',23,'data-action',1],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,25,e,s,gg)){cF.wxVkey=1
}
var hG=_n('view')
_rz(z,hG,'class',26,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,27,e,s,gg)){oH.wxVkey=1
}
else{oH.wxVkey=2
var cI=_v()
_(oH,cI)
var oJ=_oz(z,29,e,s,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,28,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],73,42)
}
oH.wxXCkey=1
_(fE,hG)
cF.wxXCkey=1
_(oD,fE)
_(oB,oD)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tplNumberPicker"]=function(e,s,r,gg){
var z=gz$gwx44_XC_0_1()
var b=x[0]+':tplNumberPicker'
r.wxVkey=b
gg.f=$gdc(f_["./pages/cart_gift_jd/components/gifts/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx44_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',2,e,s,gg)
var cF=_v()
_(fE,cF)
var hG=_oz(z,4,e,s,gg)
var oH=_gd(x[0],hG,e_,d_)
if(oH){
var cI=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
cF.wxXCkey=3
oH(cI,cI,cF,gg)
gg.f=cur_globalf
}
else _w(hG,x[0],7,22)
var oJ=_v()
_(fE,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_n('view')
_rz(z,oP,'class',8,tM,aL,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,9,tM,aL,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
var fS=function(hU,cT,oV,gg){
var oX=_v()
_(oV,oX)
var lY=_oz(z,13,hU,cT,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,12,hU,cT,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],28,38)
return oV
}
oR.wxXCkey=2
_2z(z,10,fS,tM,aL,gg,oR,'item','index','id')
xQ.wxXCkey=1
_(eN,oP)
return eN
}
oJ.wxXCkey=2
_2z(z,6,lK,e,s,gg,oJ,'pool','index','no')
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,14,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx44_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx44_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cart_gift_jd/components/gifts/index.wxml'] = [$gwx44_XC_0, './pages/cart_gift_jd/components/gifts/index.wxml'];else __wxAppCode__['pages/cart_gift_jd/components/gifts/index.wxml'] = $gwx44_XC_0( './pages/cart_gift_jd/components/gifts/index.wxml' );
	;__wxRoute = "pages/cart_gift_jd/components/gifts/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cart_gift_jd/components/gifts/index.js";define("pages/cart_gift_jd/components/gifts/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},i=require("../../../../bases/component.js"),a=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../behaviors/attributes.js")),s=require("./api.js"),n=new(require("../../../../common/logger.js").Logger)("赠品组件"),o={allowMulti:!1,list:[],mainGoods:{},selections:[]};new i.JDComponent({behaviors:[a.default],properties:{allowMulti:Boolean,selections:Array,mainGoods:Object,list:{type:Array,value:[],observer:"_onShow"},extralParam:{type:Object,value:{}}},_rawList:[],data:{loading:!0,showMask:!1,total:0,selectedTotal:0},ready:function(){this.page=getCurrentPages().pop()},methods:{_onShow:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:o.list;if(t.length){var e=this.properties.allowMulti,i=void 0===e?o.allowMulti:e,a=this.properties.mainGoods,n=void 0===a?o.mainGoods:a;n=(0,s.formatMainGoods)(n),t=(0,s.formatList)(t);var r=n.num,c=this._getSelectionsTotalNum(!1,t);Object.assign(this.data,{mainGoods:n,allowMulti:i,selectedTotal:c,list:t,loading:!1,total:r}),this.setData(this.data)}},gotoItemDetail:function(t){var e=this._getDataSet(t).id;e&&this.$gotoItem({sku:e,sourceType:"wx-cart"})},_getDataSet:function(t){return e({},t.currentTarget.dataset,t.target.dataset,t.detail)},onCheck:function(e){var i=e.currentTarget.dataset.id,a=this.data,n=a.allowMulti,o=a.list,r=(0,s.queryById)(i);if(!r)return this.toast.show({page:this.page,icon:this.toast.ICON.WARNING,content:"抱歉，没有找到选择的赠品，请稍后再试"});if(n){var c=Object.assign({},r,{checked:!r.checked});if(!this._valid(c))return;var u=t({selectedTotal:this._getSelectionsTotalNum(c)},"list["+r.grpIndex+"].items["+r.index+"].checked",!r.checked);return this.setData(u)}var d=r.checked;if(!d){var l=t({},"list["+r.grpIndex+"].items["+r.index+"].checked",!d),h=o[r.grpIndex],g=h&&h.items.find(function(t){return t.checked&&(0,s.queryById)(t.id)});g&&Object.assign(l,t({},"list["+g.grpIndex+"].items["+g.index+"].checked",!1)),this.setData(l)}},_valid:function(t){var e=this.data.total;return!(this._getSelectionsTotalNum(t)>e)||(this.toast.show({page:this.page,icon:this.toast.ICON.NONE,content:"最多选择"+e+"件搭配赠品哦"}),!1)},sub:function(t){var e=t.currentTarget.dataset.id,i=(0,s.queryById)(e);if(!i)return n.error(e),this.toast.show({page:this.page,icon:this.toast.ICON.WARNING,content:"抱歉，修改赠品数量失败，请稍后再试"});var a=Object.assign({},i);Object.assign(a,{num:--a.num}),this._doUpdateNum(a,i)},add:function(t){var e=t.currentTarget.dataset.id,i=(0,s.queryById)(e);if(!i)return n.error(e),this.toast.show({page:this.page,icon:this.toast.ICON.WARNING,content:"抱歉，修改赠品数量失败，请稍后再试"});var a=Object.assign({},i);Object.assign(a,{num:++a.num}),this._doUpdateNum(a,i)},updateNum:function(e){var i=e.currentTarget.dataset.id,a=e.detail.value,n=void 0===a?1:a,o=String(n).trim(),r=(0,s.queryById)(i),c=+r.num,u=o&&/^\d*$/.test(o),d=u?+o:c;if(u){if(c==d)return this.setData(t({showMask:!1},"list["+r.grpIndex+"].items["+r.index+"].num",d));d=Math.max(1,d);var l=Object.assign({},r);if(Object.assign(l,{num:d}),r.checked&&this._valid(l))return this._doUpdateNum(l);r.checked&&(d=c)}this.setData(t({showMask:!1},"list["+r.grpIndex+"].items["+r.index+"].num",d))},_doUpdateNum:function(e){if(!e.checked||this._valid(e)){var i=t({showMask:!1},"list["+e.grpIndex+"].items["+e.index+"].num",e.num);e.checked&&Object.assign(i,{selectedTotal:this._getSelectionsTotalNum(e)}),this.setData(i)}},showInputMask:function(){this.setData({showMask:!0})},hideInputMask:function(){this.setData({showMask:!1})},_getSelections:function(e){var i={};return(e||this.data.list).forEach(function(e){e.items.forEach(function(e){e.checked&&Object.assign(i,t({},e.id,e))})}),i},_getSelectionsTotalNum:function(){var t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],e=arguments.length>1&&void 0!==arguments[1]&&arguments[1],i=Object.values(this._getSelections(e)),a=t&&i.find(function(e){return e.id==t.id});return i.reduce(function(e,i){return e+(t&&i.id===t.id?t.checked?+t.num:0:+i.num)},0)+(a?0:t?+t.num:0)},submit:function(t){var e=this.data,i=e.allowMulti,a=e.total,n=e.extralParam,o=Object.values(this._getSelections()),r=this._getSelectionsTotalNum();if(i&&r<a)return this.toast.show({page:this.page,icon:this.toast.ICON.NONE,content:"搭配赠品需选满"+a+"件哦"});Object.assign(t,{hasChanged:(0,s.hasChanged)(o),selections:o,extralParam:n}),this.triggerEvent("submit",t)},bubble:function(t){},doAction:function(t){var i=e({},t.currentTarget.dataset,t.target.dataset),a=i.trigger,s=i.action;a&&App.event.emit(a),this[s]&&this[s](t)}}});
},{isPage:false,isComponent:true,currentFile:'pages/cart_gift_jd/components/gifts/index.js'});require("pages/cart_gift_jd/components/gifts/index.js");