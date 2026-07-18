$gwx48_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_46 || [];
function gz$gwx48_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'order_over']],[1,'order-state order-state-disabled'],[1,'order-state']])
Z([3,'order-state-text-con'])
Z([3,'color: rgba(34, 36, 38, 0.3)'])
Z([3,'-'])
Z([3,'order-state-text'])
Z([a,[[2,'?:'],[[7],[3,'order_over']],[1,'已结束'],[1,'即将结束']]])
Z(z[2])
Z(z[3])
Z([3,'order-time'])
Z([[2,'!'],[[7],[3,'order_over']]])
Z([3,'onTimeEnd'])
Z([3,'countdown-time-block'])
Z([3,'countdown-item-minute'])
Z([3,'countdown-item-second'])
Z([3,'countdown-time'])
Z([1,1000])
Z([3,'mm:ss'])
Z([[7],[3,'group_order_remaining_time']])
Z([[7],[3,'order_over']])
Z([[7],[3,'participant_info_list']])
Z([a,[3,'margin-top: '],[[2,'?:'],[[7],[3,'order_over']],[1,'24rpx'],[1,'16rpx']]])
Z([3,'order-btn'])
Z([3,'参与拼单'])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_46=true;
var x=['./waimai-bargain-sub1/components/home_nearby_item/components/nearby_card/components/group_order_state_column/default/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_46_1()
var xQV=_n('view')
_rz(z,xQV,'class',0,e,s,gg)
var oRV=_n('view')
_rz(z,oRV,'class',1,e,s,gg)
var fSV=_n('text')
_rz(z,fSV,'style',2,e,s,gg)
var cTV=_oz(z,3,e,s,gg)
_(fSV,cTV)
_(oRV,fSV)
var hUV=_n('text')
_rz(z,hUV,'class',4,e,s,gg)
var oVV=_oz(z,5,e,s,gg)
_(hUV,oVV)
_(oRV,hUV)
var cWV=_n('text')
_rz(z,cWV,'style',6,e,s,gg)
var oXV=_oz(z,7,e,s,gg)
_(cWV,oXV)
_(oRV,cWV)
_(xQV,oRV)
var lYV=_n('view')
_rz(z,lYV,'class',8,e,s,gg)
var aZV=_v()
_(lYV,aZV)
if(_oz(z,9,e,s,gg)){aZV.wxVkey=1
var t1V=_mz(z,'count-down',['bind:timeend',10,'customItemClass',1,'customMinuteItemClass',2,'customSecondItemClass',3,'customTimeClass',4,'duration',5,'format',6,'leftMSecond',7],[],e,s,gg)
_(aZV,t1V)
}
aZV.wxXCkey=1
aZV.wxXCkey=3
_(xQV,lYV)
var e2V=_mz(z,'order-avatar',['disabled',18,'participant_info_list',1,'style',2],[],e,s,gg)
_(xQV,e2V)
var b3V=_n('view')
_rz(z,b3V,'class',21,e,s,gg)
var o4V=_oz(z,22,e,s,gg)
_(b3V,o4V)
_(xQV,b3V)
_(r,xQV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/components/home_nearby_item/components/nearby_card/components/group_order_state_column/default/index.wxml'] = [$gwx48_XC_46, './waimai-bargain-sub1/components/home_nearby_item/components/nearby_card/components/group_order_state_column/default/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/components/home_nearby_item/components/nearby_card/components/group_order_state_column/default/index.wxml'] = $gwx48_XC_46( './waimai-bargain-sub1/components/home_nearby_item/components/nearby_card/components/group_order_state_column/default/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['waimai-bargain-sub1/components/home_nearby_item/components/nearby_card/components/group_order_state_column/default/index.wxss'] = setCssToHead([".",[1],"order-state{align-items:center;display:flex;flex-direction:column;height:100%;justify-content:center;position:relative;width:100%}\n.",[1],"order-state-disabled{color:#858687}\n.",[1],"order-state-text-con{align-items:center;display:flex;font-size:",[0,22],";font-weight:400}\n.",[1],"order-state-text{color:#222426;margin:auto ",[0,4],"}\n.",[1],"order-state-disabled .",[1],"order-state-text{color:#858687}\n.",[1],"order-time{color:#ff250d;display:flex;flex-direction:row;font-weight:400;justify-content:center;width:100%}\n.",[1],"countdown-time{background-color:initial!important;font-size:",[0,22],"!important;font-weight:500!important;min-width:auto!important}\n.",[1],"countdown-item-minute::after,.",[1],"countdown-time{color:#ff250d!important}\n.",[1],"countdown-item-second::after{content:\x22\x22!important;font-size:0}\n.",[1],"order-state-disabled .",[1],"order-btn{background:#bcbcbd}\n.",[1],"order-btn{align-items:center;background:linear-gradient(90deg,#ff250d,#ff3266);border-radius:",[0,19],";color:#fff;font-size:",[0,24],";font-weight:700;height:",[0,48],";line-height:",[0,48],";margin-bottom:",[0,50],";margin-top:auto;text-align:center;width:",[0,128],"}\n",],undefined,{path:"./waimai-bargain-sub1/components/home_nearby_item/components/nearby_card/components/group_order_state_column/default/index.wxss"});
}