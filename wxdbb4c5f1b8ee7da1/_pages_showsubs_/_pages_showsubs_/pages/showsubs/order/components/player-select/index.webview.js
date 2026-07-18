$gwx14_XC_94=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_94 || [];
function gz$gwx14_XC_94_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_94_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_94_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_94_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSubmit'])
Z([3,'select'])
Z([[6],[[7],[3,'playerInfoList']],[3,'length']])
Z([3,'select__list'])
Z([3,'selectedPlayerID'])
Z([[7],[3,'playerInfoList']])
Z([[6],[[7],[3,'item']],[3,'contestantInstanceId']])
Z([3,'select__item'])
Z([3,'onPlayerTap'])
Z([a,[3,'select__radio '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isChecked']],[1,'select__radio--checked'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'select__content'])
Z([3,'select__name'])
Z([a,[[6],[[7],[3,'item']],[3,'contestantName']]])
Z([3,'onEditTap'])
Z([3,'select__edit'])
Z(z[6])
Z(z[10])
Z([3,'onDelTap'])
Z([3,'select__del'])
Z(z[6])
Z(z[10])
Z([3,'onAddTap'])
Z([3,'select__add'])
Z([3,'添加新的相关信息'])
Z([3,'select__confirmwrapper'])
Z([a,[3,'select__confirm '],[[2,'?:'],[[2,'!'],[[7],[3,'selectedPlayer']]],[1,'select__confirm--disabled'],[1,'']]])
Z([3,'submit'])
Z([3,'确认选择'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_94_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_94_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_94=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_94=true;
var x=['./pages/showsubs/order/components/player-select/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_94_1()
var oZAD=_mz(z,'form',['bindsubmit',0,'class',1],[],e,s,gg)
var c1AD=_v()
_(oZAD,c1AD)
if(_oz(z,2,e,s,gg)){c1AD.wxVkey=1
var o2AD=_mz(z,'radio-group',['class',3,'name',1],[],e,s,gg)
var l3AD=_v()
_(o2AD,l3AD)
var a4AD=function(e6AD,t5AD,b7AD,gg){
var x9AD=_n('view')
_rz(z,x9AD,'class',7,e6AD,t5AD,gg)
var o0AD=_mz(z,'view',['bindtap',8,'class',1,'data-index',2],[],e6AD,t5AD,gg)
_(x9AD,o0AD)
var fABD=_n('view')
_rz(z,fABD,'class',11,e6AD,t5AD,gg)
var cBBD=_n('span')
_rz(z,cBBD,'class',12,e6AD,t5AD,gg)
var hCBD=_oz(z,13,e6AD,t5AD,gg)
_(cBBD,hCBD)
_(fABD,cBBD)
_(x9AD,fABD)
var oDBD=_mz(z,'view',['catchtap',14,'class',1,'data-id',2,'data-index',3],[],e6AD,t5AD,gg)
_(x9AD,oDBD)
var cEBD=_mz(z,'view',['catchtap',18,'class',1,'data-id',2,'data-index',3],[],e6AD,t5AD,gg)
_(x9AD,cEBD)
_(b7AD,x9AD)
return b7AD
}
l3AD.wxXCkey=2
_2z(z,5,a4AD,e,s,gg,l3AD,'item','index','{{item.contestantInstanceId}}')
_(c1AD,o2AD)
}
var oFBD=_mz(z,'view',['catchtap',22,'class',1],[],e,s,gg)
var lGBD=_oz(z,24,e,s,gg)
_(oFBD,lGBD)
_(oZAD,oFBD)
var aHBD=_n('view')
_rz(z,aHBD,'class',25,e,s,gg)
var tIBD=_mz(z,'button',['class',26,'formType',1],[],e,s,gg)
var eJBD=_oz(z,28,e,s,gg)
_(tIBD,eJBD)
_(aHBD,tIBD)
_(oZAD,aHBD)
c1AD.wxXCkey=1
_(r,oZAD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_94";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_94();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/order/components/player-select/index.wxml'] = [$gwx14_XC_94, './pages/showsubs/order/components/player-select/index.wxml'];else __wxAppCode__['pages/showsubs/order/components/player-select/index.wxml'] = $gwx14_XC_94( './pages/showsubs/order/components/player-select/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/showsubs/order/components/player-select/index.wxss'] = setCssToHead([".",[1],"center__v{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"center__h{left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"select{background:#f5f5f5}\n.",[1],"select__list{background:#fff}\n.",[1],"select__item{-webkit-align-items:center;align-items:center;border-bottom:",[0,1]," solid #eee;display:-webkit-flex;display:flex;height:",[0,90],";padding:",[0,20]," ",[0,30],";position:relative}\n.",[1],"select__item::last-child{border-bottom:none}\n.",[1],"select__name{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#333;display:-webkit-flex;display:flex;display:-webkit-box;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;height:",[0,40],";line-height:",[0,40],";overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.",[1],"select__content{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:space-around;justify-content:space-around;padding-left:",[0,30],";width:calc(-60%)}\n.",[1],"select__del,.",[1],"select__edit{height:100%;width:",[0,80],"!important}\n.",[1],"select__edit{background:url(https://s0.pipi.cn/wxapp/images/show/address/edit.png)no-repeat 50%;background-size:",[0,28]," ",[0,28],"}\n.",[1],"select__del{background:url(https://s0.pipi.cn/wxapp/images/show/address/del.png)no-repeat 50%;background-size:",[0,28]," ",[0,28],"}\n.",[1],"select__add{background:#fff;color:#666;font-size:",[0,26],";height:",[0,90],";line-height:",[0,90],";margin-bottom:",[0,140],";padding:0 ",[0,30],";position:relative}\n.",[1],"select__add::after{border:solid #979797;border-width:0 ",[0,2]," ",[0,2]," 0;content:\x22\x22;height:",[0,20],";position:absolute;right:",[0,30],";top:50%;-webkit-transform:translateY(-50%) rotate(-45deg);transform:translateY(-50%) rotate(-45deg);width:",[0,20],"}\n.",[1],"select__confirmwrapper{background:#f5f5f5;bottom:0;box-sizing:border-box;padding:",[0,30],";position:absolute;width:100%}\n.",[1],"select__confirm{background-color:#f03d37!important;border-radius:",[0,4],";color:#fff;font-size:15px;height:",[0,80],";line-height:",[0,80],"}\n.",[1],"select__confirm--disabled{opacity:.4;pointer-events:none}\n.",[1],"select__radio{background:url(https://s0.pipi.cn/wxapp/images/show/address/noselect.png)no-repeat 50%;background-size:",[0,40]," ",[0,40],";height:100%;width:",[0,44],"}\n.",[1],"select__radio--checked{background:url(https://s0.pipi.cn/wxapp/images/show/address/select.png)no-repeat 50%;background-size:",[0,40]," ",[0,40],"}\n",],undefined,{path:"./pages/showsubs/order/components/player-select/index.wxss"});
}