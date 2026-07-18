$gwx_XC_108=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_108 || [];
function gz$gwx_XC_108_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_108_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_108_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_108_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSubmit'])
Z([3,'select'])
Z([[6],[[7],[3,'list']],[3,'length']])
Z([3,'select__list'])
Z([3,'id'])
Z([[7],[3,'list']])
Z(z[4])
Z([a,[3,'select__item mb-outline-b '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'status']],[1,''],[1,'select__item--disable']]])
Z([3,'onAddrTap'])
Z([a,[3,'select__radio '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isSelected']],[1,'select__radio--checked'],[1,'']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'select__content'])
Z([3,'select__name'])
Z([3,'select__name__label'])
Z([a,[[6],[[7],[3,'item']],[3,'userName']]])
Z([[6],[[7],[3,'item']],[3,'default']])
Z([3,'select__name__default'])
Z([3,'默认'])
Z([3,'select__card'])
Z([[6],[[7],[3,'item']],[3,'idTypeShowName']])
Z([3,'select__type'])
Z([a,[[6],[[7],[3,'item']],[3,'idTypeShowName']]])
Z(z[21])
Z([a,[[6],[[7],[3,'item']],[3,'idTypeName']]])
Z([3,'select__idnum'])
Z([a,[[6],[[7],[3,'item']],[3,'idNumber']]])
Z([[6],[[7],[3,'item']],[3,'unUsableReason']])
Z([3,'prompt'])
Z([a,[[6],[[7],[3,'unUsableReasonMap']],[[6],[[7],[3,'item']],[3,'unUsableReason']]],[3,'，点击编辑']])
Z([3,'onEditTap'])
Z([3,'select__edit'])
Z(z[10])
Z([3,'onDelTap'])
Z([3,'select__del'])
Z(z[10])
Z([3,'onAddTap'])
Z([3,'select__add'])
Z([3,'添加实名信息'])
Z([3,'select__confirmwrapper'])
Z([a,[3,'select__confirm '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'selectedList']],[3,'length']]],[1,'select__confirm--disabled'],[1,'']]])
Z([3,'submit'])
Z([3,'确认选择'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_108_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_108_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_108=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_108=true;
var x=['./pages/show/components/realname/realname-select.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_108_1()
var o8GD=_mz(z,'form',['bindsubmit',0,'class',1],[],e,s,gg)
var c9GD=_v()
_(o8GD,c9GD)
if(_oz(z,2,e,s,gg)){c9GD.wxVkey=1
var o0GD=_mz(z,'radio-group',['class',3,'name',1],[],e,s,gg)
var lAHD=_v()
_(o0GD,lAHD)
var aBHD=function(eDHD,tCHD,bEHD,gg){
var xGHD=_n('view')
_rz(z,xGHD,'class',7,eDHD,tCHD,gg)
var oHHD=_mz(z,'view',['bindtap',8,'class',1,'data-index',2,'data-item',3],[],eDHD,tCHD,gg)
_(xGHD,oHHD)
var fIHD=_n('view')
_rz(z,fIHD,'class',12,eDHD,tCHD,gg)
var cJHD=_n('view')
_rz(z,cJHD,'class',13,eDHD,tCHD,gg)
var oLHD=_n('view')
_rz(z,oLHD,'class',14,eDHD,tCHD,gg)
var cMHD=_oz(z,15,eDHD,tCHD,gg)
_(oLHD,cMHD)
_(cJHD,oLHD)
var hKHD=_v()
_(cJHD,hKHD)
if(_oz(z,16,eDHD,tCHD,gg)){hKHD.wxVkey=1
var oNHD=_n('view')
_rz(z,oNHD,'class',17,eDHD,tCHD,gg)
var lOHD=_oz(z,18,eDHD,tCHD,gg)
_(oNHD,lOHD)
_(hKHD,oNHD)
}
hKHD.wxXCkey=1
_(fIHD,cJHD)
var aPHD=_n('view')
_rz(z,aPHD,'class',19,eDHD,tCHD,gg)
var tQHD=_v()
_(aPHD,tQHD)
if(_oz(z,20,eDHD,tCHD,gg)){tQHD.wxVkey=1
var bSHD=_n('view')
_rz(z,bSHD,'class',21,eDHD,tCHD,gg)
var oTHD=_oz(z,22,eDHD,tCHD,gg)
_(bSHD,oTHD)
_(tQHD,bSHD)
}
else{tQHD.wxVkey=2
var xUHD=_n('view')
_rz(z,xUHD,'class',23,eDHD,tCHD,gg)
var oVHD=_oz(z,24,eDHD,tCHD,gg)
_(xUHD,oVHD)
_(tQHD,xUHD)
}
var fWHD=_n('view')
_rz(z,fWHD,'class',25,eDHD,tCHD,gg)
var cXHD=_oz(z,26,eDHD,tCHD,gg)
_(fWHD,cXHD)
_(aPHD,fWHD)
var eRHD=_v()
_(aPHD,eRHD)
if(_oz(z,27,eDHD,tCHD,gg)){eRHD.wxVkey=1
var hYHD=_n('view')
_rz(z,hYHD,'class',28,eDHD,tCHD,gg)
var oZHD=_oz(z,29,eDHD,tCHD,gg)
_(hYHD,oZHD)
_(eRHD,hYHD)
}
tQHD.wxXCkey=1
eRHD.wxXCkey=1
_(fIHD,aPHD)
_(xGHD,fIHD)
var c1HD=_mz(z,'view',['catchtap',30,'class',1,'data-index',2],[],eDHD,tCHD,gg)
_(xGHD,c1HD)
var o2HD=_mz(z,'view',['catchtap',33,'class',1,'data-index',2],[],eDHD,tCHD,gg)
_(xGHD,o2HD)
_(bEHD,xGHD)
return bEHD
}
lAHD.wxXCkey=2
_2z(z,5,aBHD,e,s,gg,lAHD,'item','index','id')
_(c9GD,o0GD)
}
var l3HD=_mz(z,'view',['catchtap',36,'class',1],[],e,s,gg)
var a4HD=_oz(z,38,e,s,gg)
_(l3HD,a4HD)
_(o8GD,l3HD)
var t5HD=_n('view')
_rz(z,t5HD,'class',39,e,s,gg)
var e6HD=_mz(z,'button',['class',40,'formType',1],[],e,s,gg)
var b7HD=_oz(z,42,e,s,gg)
_(e6HD,b7HD)
_(t5HD,e6HD)
_(o8GD,t5HD)
c9GD.wxXCkey=1
_(r,o8GD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_108";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_108();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/realname/realname-select.wxml'] = [$gwx_XC_108, './pages/show/components/realname/realname-select.wxml'];else __wxAppCode__['pages/show/components/realname/realname-select.wxml'] = $gwx_XC_108( './pages/show/components/realname/realname-select.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/components/realname/realname-select.wxss'] = setCssToHead([".",[1],"center__v{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"center__h{left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"select{background:#f5f5f5}\n.",[1],"select__addwrapper{padding:",[0,32]," ",[0,34],"}\n.",[1],"select__addbtn{background:#fff;border:",[0,1]," solid #f03d37;border-radius:",[0,4],";color:#f03d37;font-size:",[0,28],";height:",[0,80],";line-height:",[0,80],";margin:0 auto;text-align:center}\n.",[1],"select__addbtn--disabled{border-color:#ccc;color:#ccc}\n.",[1],"select__plus{font-size:",[0,38],";line-height:",[0,75],"}\n.",[1],"select__reminder{color:#999;font-size:",[0,24],";padding:0 ",[0,100]," ",[0,40],";text-align:center}\n.",[1],"select__list{background:#fff}\n.",[1],"select__item{-webkit-align-items:center;align-items:center;border-bottom:",[0,1]," solid #eee;display:-webkit-flex;display:flex;height:",[0,128],";padding:",[0,20]," ",[0,30],";position:relative}\n.",[1],"select__item::last-child{border-bottom:none}\n.",[1],"select__item--default .",[1],"select__name::after{background:url(https://s0.pipi.cn/wxapp/images/show/address/default.png)no-repeat 50%;background-size:",[0,64]," ",[0,34],";content:\x22\x22;height:",[0,34],";padding-left:",[0,20],";width:",[0,64],"}\n.",[1],"select__name{color:#333;font-size:",[0,30],";height:",[0,40],";line-height:",[0,40],"}\n.",[1],"select__content{-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:space-around;justify-content:space-around;padding-left:",[0,30],";width:calc(-60%)}\n.",[1],"select__content,.",[1],"select__name{display:-webkit-flex;display:flex}\n.",[1],"select__name{-webkit-align-items:center;align-items:center;line-height:",[0,60],"}\n.",[1],"select__name__label{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#333;display:-webkit-flex;display:flex;display:-webkit-box;font-size:",[0,30],";height:",[0,40],";line-height:",[0,40],";max-width:11rem;overflow:hidden;text-overflow:ellipsis}\n.",[1],"select__name__default{background:#fef1dd;border-radius:",[0,4],";color:#f90;font-size:.75rem;font-weight:400;height:1rem;line-height:1rem;margin:0 ",[0,6],";padding:0 ",[0,6],"}\n.",[1],"select__card{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:flex-start;justify-content:flex-start;line-height:1.2;text-align:left}\n.",[1],"select__card .",[1],"select__type{font-size:",[0,24],";padding-right:",[0,20],"}\n.",[1],"select__card .",[1],"select__idnum{font-size:",[0,24],"}\n.",[1],"prompt{color:#f03d37;margin-bottom:",[0,20],"}\n.",[1],"select__del,.",[1],"select__edit{height:100%;width:",[0,80],"!important}\n.",[1],"select__edit{background:url(https://s0.pipi.cn/wxapp/images/show/address/edit.png)no-repeat 50%;background-size:",[0,28]," ",[0,28],"}\n.",[1],"select__del{background:url(https://s0.pipi.cn/wxapp/images/show/address/del.png)no-repeat 50%;background-size:",[0,28]," ",[0,28],"}\n.",[1],"select__add{background:#fff;color:#666;font-size:",[0,26],";height:",[0,90],";line-height:",[0,90],";margin-bottom:",[0,140],";padding:0 ",[0,30],";position:relative;text-align:left}\n.",[1],"select__add::after{border:solid #979797;border-width:0 ",[0,2]," ",[0,2]," 0;content:\x22\x22;height:",[0,20],";position:absolute;right:",[0,30],";top:50%;-webkit-transform:translateY(-50%) rotate(-45deg);transform:translateY(-50%) rotate(-45deg);width:",[0,20],"}\n.",[1],"select__confirmwrapper{background:#f5f5f5;bottom:0;box-sizing:border-box;padding:",[0,30],";position:absolute;width:100%}\n.",[1],"select__confirm{background-color:#f03d37!important;border-radius:",[0,4],";color:#fff;font-size:",[0,30],";height:",[0,80],";line-height:",[0,80],"}\n.",[1],"select__confirm--disabled{opacity:.4;pointer-events:none}\n.",[1],"select__item--disable,.",[1],"select__item--disable .",[1],"select__name__label{color:#ccc}\n.",[1],"select__radio{background:url(https://obj.pipi.cn/festatic/common/media/1639635412784-unselect.png)no-repeat 50%;background-size:",[0,40]," ",[0,40],";height:100%;width:",[0,80],"}\n.",[1],"select__radio--checked{background:url(https://s0.pipi.cn/wxapp/images/show/address/select.png)no-repeat 50%;background-size:",[0,40]," ",[0,40],"}\n",],undefined,{path:"./pages/show/components/realname/realname-select.wxss"});
}