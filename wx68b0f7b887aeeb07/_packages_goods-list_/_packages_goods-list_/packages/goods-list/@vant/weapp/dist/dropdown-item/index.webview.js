$gwx3_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_2 || [];
function gz$gwx3_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showWrapper']])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'dropdown-item']],[[7],[3,'direction']]]],[3,' custom-class']])
Z([[7],[3,'wrapperStyle']])
Z([3,'onOpened'])
Z([3,'onClosed'])
Z([3,'toggle'])
Z([3,'onOpen'])
Z([3,'onClose'])
Z([[7],[3,'closeOnClickOverlay']])
Z([a,[3,'position: absolute;'],[[7],[3,'popupStyle']]])
Z([[2,'?:'],[[7],[3,'transition']],[[7],[3,'duration']],[1,0]])
Z([[7],[3,'overlay']])
Z(z[9][1])
Z([[2,'?:'],[[2,'==='],[[7],[3,'direction']],[1,'down']],[1,'top'],[1,'bottom']])
Z([[7],[3,'rootPortal']])
Z([[7],[3,'safeAreaTabBar']])
Z([[7],[3,'showPopup']])
Z([[7],[3,'options']])
Z([3,'value'])
Z([3,'onOptionTap'])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'dropdown-item__option']],[[8],'active',[[2,'==='],[[6],[[7],[3,'item']],[3,'value']],[[7],[3,'value']]]]]])
Z([1,true])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([3,'c8ead4 item-title-class'])
Z([3,'title'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'value']],[[7],[3,'value']]],[[2,'+'],[1,'color:'],[[7],[3,'activeColor']]],[1,'']])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'value']],[[7],[3,'value']]])
Z([3,'c52920'])
Z([[7],[3,'activeColor']])
Z([3,'success'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_2=true;
var x=['./packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_2_1()
var f7=_v()
_(r,f7)
if(_oz(z,0,e,s,gg)){f7.wxVkey=1
var c8=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var h9=_mz(z,'a',['bind:after-enter',3,'bind:after-leave',1,'bind:close',2,'bind:enter',3,'bind:leave',4,'closeOnClickOverlay',5,'customStyle',6,'duration',7,'overlay',8,'overlayStyle',9,'position',10,'rootPortal',11,'safeAreaTabBar',12,'show',13],[],e,s,gg)
var o0=_v()
_(h9,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_mz(z,'b',['bind:tap',19,'class',1,'clickable',2,'data-option',3,'icon',4],[],lCB,oBB,gg)
var oHB=_mz(z,'view',['class',24,'slot',1,'style',2],[],lCB,oBB,gg)
var xIB=_oz(z,27,lCB,oBB,gg)
_(oHB,xIB)
_(eFB,oHB)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,28,lCB,oBB,gg)){bGB.wxVkey=1
var oJB=_mz(z,'c',['class',29,'color',1,'name',2],[],lCB,oBB,gg)
_(bGB,oJB)
}
bGB.wxXCkey=1
bGB.wxXCkey=3
_(aDB,eFB)
return aDB
}
o0.wxXCkey=4
_2z(z,17,cAB,e,s,gg,o0,'item','index','value')
var fKB=_n('slot')
_(h9,fKB)
_(c8,h9)
_(f7,c8)
}
f7.wxXCkey=1
f7.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml'] = [$gwx3_XC_2, './packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml'] = $gwx3_XC_2( './packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxss'] = setCssToHead([[2,"./@vant/weapp/dist/common/index.wxss"],".",[1],"van-dropdown-item{left:0;overflow:hidden;position:fixed;right:0}\n.",[1],"van-dropdown-item__option{text-align:left}\n.",[1],"van-dropdown-item__option--active .",[1],"c52920,.",[1],"van-dropdown-item__option--active .",[1],"c8ead4{color:var(--dropdown-menu-option-active-color,#ee0a24)}\n.",[1],"van-dropdown-item--up{top:0}\n.",[1],"van-dropdown-item--down{bottom:0}\n.",[1],"c52920{display:block;line-height:inherit}\n",],undefined,{path:"./packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxss"});
}