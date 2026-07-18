$gwx24_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_9 || [];
function gz$gwx24_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper item_gift'])
Z([3,'xlist'])
Z([3,'xlist_group'])
Z([3,'xlist_item gift_header'])
Z([[2,'==='],[[6],[[7],[3,'options']],[3,'name']],[1,'PLUS赠品']])
Z([3,'PLUS会员购买即赠以下热销商品（赠完即止）'])
Z([3,'购买即赠以下热销商品（赠完即止）'])
Z([[7],[3,'list']])
Z([3,'gotoDetail'])
Z([3,'xlist_item gift_item'])
Z([[6],[[7],[3,'item']],[3,'sku']])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'img']])
Z([3,'gift_item_info'])
Z([3,'ser_item_title line3'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'ser_item_num'])
Z([a,[3,'x'],[[6],[[7],[3,'item']],[3,'num']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'options']],[3,'name']],[1,'PLUS赠品']],[[6],[[7],[3,'options']],[3,'hasGift']]])
Z([3,'gift_footer'])
Z([3,'PLUS会员可享有“PLUS赠品”，但无法同时享有“赠品”'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'options']],[3,'name']],[1,'PLUS赠品']],[[2,'!'],[[6],[[7],[3,'options']],[3,'isPlus']]]])
Z([3,'modalTip'])
Z([3,'plus_tip'])
Z([3,'openPlusTip'])
Z([3,'开通PLUS会员，立享专享赠品'])
Z([3,'xlist_icon_arrow'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_9=true;
var x=['./pages/item_v2/subPackages/pages/gift/gift.wxml','../../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_9_1()
var oJP=e_[x[0]].i
var fKP=_n('view')
_rz(z,fKP,'class',0,e,s,gg)
var oNP=_n('view')
_rz(z,oNP,'class',1,e,s,gg)
var cOP=_n('view')
_rz(z,cOP,'class',2,e,s,gg)
var oPP=_n('view')
_rz(z,oPP,'class',3,e,s,gg)
var lQP=_v()
_(oPP,lQP)
if(_oz(z,4,e,s,gg)){lQP.wxVkey=1
var aRP=_n('text')
var tSP=_oz(z,5,e,s,gg)
_(aRP,tSP)
_(lQP,aRP)
}
else{lQP.wxVkey=2
var eTP=_n('text')
var bUP=_oz(z,6,e,s,gg)
_(eTP,bUP)
_(lQP,eTP)
}
lQP.wxXCkey=1
_(cOP,oPP)
var oVP=_v()
_(cOP,oVP)
var xWP=function(fYP,oXP,cZP,gg){
var o2P=_mz(z,'view',['bindtap',8,'class',1,'data-sku',2],[],fYP,oXP,gg)
var c3P=_mz(z,'image',['mode',11,'src',1],[],fYP,oXP,gg)
_(o2P,c3P)
var o4P=_n('view')
_rz(z,o4P,'class',13,fYP,oXP,gg)
var l5P=_n('view')
_rz(z,l5P,'class',14,fYP,oXP,gg)
var a6P=_oz(z,15,fYP,oXP,gg)
_(l5P,a6P)
_(o4P,l5P)
var t7P=_n('view')
_rz(z,t7P,'class',16,fYP,oXP,gg)
var e8P=_oz(z,17,fYP,oXP,gg)
_(t7P,e8P)
_(o4P,t7P)
_(o2P,o4P)
_(cZP,o2P)
return cZP
}
oVP.wxXCkey=2
_2z(z,7,xWP,e,s,gg,oVP,'item','index','')
_(oNP,cOP)
_(fKP,oNP)
var cLP=_v()
_(fKP,cLP)
if(_oz(z,18,e,s,gg)){cLP.wxVkey=1
var b9P=_n('view')
_rz(z,b9P,'class',19,e,s,gg)
var o0P=_n('text')
var xAQ=_oz(z,20,e,s,gg)
_(o0P,xAQ)
_(b9P,o0P)
_(cLP,b9P)
}
var hMP=_v()
_(fKP,hMP)
if(_oz(z,21,e,s,gg)){hMP.wxVkey=1
var oBQ=_mz(z,'view',['bindtap',22,'class',1,'data-type',2],[],e,s,gg)
var fCQ=_n('text')
var cDQ=_oz(z,25,e,s,gg)
_(fCQ,cDQ)
_(oBQ,fCQ)
var hEQ=_n('view')
_rz(z,hEQ,'class',26,e,s,gg)
_(oBQ,hEQ)
_(hMP,oBQ)
}
cLP.wxXCkey=1
hMP.wxXCkey=1
_(r,fKP)
_ai(oJP,x[1],e_,x[0],27,2)
var oFQ=_v()
_(r,oFQ)
var cGQ=_oz(z,28,e,s,gg)
var oHQ=_gd(x[0],cGQ,e_,d_)
if(oHQ){
var lIQ=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
oFQ.wxXCkey=3
oHQ(lIQ,lIQ,oFQ,gg)
gg.f=cur_globalf
}
else _w(cGQ,x[0],28,14)
oJP.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_9";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item_v2/subPackages/pages/gift/gift.wxml'] = [$gwx24_XC_9, './pages/item_v2/subPackages/pages/gift/gift.wxml'];else __wxAppCode__['pages/item_v2/subPackages/pages/gift/gift.wxml'] = $gwx24_XC_9( './pages/item_v2/subPackages/pages/gift/gift.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/item_v2/subPackages/pages/gift/gift.wxss'] = setCssToHead([".",[1],"item_gift{padding-bottom:env(safe-area-inset-bottom)}\n.",[1],"item_gift .",[1],"xlist_item{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"item_gift .",[1],"gift_header{height:44px;font-size:16px}\n.",[1],"item_gift .",[1],"gift_footer{margin-top:7px;margin-bottom:49px;padding-left:10px;color:#999;font-size:12px}\n.",[1],"item_gift .",[1],"gift_item{height:95px;padding:10px 10px 10px 0;box-sizing:border-box}\n.",[1],"item_gift .",[1],"gift_item wx-image{width:75px;height:75px}\n.",[1],"item_gift .",[1],"gift_item_info{-webkit-flex:1;flex:1;height:100%;padding-left:10px;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"item_gift .",[1],"ser_item_title{height:3.9em;line-height:1.3}\n.",[1],"item_gift .",[1],"ser_item_num{line-height:1}\n.",[1],"item_gift .",[1],"gift_coupon{margin-top:10px}\n.",[1],"item_gift .",[1],"gift_coupon .",[1],"xlist_item{display:-webkit-flex;display:flex}\n.",[1],"item_gift .",[1],"gift_coupon .",[1],"name{-webkit-flex:1;flex:1}\n.",[1],"item_gift .",[1],"gift_coupon .",[1],"sum{color:#e93b3d;padding-right:10px;text-align:right}\n.",[1],"item_gift .",[1],"plus_tip{position:fixed;left:0;right:0;bottom:0;height:49px;padding-left:10px;color:#de8c17;font-size:14px;line-height:49px;background-color:rgba(0,0,0,.7);z-index:20;padding-bottom:env(safe-area-inset-bottom)}\n.",[1],"item_gift .",[1],"plus_tip .",[1],"xlist_icon_arrow{border-color:#de8c17}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/item_v2/subPackages/pages/gift/gift.wxss:1:414)",{path:"./pages/item_v2/subPackages/pages/gift/gift.wxss"});
}