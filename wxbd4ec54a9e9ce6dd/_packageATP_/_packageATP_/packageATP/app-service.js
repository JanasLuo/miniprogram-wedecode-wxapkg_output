var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['packageATP/ATPHome/components/PlayerBlock.json'] = {"usingComponents":{},"component":true};
		__wxAppCode__['packageATP/NewATP/ATPIndex.json'] = {"navigationBarTitleText":"","usingComponents":{"photo-swiper":"/components/PhotoSwiper/PhotoSwiper","u-read-more":"/node-modules/uview-ui/components/u-read-more/u-read-more","u-modal":"/node-modules/uview-ui/components/u-modal/u-modal","coupon-horizontal":"/packageATP/templates/CouponHorizontal","coupon-vertical":"/packageATP/templates/CouponVertical","one-row-horizontal":"/packageATP/templates/OneRowHorizontal","show-vertical":"/packageATP/templates/ShowVertical","show-horizontal":"/packageATP/templates/ShowHorizontal","circle-role":"/packageATP/templates/CircleRole","banner":"/packageATP/templates/Banner","recommond-news":"/packageATP/templates/RecommondNews","row-block":"/packageATP/buildBlock/RowBlock","row-block-with-price":"/packageATP/buildBlock/RowBlockWithPrice","one-two-row-block":"/packageATP/buildBlock/OneTwoRowBlock","one-three-column-block":"/packageATP/buildBlock/OneThreeColumnBlock","one-row-block":"/packageATP/buildBlock/OneRowBlock","video":"/packageATP/templates/Video"}};
		__wxAppCode__['packageATP/buildBlock/OneRowBlock.json'] = {"usingComponents":{"u-icon":"/node-modules/uview-ui/components/u-icon/u-icon"},"component":true};
		__wxAppCode__['packageATP/buildBlock/OneThreeColumnBlock.json'] = {"usingComponents":{"u-icon":"/node-modules/uview-ui/components/u-icon/u-icon"},"component":true};
		__wxAppCode__['packageATP/buildBlock/OneTwoRowBlock.json'] = {"usingComponents":{"u-icon":"/node-modules/uview-ui/components/u-icon/u-icon"},"component":true};
		__wxAppCode__['packageATP/buildBlock/RowBlock.json'] = {"usingComponents":{"u-icon":"/node-modules/uview-ui/components/u-icon/u-icon"},"component":true};
		__wxAppCode__['packageATP/buildBlock/RowBlockWithPrice.json'] = {"usingComponents":{"u-icon":"/node-modules/uview-ui/components/u-icon/u-icon"},"component":true};
		__wxAppCode__['packageATP/templates/Banner.json'] = {"component":true,"usingComponents":{"u-swiper":"/node-modules/uview-ui/components/u-swiper/u-swiper","title":"/packageATP/templates/common/Title"}};
		__wxAppCode__['packageATP/templates/CircleRole.json'] = {"component":true,"usingComponents":{"title":"/packageATP/templates/common/Title","player-block":"/packageATP/ATPHome/components/PlayerBlock"}};
		__wxAppCode__['packageATP/templates/CouponHorizontal.json'] = {"component":true,"usingComponents":{"title":"/packageATP/templates/common/Title"}};
		__wxAppCode__['packageATP/templates/CouponVertical.json'] = {"component":true,"usingComponents":{"title":"/packageATP/templates/common/Title"}};
		__wxAppCode__['packageATP/templates/OneRowHorizontal.json'] = {"component":true,"usingComponents":{"title":"/packageATP/templates/common/Title"}};
		__wxAppCode__['packageATP/templates/RecommondNews.json'] = {"component":true,"usingComponents":{"scroll-to-view":"/components/ScrollToView/ScrollToView","agency-item":"/components/AgencyItem/AgencyItem","title":"/packageATP/templates/common/Title"}};
		__wxAppCode__['packageATP/templates/ShowHorizontal.json'] = {"component":true,"usingComponents":{"title":"/packageATP/templates/common/Title"}};
		__wxAppCode__['packageATP/templates/ShowVertical.json'] = {"component":true,"usingComponents":{"title":"/packageATP/templates/common/Title"}};
		__wxAppCode__['packageATP/templates/Video.json'] = {"component":true,"usingComponents":{"title":"/packageATP/templates/common/Title"}};
		__wxAppCode__['packageATP/templates/common/Title.json'] = {"usingComponents":{"u-icon":"/node-modules/uview-ui/components/u-icon/u-icon"},"component":true};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx6 || [];
__WXML_GLOBAL__.ops_set.$gwx6=z;
__WXML_GLOBAL__.ops_init.$gwx6=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx6();$gwx6_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_0 || [];
function gz$gwx6_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'player-block data-v-2e448b1e'])
Z([[2,'+'],[[2,'+'],[1,'flex-direction:'],[[2,'?:'],[[2,'==='],[[7],[3,'pos']],[1,'bottom']],[1,'column'],[[2,'?:'],[[2,'==='],[[7],[3,'pos']],[1,'left']],[1,'row-reverse'],[1,'row']]]],[1,';']])
Z([[2,'==='],[[6],[[7],[3,'$root']],[3,'g0']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'$root']],[3,'g1']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_0=true;
var x=['./packageATP/ATPHome/components/PlayerBlock.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_0_1()
var oB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
else{xC.wxVkey=2
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/ATPHome/components/PlayerBlock.wxml'] = [$gwx6_XC_0, './packageATP/ATPHome/components/PlayerBlock.wxml'];else __wxAppCode__['packageATP/ATPHome/components/PlayerBlock.wxml'] = $gwx6_XC_0( './packageATP/ATPHome/components/PlayerBlock.wxml' );
	;__wxRoute = "packageATP/ATPHome/components/PlayerBlock";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/ATPHome/components/PlayerBlock.js";define("packageATP/ATPHome/components/PlayerBlock.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/ATPHome/components/PlayerBlock"],{"2de3":function(t,e,o){var n=o("e0fc");o.n(n).a},"39fa":function(t,e,o){o.r(e);var n=o("a0d4"),r=o.n(n);for(var c in n)["default"].indexOf(c)<0&&function(t){o.d(e,t,(function(){return n[t]}))}(c);e.default=r.a},6810:function(t,e,o){o.d(e,"b",(function(){return n})),o.d(e,"c",(function(){return r})),o.d(e,"a",(function(){}));var n=function(){var t=this,e=(t.$createElement,t._self._c,t.items.length),o=1!==e?t.items.length:null,n=t.items.length,r=n>1?t.items.map((function(t){return t.playerName})).join("/"):null;t.$mp.data=Object.assign({},{$root:{g0:e,g1:o,g2:n,g3:r}})},r=[]},a0d4:function(e,o,n){function r(e){return(r="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var c=n("9ab4"),a=function(t){return t&&t.__esModule?t:{default:t}}(n("66fd")),u=n("60a3");function i(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function f(t,e,o){return e=p(e),function(t,e){if(e&&("object"===r(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,o||[],p(t).constructor):e.apply(t,o))}function p(t){return(p=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function l(t,e){return(l=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var d=function(t){function e(){return i(this,e),f(this,e,arguments)}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&l(t,e)}(e,t),function(t,e,o){return Object.defineProperty(t,"prototype",{writable:!1}),t}(e)}(a.default);(0,c.__decorate)([(0,u.Prop)({required:!0})],d.prototype,"items",void 0),(0,c.__decorate)([(0,u.Prop)({default:120})],d.prototype,"imgWidth",void 0),(0,c.__decorate)([(0,u.Prop)({default:24})],d.prototype,"fontSize",void 0),(0,c.__decorate)([(0,u.Prop)({default:"bottom"})],d.prototype,"pos",void 0),(0,c.__decorate)([(0,u.Prop)({default:0})],d.prototype,"marginLeft",void 0),(0,c.__decorate)([(0,u.Prop)({default:0})],d.prototype,"marginTop",void 0),(0,c.__decorate)([(0,u.Prop)({default:0})],d.prototype,"marginRight",void 0),(0,c.__decorate)([(0,u.Prop)({default:"#333"})],d.prototype,"color",void 0),(0,c.__decorate)([(0,u.Prop)({default:"left"})],d.prototype,"textAlign",void 0),d=(0,c.__decorate)([u.Component],d),o.default=d},a837:function(t,e,o){o.r(e);var n=o("6810"),r=o("39fa");for(var c in r)["default"].indexOf(c)<0&&function(t){o.d(e,t,(function(){return r[t]}))}(c);o("2de3");var a=o("f0c5"),u=Object(a.a)(r.default,n.b,n.c,!1,null,"2e448b1e",null,!1,n.a,void 0);e.default=u.exports},e0fc:function(t,e,o){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageATP/ATPHome/components/PlayerBlock-create-component",{"packageATP/ATPHome/components/PlayerBlock-create-component":function(t,e,o){o("543d").createComponent(o("a837"))}},[["packageATP/ATPHome/components/PlayerBlock-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageATP/ATPHome/components/PlayerBlock.js'});require("packageATP/ATPHome/components/PlayerBlock.js");$gwx6_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_1 || [];
function gz$gwx6_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'atp-home'])
Z([3,'home-main'])
Z([[6],[[7],[3,'$root']],[3,'g0']])
Z([1,true])
Z([3,'__l'])
Z(z[3])
Z([[6],[[7],[3,'event']],[3,'picture']])
Z([3,'153e5c89-1'])
Z([3,'home-inner'])
Z([3,'header'])
Z([[7],[3,'isApp']])
Z([[2,'&&'],[[7],[3,'event']],[[6],[[7],[3,'event']],[3,'remark']]])
Z(z[4])
Z([3,'vue-ref'])
Z([3,'更多'])
Z([3,'#999'])
Z([3,'uReadMore'])
Z([3,'26'])
Z([3,'收起'])
Z([[9],[[8],'backgroundImage',[1,'linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, #fff 15%)']],[[8],'padding',[1,0]]])
Z([3,'80'])
Z([3,'0'])
Z(z[3])
Z([3,'153e5c89-2'])
Z([[4],[[5],[1,'default']]])
Z([3,'inx'])
Z([3,'template'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[25])
Z([[6],[[7],[3,'template']],[3,'m0']])
Z([[6],[[6],[[7],[3,'template']],[3,'$orig']],[3,'authorize']])
Z(z[4])
Z([[6],[[6],[[7],[3,'template']],[3,'$orig']],[3,'jumpContent']])
Z([[6],[[6],[[7],[3,'template']],[3,'$orig']],[3,'jumpType']])
Z([[6],[[7],[3,'template']],[3,'g1']])
Z([[6],[[6],[[7],[3,'template']],[3,'$orig']],[3,'more']])
Z([[6],[[6],[[7],[3,'template']],[3,'$orig']],[3,'moreName']])
Z([[6],[[6],[[7],[3,'template']],[3,'$orig']],[3,'name']])
Z([[2,'+'],[1,'153e5c89-3-'],[[7],[3,'inx']]])
Z([[6],[[7],[3,'template']],[3,'m1']])
Z(z[30])
Z(z[4])
Z(z[32])
Z(z[33])
Z([[2,'||'],[[6],[[6],[[7],[3,'template']],[3,'$orig']],[3,'resources']],[[4],[[5]]]])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[2,'+'],[1,'153e5c89-4-'],[[7],[3,'inx']]])
Z([[6],[[7],[3,'template']],[3,'m2']])
Z(z[30])
Z(z[4])
Z(z[32])
Z(z[33])
Z(z[44])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[2,'+'],[1,'153e5c89-5-'],[[7],[3,'inx']]])
Z([[6],[[7],[3,'template']],[3,'m3']])
Z(z[30])
Z(z[4])
Z(z[32])
Z(z[33])
Z(z[44])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[2,'+'],[1,'153e5c89-6-'],[[7],[3,'inx']]])
Z([[6],[[7],[3,'template']],[3,'m4']])
Z(z[30])
Z(z[4])
Z(z[32])
Z(z[33])
Z(z[44])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[2,'+'],[1,'153e5c89-7-'],[[7],[3,'inx']]])
Z([[6],[[7],[3,'template']],[3,'m5']])
Z(z[30])
Z(z[4])
Z(z[32])
Z(z[33])
Z(z[44])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[2,'+'],[1,'153e5c89-8-'],[[7],[3,'inx']]])
Z([[6],[[7],[3,'template']],[3,'m6']])
Z(z[30])
Z(z[4])
Z(z[32])
Z(z[33])
Z(z[44])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[2,'+'],[1,'153e5c89-9-'],[[7],[3,'inx']]])
Z([[6],[[7],[3,'template']],[3,'m7']])
Z(z[30])
Z(z[4])
Z(z[32])
Z(z[33])
Z(z[44])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[2,'+'],[1,'153e5c89-10-'],[[7],[3,'inx']]])
Z([[6],[[7],[3,'template']],[3,'m8']])
Z(z[30])
Z(z[4])
Z(z[32])
Z(z[33])
Z(z[44])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[2,'+'],[1,'153e5c89-11-'],[[7],[3,'inx']]])
Z([[6],[[7],[3,'template']],[3,'m9']])
Z(z[30])
Z(z[4])
Z(z[32])
Z(z[33])
Z(z[44])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[2,'+'],[1,'153e5c89-12-'],[[7],[3,'inx']]])
Z([[6],[[7],[3,'template']],[3,'m10']])
Z(z[30])
Z(z[4])
Z(z[32])
Z(z[33])
Z(z[44])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[2,'+'],[1,'153e5c89-13-'],[[7],[3,'inx']]])
Z([[6],[[7],[3,'template']],[3,'m11']])
Z(z[30])
Z(z[4])
Z(z[32])
Z(z[33])
Z(z[44])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[2,'+'],[1,'153e5c89-14-'],[[7],[3,'inx']]])
Z([[6],[[7],[3,'template']],[3,'m12']])
Z(z[30])
Z(z[32])
Z(z[33])
Z(z[44])
Z(z[35])
Z(z[36])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'width:'],[1,'100%']],[1,';']],[[2,'+'],[[2,'+'],[1,'height:'],[1,'auto']],[1,';']]])
Z(z[37])
Z([[7],[3,'pageCode']])
Z(z[4])
Z(z[13])
Z([3,'RecommondNews'])
Z(z[158])
Z([3,'153e5c89-15'])
Z(z[4])
Z([3,'__e'])
Z(z[13])
Z([3,'我知道了'])
Z([3,'该页面已停用'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'close']]]]]]]]])
Z([3,'errModal'])
Z([[7],[3,'errShow']])
Z([3,'153e5c89-16'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_1=true;
var x=['./packageATP/NewATP/ATPIndex.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_1_1()
var cF=_n('view')
_rz(z,cF,'class',0,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',1,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,2,e,s,gg)){oH.wxVkey=1
var cI=_mz(z,'photo-swiper',['autoplay',3,'bind:__l',1,'circular',2,'photos',3,'vueId',4],[],e,s,gg)
_(oH,cI)
}
var oJ=_n('view')
_rz(z,oJ,'class',8,e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',9,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,10,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,11,e,s,gg)){eN.wxVkey=1
var bO=_mz(z,'u-read-more',['bind:__l',12,'class',1,'closeText',2,'color',3,'data-ref',4,'fontSize',5,'openText',6,'shadowStyle',7,'showHeight',8,'textIndent',9,'toggle',10,'vueId',11,'vueSlots',12],[],e,s,gg)
_(eN,bO)
}
tM.wxXCkey=1
eN.wxXCkey=1
eN.wxXCkey=3
_(oJ,aL)
var oP=_v()
_(oJ,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_n('view')
var cW=_v()
_(oV,cW)
if(_oz(z,29,fS,oR,gg)){cW.wxVkey=1
var aZ=_mz(z,'one-row-block',['authorize',30,'bind:__l',1,'jumpContent',2,'jumpType',3,'list',4,'more',5,'moreName',6,'title',7,'vueId',8],[],fS,oR,gg)
_(cW,aZ)
}
var oX=_v()
_(oV,oX)
if(_oz(z,39,fS,oR,gg)){oX.wxVkey=1
var t1=_mz(z,'row-block',['authorize',40,'bind:__l',1,'jumpContent',2,'jumpType',3,'list',4,'more',5,'moreName',6,'title',7,'vueId',8],[],fS,oR,gg)
_(oX,t1)
}
else{oX.wxVkey=2
var e2=_v()
_(oX,e2)
if(_oz(z,49,fS,oR,gg)){e2.wxVkey=1
var b3=_mz(z,'row-block-with-price',['authorize',50,'bind:__l',1,'jumpContent',2,'jumpType',3,'list',4,'more',5,'moreName',6,'title',7,'vueId',8],[],fS,oR,gg)
_(e2,b3)
}
else{e2.wxVkey=2
var o4=_v()
_(e2,o4)
if(_oz(z,59,fS,oR,gg)){o4.wxVkey=1
var x5=_mz(z,'one-two-row-block',['authorize',60,'bind:__l',1,'jumpContent',2,'jumpType',3,'list',4,'more',5,'moreName',6,'title',7,'vueId',8],[],fS,oR,gg)
_(o4,x5)
}
else{o4.wxVkey=2
var o6=_v()
_(o4,o6)
if(_oz(z,69,fS,oR,gg)){o6.wxVkey=1
var f7=_mz(z,'one-three-column-block',['authorize',70,'bind:__l',1,'jumpContent',2,'jumpType',3,'list',4,'more',5,'moreName',6,'title',7,'vueId',8],[],fS,oR,gg)
_(o6,f7)
}
o6.wxXCkey=1
o6.wxXCkey=3
}
o4.wxXCkey=1
o4.wxXCkey=3
o4.wxXCkey=3
}
e2.wxXCkey=1
e2.wxXCkey=3
e2.wxXCkey=3
}
var lY=_v()
_(oV,lY)
if(_oz(z,79,fS,oR,gg)){lY.wxVkey=1
var c8=_mz(z,'coupon-horizontal',['authorize',80,'bind:__l',1,'jumpContent',2,'jumpType',3,'list',4,'more',5,'moreName',6,'title',7,'vueId',8],[],fS,oR,gg)
_(lY,c8)
}
else{lY.wxVkey=2
var h9=_v()
_(lY,h9)
if(_oz(z,89,fS,oR,gg)){h9.wxVkey=1
var o0=_mz(z,'coupon-vertical',['authorize',90,'bind:__l',1,'jumpContent',2,'jumpType',3,'list',4,'more',5,'moreName',6,'title',7,'vueId',8],[],fS,oR,gg)
_(h9,o0)
}
else{h9.wxVkey=2
var cAB=_v()
_(h9,cAB)
if(_oz(z,99,fS,oR,gg)){cAB.wxVkey=1
var oBB=_mz(z,'one-row-horizontal',['authorize',100,'bind:__l',1,'jumpContent',2,'jumpType',3,'list',4,'more',5,'moreName',6,'title',7,'vueId',8],[],fS,oR,gg)
_(cAB,oBB)
}
else{cAB.wxVkey=2
var lCB=_v()
_(cAB,lCB)
if(_oz(z,109,fS,oR,gg)){lCB.wxVkey=1
var aDB=_mz(z,'show-vertical',['authorize',110,'bind:__l',1,'jumpContent',2,'jumpType',3,'list',4,'more',5,'moreName',6,'title',7,'vueId',8],[],fS,oR,gg)
_(lCB,aDB)
}
else{lCB.wxVkey=2
var tEB=_v()
_(lCB,tEB)
if(_oz(z,119,fS,oR,gg)){tEB.wxVkey=1
var eFB=_mz(z,'show-horizontal',['authorize',120,'bind:__l',1,'jumpContent',2,'jumpType',3,'list',4,'more',5,'moreName',6,'title',7,'vueId',8],[],fS,oR,gg)
_(tEB,eFB)
}
else{tEB.wxVkey=2
var bGB=_v()
_(tEB,bGB)
if(_oz(z,129,fS,oR,gg)){bGB.wxVkey=1
var oHB=_mz(z,'circle-role',['authorize',130,'bind:__l',1,'jumpContent',2,'jumpType',3,'list',4,'more',5,'moreName',6,'title',7,'vueId',8],[],fS,oR,gg)
_(bGB,oHB)
}
else{bGB.wxVkey=2
var xIB=_v()
_(bGB,xIB)
if(_oz(z,139,fS,oR,gg)){xIB.wxVkey=1
var oJB=_mz(z,'banner',['authorize',140,'bind:__l',1,'jumpContent',2,'jumpType',3,'list',4,'more',5,'moreName',6,'title',7,'vueId',8],[],fS,oR,gg)
_(xIB,oJB)
}
else{xIB.wxVkey=2
var fKB=_v()
_(xIB,fKB)
if(_oz(z,149,fS,oR,gg)){fKB.wxVkey=1
var cLB=_mz(z,'video',['authorize',150,'jumpContent',1,'jumpType',2,'list',3,'more',4,'moreName',5,'style',6,'title',7],[],fS,oR,gg)
_(fKB,cLB)
}
fKB.wxXCkey=1
fKB.wxXCkey=3
}
xIB.wxXCkey=1
xIB.wxXCkey=3
xIB.wxXCkey=3
}
bGB.wxXCkey=1
bGB.wxXCkey=3
bGB.wxXCkey=3
}
tEB.wxXCkey=1
tEB.wxXCkey=3
tEB.wxXCkey=3
}
lCB.wxXCkey=1
lCB.wxXCkey=3
lCB.wxXCkey=3
}
cAB.wxXCkey=1
cAB.wxXCkey=3
cAB.wxXCkey=3
}
h9.wxXCkey=1
h9.wxXCkey=3
h9.wxXCkey=3
}
cW.wxXCkey=1
cW.wxXCkey=3
oX.wxXCkey=1
oX.wxXCkey=3
oX.wxXCkey=3
lY.wxXCkey=1
lY.wxXCkey=3
lY.wxXCkey=3
_(cT,oV)
return cT
}
oP.wxXCkey=4
_2z(z,27,xQ,e,s,gg,oP,'template','inx','inx')
var lK=_v()
_(oJ,lK)
if(_oz(z,158,e,s,gg)){lK.wxVkey=1
var hMB=_mz(z,'recommond-news',['bind:__l',159,'class',1,'data-ref',2,'pageCode',3,'vueId',4],[],e,s,gg)
_(lK,hMB)
}
lK.wxXCkey=1
lK.wxXCkey=3
_(hG,oJ)
oH.wxXCkey=1
oH.wxXCkey=3
_(cF,hG)
var oNB=_mz(z,'u-modal',['bind:__l',164,'bind:confirm',1,'class',2,'confirmText',3,'content',4,'data-event-opts',5,'data-ref',6,'value',7,'vueId',8],[],e,s,gg)
_(cF,oNB)
_(r,cF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/NewATP/ATPIndex.wxml'] = [$gwx6_XC_1, './packageATP/NewATP/ATPIndex.wxml'];else __wxAppCode__['packageATP/NewATP/ATPIndex.wxml'] = $gwx6_XC_1( './packageATP/NewATP/ATPIndex.wxml' );
	;__wxRoute = "packageATP/NewATP/ATPIndex";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/NewATP/ATPIndex.js";define("packageATP/NewATP/ATPIndex.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/NewATP/ATPIndex"],{"3c31":function(e,t,n){var r=n("7a75");n.n(r).a},"4a1c":function(e,t,n){n.r(t);var r=n("e975"),o=n.n(r);for(var i in r)["default"].indexOf(i)<0&&function(e){n.d(t,e,(function(){return r[e]}))}(i);t.default=o.a},"6e78":function(e,t,n){(function(e,t){n("6cdc");var r=function(e){return e&&e.__esModule?e:{default:e}}(n("7462"));e.__webpack_require_UNI_MP_PLUGIN__=n,t(r.default)}).call(this,n("bc2e").default,n("543d").createPage)},7462:function(e,t,n){n.r(t);var r=n("8c80"),o=n("4a1c");for(var i in o)["default"].indexOf(i)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(i);n("3c31");var a=n("f0c5"),c=Object(a.a)(o.default,r.b,r.c,!1,null,null,null,!1,r.a,void 0);t.default=c.exports},"7a75":function(e,t,n){},"8c80":function(e,t,n){n.d(t,"b",(function(){return o})),n.d(t,"c",(function(){return i})),n.d(t,"a",(function(){return r}));var r={PhotoSwiper:function(){return n.e("components/PhotoSwiper/PhotoSwiper").then(n.bind(null,"54eb"))},uReadMore:function(){return n.e("node-modules/uview-ui/components/u-read-more/u-read-more").then(n.bind(null,"5561"))},uModal:function(){return n.e("node-modules/uview-ui/components/u-modal/u-modal").then(n.bind(null,"078c"))}},o=function(){var e=this,t=(e.$createElement,e._self._c,e.event&&e.event.picture&&e.event.picture.length>0),n=e.__map(e.templateModel,(function(t,n){var r=e.__get_orig(t),o="template_style_r1_c4_popular_selling"===t.styleCode&&e.checkShow(t.resources),i=o?(t.resources||[]).slice(0,4):null,a="template_style_r1_c2"===t.styleCode&&e.checkShow(t.resources),c=a?null:"template_style_r1_c3"===t.styleCode&&e.checkShow(t.resources),u=a||c?null:"template_style_r1_c2_l1_r2"===t.styleCode&&e.checkShow(t.resources),l=a||c||u?null:"template_style_r2_c1_t1_b3"===t.styleCode&&e.checkShow(t.resources),s="template_style_l_picture_r_text"===t.styleCode&&e.checkShow(t.resources),f=s?null:"template_style_up_picture_down_button"===t.styleCode&&e.checkShow(t.resources),h=s||f?null:"template_style_roll_banner"===t.styleCode&&e.checkShow(t.resources),p=s||f||h?null:"template_style_up_picture_down_text"===t.styleCode&&e.checkShow(t.resources),d=s||f||h||p?null:"template_style_l_big_picture_r_text"===t.styleCode&&e.checkShow(t.resources),y=s||f||h||p||d?null:"template_style_roll_round_banner"===t.styleCode&&e.checkShow(t.resources),m=s||f||h||p||d||y?null:"template_style_fix_banner"===t.styleCode&&e.checkShow(t.resources);return{$orig:r,m0:o,g1:i,m1:a,m2:c,m3:u,m4:l,m5:s,m6:f,m7:h,m8:p,m9:d,m10:y,m11:m,m12:s||f||h||p||d||y||m?null:"template_style_video"===t.styleCode&&e.checkShow(t.resources)}}));e.$mp.data=Object.assign({},{$root:{g0:t,l0:n}})},i=[]},e975:function(t,n,r){(function(t){function o(t){return(o="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var i=r("9ab4"),a=r("60a3"),c=r("6022"),u=r("0b42"),l=r("fb34"),s=r("780d"),f=r("a5be");function h(){
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */h=function(){return t};var e,t={},n=Object.prototype,r=n.hasOwnProperty,i=Object.defineProperty||function(e,t,n){e[t]=n.value},a="function"==typeof Symbol?Symbol:{},c=a.iterator||"@@iterator",u=a.asyncIterator||"@@asyncIterator",l=a.toStringTag||"@@toStringTag";function s(e,t,n){return Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}),e[t]}try{s({},"")}catch(e){s=function(e,t,n){return e[t]=n}}function f(e,t,n,r){var o=t&&t.prototype instanceof g?t:g,a=Object.create(o.prototype),c=new L(r||[]);return i(a,"_invoke",{value:O(e,n,c)}),a}function p(e,t,n){try{return{type:"normal",arg:e.call(t,n)}}catch(e){return{type:"throw",arg:e}}}t.wrap=f;var d="suspendedStart",y="executing",m="completed",v={};function g(){}function b(){}function w(){}var _={};s(_,c,(function(){return this}));var k=Object.getPrototypeOf,P=k&&k(k(j([])));P&&P!==n&&r.call(P,c)&&(_=P);var S=w.prototype=g.prototype=Object.create(_);function T(e){["next","throw","return"].forEach((function(t){s(e,t,(function(e){return this._invoke(t,e)}))}))}function C(e,t){function n(i,a,c,u){var l=p(e[i],e,a);if("throw"!==l.type){var s=l.arg,f=s.value;return f&&"object"==o(f)&&r.call(f,"__await")?t.resolve(f.__await).then((function(e){n("next",e,c,u)}),(function(e){n("throw",e,c,u)})):t.resolve(f).then((function(e){s.value=e,c(s)}),(function(e){return n("throw",e,c,u)}))}u(l.arg)}var a;i(this,"_invoke",{value:function(e,r){function o(){return new t((function(t,o){n(e,r,t,o)}))}return a=a?a.then(o,o):o()}})}function O(t,n,r){var o=d;return function(i,a){if(o===y)throw new Error("Generator is already running");if(o===m){if("throw"===i)throw a;return{value:e,done:!0}}for(r.method=i,r.arg=a;;){var c=r.delegate;if(c){var u=A(c,r);if(u){if(u===v)continue;return u}}if("next"===r.method)r.sent=r._sent=r.arg;else if("throw"===r.method){if(o===d)throw o=m,r.arg;r.dispatchException(r.arg)}else"return"===r.method&&r.abrupt("return",r.arg);o=y;var l=p(t,n,r);if("normal"===l.type){if(o=r.done?m:"suspendedYield",l.arg===v)continue;return{value:l.arg,done:r.done}}"throw"===l.type&&(o=m,r.method="throw",r.arg=l.arg)}}}function A(t,n){var r=n.method,o=t.iterator[r];if(o===e)return n.delegate=null,"throw"===r&&t.iterator.return&&(n.method="return",n.arg=e,A(t,n),"throw"===n.method)||"return"!==r&&(n.method="throw",n.arg=new TypeError("The iterator does not provide a '"+r+"' method")),v;var i=p(o,t.iterator,n.arg);if("throw"===i.type)return n.method="throw",n.arg=i.arg,n.delegate=null,v;var a=i.arg;return a?a.done?(n[t.resultName]=a.value,n.next=t.nextLoc,"return"!==n.method&&(n.method="next",n.arg=e),n.delegate=null,v):a:(n.method="throw",n.arg=new TypeError("iterator result is not an object"),n.delegate=null,v)}function x(e){var t={tryLoc:e[0]};1 in e&&(t.catchLoc=e[1]),2 in e&&(t.finallyLoc=e[2],t.afterLoc=e[3]),this.tryEntries.push(t)}function E(e){var t=e.completion||{};t.type="normal",delete t.arg,e.completion=t}function L(e){this.tryEntries=[{tryLoc:"root"}],e.forEach(x,this),this.reset(!0)}function j(t){if(t||""===t){var n=t[c];if(n)return n.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var i=-1,a=function n(){for(;++i<t.length;)if(r.call(t,i))return n.value=t[i],n.done=!1,n;return n.value=e,n.done=!0,n};return a.next=a}}throw new TypeError(o(t)+" is not iterable")}return b.prototype=w,i(S,"constructor",{value:w,configurable:!0}),i(w,"constructor",{value:b,configurable:!0}),b.displayName=s(w,l,"GeneratorFunction"),t.isGeneratorFunction=function(e){var t="function"==typeof e&&e.constructor;return!!t&&(t===b||"GeneratorFunction"===(t.displayName||t.name))},t.mark=function(e){return Object.setPrototypeOf?Object.setPrototypeOf(e,w):(e.__proto__=w,s(e,l,"GeneratorFunction")),e.prototype=Object.create(S),e},t.awrap=function(e){return{__await:e}},T(C.prototype),s(C.prototype,u,(function(){return this})),t.AsyncIterator=C,t.async=function(e,n,r,o,i){void 0===i&&(i=Promise);var a=new C(f(e,n,r,o),i);return t.isGeneratorFunction(n)?a:a.next().then((function(e){return e.done?e.value:a.next()}))},T(S),s(S,l,"Generator"),s(S,c,(function(){return this})),s(S,"toString",(function(){return"[object Generator]"})),t.keys=function(e){var t=Object(e),n=[];for(var r in t)n.push(r);return n.reverse(),function e(){for(;n.length;){var r=n.pop();if(r in t)return e.value=r,e.done=!1,e}return e.done=!0,e}},t.values=j,L.prototype={constructor:L,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=e,this.done=!1,this.delegate=null,this.method="next",this.arg=e,this.tryEntries.forEach(E),!t)for(var n in this)"t"===n.charAt(0)&&r.call(this,n)&&!isNaN(+n.slice(1))&&(this[n]=e)},stop:function(){this.done=!0;var e=this.tryEntries[0].completion;if("throw"===e.type)throw e.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var n=this;function o(r,o){return c.type="throw",c.arg=t,n.next=r,o&&(n.method="next",n.arg=e),!!o}for(var i=this.tryEntries.length-1;i>=0;--i){var a=this.tryEntries[i],c=a.completion;if("root"===a.tryLoc)return o("end");if(a.tryLoc<=this.prev){var u=r.call(a,"catchLoc"),l=r.call(a,"finallyLoc");if(u&&l){if(this.prev<a.catchLoc)return o(a.catchLoc,!0);if(this.prev<a.finallyLoc)return o(a.finallyLoc)}else if(u){if(this.prev<a.catchLoc)return o(a.catchLoc,!0)}else{if(!l)throw new Error("try statement without catch or finally");if(this.prev<a.finallyLoc)return o(a.finallyLoc)}}}},abrupt:function(e,t){for(var n=this.tryEntries.length-1;n>=0;--n){var o=this.tryEntries[n];if(o.tryLoc<=this.prev&&r.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===e||"continue"===e)&&i.tryLoc<=t&&t<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=e,a.arg=t,i?(this.method="next",this.next=i.finallyLoc,v):this.complete(a)},complete:function(e,t){if("throw"===e.type)throw e.arg;return"break"===e.type||"continue"===e.type?this.next=e.arg:"return"===e.type?(this.rval=this.arg=e.arg,this.method="return",this.next="end"):"normal"===e.type&&t&&(this.next=t),v},finish:function(e){for(var t=this.tryEntries.length-1;t>=0;--t){var n=this.tryEntries[t];if(n.finallyLoc===e)return this.complete(n.completion,n.afterLoc),E(n),v}},catch:function(e){for(var t=this.tryEntries.length-1;t>=0;--t){var n=this.tryEntries[t];if(n.tryLoc===e){var r=n.completion;if("throw"===r.type){var o=r.arg;E(n)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,n,r){return this.delegate={iterator:j(t),resultName:n,nextLoc:r},"next"===this.method&&(this.arg=e),v}},t}function p(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){var n=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=n){var r,o,i,a,c=[],u=!0,l=!1;try{if(i=(n=n.call(e)).next,0===t){if(Object(n)!==n)return;u=!1}else for(;!(u=(r=i.call(n)).done)&&(c.push(r.value),c.length!==t);u=!0);}catch(e){l=!0,o=e}finally{try{if(!u&&null!=n.return&&(a=n.return(),Object(a)!==a))return}finally{if(l)throw o}}return c}}(e,t)||function(e,t){if(e){if("string"==typeof e)return d(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);return"Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n?Array.from(e):"Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?d(e,t):void 0}}(e,t)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function d(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,r=new Array(t);n<t;n++)r[n]=e[n];return r}function y(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function m(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,v(r.key),r)}}function v(e){var t=function(e,t){if("object"!=o(e)||!e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var r=n.call(e,t);if("object"!=o(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==o(t)?t:String(t)}function g(e,t,n){return t=b(t),function(e,t){if(t&&("object"===o(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,n||[],b(e).constructor):t.apply(e,n))}function b(e){return(b=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function w(e,t){return(w=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var _=function(e){function n(){var e;return y(this,n),(e=g(this,n,arguments)).errShow=!1,e.event={},e.templateModel=[],e.pageCode="",e.TEMPLATE_BG=u.TEMPLATE_BG,e.SHARE_BLACK=u.SHARE_BLACK,e.MINILOGO=u.MINILOGO,e}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&w(e,t)}(n,e),function(e,t,n){t&&m(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1})}(n,[{key:"isApp",get:function(){return!(!t.getSystemInfoSync().mPaaS&&!t.getSystemInfoSync().platformType)}},{key:"getTemplate",value:function(){return(0,i.__awaiter)(this,void 0,void 0,h().mark((function e(){var t,n,r;return h().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,c.queryListContentTemplate)({pageCode:this.pageCode});case 2:t=e.sent,n=p(t,2),(r=n[1])&&(r.forEach((function(e){"template_style_fix_banner"===e.styleCode?e.resources.forEach((function(e){e.thumbnail||(e.thumbnail=u.TEMPLATE_BG)})):"template_style_roll_round_banner"===e.styleCode&&e.resources.forEach((function(e){e.playerImg=e.thumbnail,e.playerName=e.title,e.playerImg||(e.playerImg=u.TEMPLATE_BG)}))})),this.templateModel=r);case 6:case"end":return e.stop()}}),e,this)})))}},{key:"checkShow",value:function(e){return 0!==e.length&&"fill"!==e[0].position}},{key:"newATPDetail",value:function(){return(0,i.__awaiter)(this,void 0,void 0,h().mark((function e(){var t,n,r,o,i;return h().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=this.pageCode.slice(4),e.next=3,(0,c.newATPDetail)({atpId:t});case 3:n=e.sent,r=p(n,2),o=r[0],i=r[1],o?this.errShow=!0:this.event=i;case 8:case"end":return e.stop()}}),e,this)})))}},{key:"onLoad",value:function(e){return(0,i.__awaiter)(this,void 0,void 0,h().mark((function n(){var r,o,i,a,c=this;return h().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return this.pageCode=e.pageCode,e.q&&(r=decodeURIComponent(e.q),this.pageCode=(0,f.getQueryString)("pageCode",r)),n.next=4,this.newATPDetail();case 4:return this.$nextTick((function(){c.$refs.uReadMore&&c.$refs.uReadMore.init()})),n.next=7,this.getTemplate();case 7:o=t.getSystemInfoSync().mPaaS||t.getSystemInfoSync().platformType,i=t.getSystemInfoSync(),a=i.platform,o&&"ios"===a?(0,s.js_setNavigation)({title:this.event.name,backButtonColor:"#333333"}):t.setNavigationBarTitle({title:this.event.name});case 10:case"end":return n.stop()}}),n,this)})))}},{key:"onReachBottom",value:function(){var e=this.$refs.RecommondNews,t=e.queryParams,n=e.categoryTotal;100*t.page<n&&(this.$refs.RecommondNews.queryParams.page+=1,this.$refs.RecommondNews.queryCategoryContent())}},{key:"close",value:function(){var e=getCurrentPages();console.log(e),1===e.length?this.$skip("/pages/Home/Home","native_app"):t.navigateBack({delta:1})}},{key:"appShare",value:function(){(0,s.js_openShareCardPanelNew)({imgUrl:this.event.picture[0],title:this.event.name,miniProgramPath:"/packageATP/NewATP/ATPIndex?pageCode=atp_".concat(this.event.id,"&channel=ChatWindow"),shareType:"miniProgram",qrCodeUrl:"".concat(l.globalConfig.shareProdUrl,"?path=").concat(encodeURIComponent("/packageATP/NewATP/ATPIndex?pageCode=atp_".concat(this.event.id)))})}},{key:"onShareAppMessage",value:function(){return{title:this.event.name,path:"/packageATP/NewATP/ATPIndex?pageCode=atp_".concat(this.event.id,"&channel=ChatWindow"),desc:" ",imageUrl:this.event.picture[0]}}}]),n}(a.Vue);_=(0,i.__decorate)([(0,a.Component)({components:{CouponHorizontal:function(){r.e("packageATP/templates/CouponHorizontal").then(function(){return resolve(r("e759"))}.bind(null,r)).catch(r.oe)},CouponVertical:function(){r.e("packageATP/templates/CouponVertical").then(function(){return resolve(r("2cbe"))}.bind(null,r)).catch(r.oe)},OneRowHorizontal:function(){r.e("packageATP/templates/OneRowHorizontal").then(function(){return resolve(r("d647"))}.bind(null,r)).catch(r.oe)},ShowVertical:function(){r.e("packageATP/templates/ShowVertical").then(function(){return resolve(r("24ba"))}.bind(null,r)).catch(r.oe)},ShowHorizontal:function(){r.e("packageATP/templates/ShowHorizontal").then(function(){return resolve(r("cb56"))}.bind(null,r)).catch(r.oe)},CircleRole:function(){r.e("packageATP/templates/CircleRole").then(function(){return resolve(r("03b0"))}.bind(null,r)).catch(r.oe)},Banner:function(){r.e("packageATP/templates/Banner").then(function(){return resolve(r("fdba"))}.bind(null,r)).catch(r.oe)},RecommondNews:function(){Promise.all([r.e("common/vendor"),r.e("packageATP/templates/RecommondNews")]).then(function(){return resolve(r("dff5"))}.bind(null,r)).catch(r.oe)},RowBlock:function(){r.e("packageATP/buildBlock/RowBlock").then(function(){return resolve(r("9c86"))}.bind(null,r)).catch(r.oe)},RowBlockWithPrice:function(){r.e("packageATP/buildBlock/RowBlockWithPrice").then(function(){return resolve(r("73b2"))}.bind(null,r)).catch(r.oe)},OneTwoRowBlock:function(){r.e("packageATP/buildBlock/OneTwoRowBlock").then(function(){return resolve(r("847d"))}.bind(null,r)).catch(r.oe)},OneThreeColumnBlock:function(){r.e("packageATP/buildBlock/OneThreeColumnBlock").then(function(){return resolve(r("acba"))}.bind(null,r)).catch(r.oe)},OneRowBlock:function(){r.e("packageATP/buildBlock/OneRowBlock").then(function(){return resolve(r("e3ab"))}.bind(null,r)).catch(r.oe)},PhotoSwiper:function(){r.e("components/PhotoSwiper/PhotoSwiper").then(function(){return resolve(r("54eb"))}.bind(null,r)).catch(r.oe)},Video:function(){r.e("packageATP/templates/Video").then(function(){return resolve(r("bac6"))}.bind(null,r)).catch(r.oe)}}})],_),n.default=_}).call(this,r("543d").default)}},[["6e78","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'packageATP/NewATP/ATPIndex.js'});require("packageATP/NewATP/ATPIndex.js");$gwx6_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_2 || [];
function gz$gwx6_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'more']])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-57624250'])
Z([3,'#999'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'moreClick']]]]]]]]])
Z([[7],[3,'moreName']])
Z(z[4])
Z([3,'left'])
Z([3,'24'])
Z([3,'arrow-right'])
Z(z[9])
Z([3,'352805fa-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_2=true;
var x=['./packageATP/buildBlock/OneRowBlock.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_2_1()
var oPB=_v()
_(r,oPB)
if(_oz(z,0,e,s,gg)){oPB.wxVkey=1
var lQB=_mz(z,'u-icon',['bind:__l',1,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'label',5,'labelColor',6,'labelPos',7,'labelSize',8,'name',9,'size',10,'vueId',11],[],e,s,gg)
_(oPB,lQB)
}
oPB.wxXCkey=1
oPB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/buildBlock/OneRowBlock.wxml'] = [$gwx6_XC_2, './packageATP/buildBlock/OneRowBlock.wxml'];else __wxAppCode__['packageATP/buildBlock/OneRowBlock.wxml'] = $gwx6_XC_2( './packageATP/buildBlock/OneRowBlock.wxml' );
	;__wxRoute = "packageATP/buildBlock/OneRowBlock";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/buildBlock/OneRowBlock.js";define("packageATP/buildBlock/OneRowBlock.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/buildBlock/OneRowBlock"],{"05c8d":function(e,t,o){var n=o("58bf");o.n(n).a},"157c":function(t,o,n){function r(t){return(r="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var i=n("9ab4"),u=function(e){return e&&e.__esModule?e:{default:e}}(n("66fd")),c=n("60a3"),a=n("0b42"),l=n("a5be");function f(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function p(e,t){for(var o=0;o<t.length;o++){var n=t[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,d(n.key),n)}}function d(e){var t=function(e,t){if("object"!=r(e)||!e)return e;var o=e[Symbol.toPrimitive];if(void 0!==o){var n=o.call(e,t);if("object"!=r(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==r(t)?t:String(t)}function b(e,t,o){return t=s(t),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,o||[],s(e).constructor):t.apply(e,o))}function s(e){return(s=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function y(e,t){return(y=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var m=function(e){function t(){var e;return f(this,t),(e=b(this,t,arguments)).TEMPLATE_BG=a.TEMPLATE_BG,e}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&y(e,t)}(t,e),function(e,t,o){t&&p(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1})}(t,[{key:"itemClick",value:function(e){this.$skip(e.jumpContent,e.jumpType,{authorize:e.authorize})}},{key:"moreClick",value:function(){this.$skip(this.jumpContent,this.jumpType,{authorize:this.authorize})}}]),t}(u.default);(0,i.__decorate)([(0,c.Prop)({required:!0,default:[]})],m.prototype,"list",void 0),(0,i.__decorate)([(0,c.Prop)({required:!0})],m.prototype,"title",void 0),(0,i.__decorate)([(0,c.Prop)({default:0})],m.prototype,"authorize",void 0),(0,i.__decorate)([(0,c.Prop)({default:0})],m.prototype,"more",void 0),(0,i.__decorate)([(0,c.Prop)({default:"更多"})],m.prototype,"moreName",void 0),(0,i.__decorate)([(0,c.Prop)()],m.prototype,"jumpContent",void 0),(0,i.__decorate)([(0,c.Prop)()],m.prototype,"jumpType",void 0),(0,i.__decorate)([(0,l.TrackEvent)("Home_Recommend_Highlight_C")],m.prototype,"itemClick",null),(0,i.__decorate)([(0,l.TrackEvent)("Home_Recommend_HighlightMore_C")],m.prototype,"moreClick",null),m=(0,i.__decorate)([c.Component],m),o.default=m},"358f":function(e,t,o){o.r(t);var n=o("157c"),r=o.n(n);for(var i in n)["default"].indexOf(i)<0&&function(e){o.d(t,e,(function(){return n[e]}))}(i);t.default=r.a},"48c2":function(e,t,o){o.d(t,"b",(function(){return r})),o.d(t,"c",(function(){return i})),o.d(t,"a",(function(){return n}));var n={uIcon:function(){return o.e("node-modules/uview-ui/components/u-icon/u-icon").then(o.bind(null,"f86b"))}},r=function(){this.$createElement,this._self._c},i=[]},"58bf":function(e,t,o){},e3ab:function(e,t,o){o.r(t);var n=o("48c2"),r=o("358f");for(var i in r)["default"].indexOf(i)<0&&function(e){o.d(t,e,(function(){return r[e]}))}(i);o("05c8d");var u=o("f0c5"),c=Object(u.a)(r.default,n.b,n.c,!1,null,"57624250",null,!1,n.a,void 0);t.default=c.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageATP/buildBlock/OneRowBlock-create-component",{"packageATP/buildBlock/OneRowBlock-create-component":function(e,t,o){o("543d").createComponent(o("e3ab"))}},[["packageATP/buildBlock/OneRowBlock-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageATP/buildBlock/OneRowBlock.js'});require("packageATP/buildBlock/OneRowBlock.js");$gwx6_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_3 || [];
function gz$gwx6_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'row-block data-v-71ddda43'])
Z([[7],[3,'more']])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-71ddda43'])
Z([3,'#999'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'moreClick']]]]]]]]])
Z([[7],[3,'moreName']])
Z(z[5])
Z([3,'left'])
Z([3,'24'])
Z([3,'arrow-right'])
Z(z[10])
Z([3,'c03b5d86-1'])
Z([3,'row-block-scroll data-v-71ddda43'])
Z([[7],[3,'topOne']])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g0']],[1,0]])
Z([3,'inx'])
Z([3,'item'])
Z([[7],[3,'bottomList']])
Z(z[17])
Z(z[3])
Z([3,'mini-item data-v-71ddda43'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'itemClick']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'bottomList']],[1,'']],[[7],[3,'inx']]]]]]]]]]]]]]]])
Z([[6],[[7],[3,'item']],[3,'copywriting']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_3=true;
var x=['./packageATP/buildBlock/OneThreeColumnBlock.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var tSB=_n('view')
_rz(z,tSB,'class',0,e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,1,e,s,gg)){eTB.wxVkey=1
var bUB=_mz(z,'u-icon',['bind:__l',2,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'label',5,'labelColor',6,'labelPos',7,'labelSize',8,'name',9,'size',10,'vueId',11],[],e,s,gg)
_(eTB,bUB)
}
var oVB=_n('view')
_rz(z,oVB,'class',14,e,s,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,15,e,s,gg)){xWB.wxVkey=1
}
var oXB=_v()
_(oVB,oXB)
if(_oz(z,16,e,s,gg)){oXB.wxVkey=1
var fYB=_v()
_(oXB,fYB)
var cZB=function(o2B,h1B,c3B,gg){
var l5B=_mz(z,'view',['bindtap',21,'class',1,'data-event-opts',2],[],o2B,h1B,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,24,o2B,h1B,gg)){a6B.wxVkey=1
}
a6B.wxXCkey=1
_(c3B,l5B)
return c3B
}
fYB.wxXCkey=2
_2z(z,19,cZB,e,s,gg,fYB,'item','inx','inx')
}
xWB.wxXCkey=1
oXB.wxXCkey=1
_(tSB,oVB)
eTB.wxXCkey=1
eTB.wxXCkey=3
_(r,tSB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/buildBlock/OneThreeColumnBlock.wxml'] = [$gwx6_XC_3, './packageATP/buildBlock/OneThreeColumnBlock.wxml'];else __wxAppCode__['packageATP/buildBlock/OneThreeColumnBlock.wxml'] = $gwx6_XC_3( './packageATP/buildBlock/OneThreeColumnBlock.wxml' );
	;__wxRoute = "packageATP/buildBlock/OneThreeColumnBlock";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/buildBlock/OneThreeColumnBlock.js";define("packageATP/buildBlock/OneThreeColumnBlock.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/buildBlock/OneThreeColumnBlock"],{3010:function(t,e,o){},"375b":function(e,o,n){function r(e){return(r="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var i=n("9ab4"),u=function(t){return t&&t.__esModule?t:{default:t}}(n("66fd")),c=n("60a3"),l=n("0b42"),a=n("a5be");function p(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function f(t,e){for(var o=0;o<e.length;o++){var n=e[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,s(n.key),n)}}function s(t){var e=function(t,e){if("object"!=r(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e);if("object"!=r(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==r(e)?e:String(e)}function d(t,e,o){return e=b(e),function(t,e){if(e&&("object"===r(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,o||[],b(t).constructor):e.apply(t,o))}function b(t){return(b=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function y(t,e){return(y=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var m=function(t){function e(){var t;return p(this,e),(t=d(this,e,arguments)).HOME_VIDEO_ICON=l.HOME_VIDEO_ICON,t.TEMPLATE_BG=l.TEMPLATE_BG,t.topOne={},t.bottomList=[],t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&y(t,e)}(e,t),function(t,e,o){e&&f(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(e,[{key:"created",value:function(){this.handleList(this.list)}},{key:"typeList",value:function(t){this.handleList(t)}},{key:"handleList",value:function(t){var e=t.filter((function(t){return"upper"===t.position})).sort((function(t,e){return t.sort-e.sort})),o=t.filter((function(t){return"lower"===t.position})).sort((function(t,e){return t.sort-e.sort}));this.topOne=e[0]?e[0]:{position:"fill",jumpType:"no_link"},this.bottomList=o.slice(0,3).concat([{position:"fill",jumpType:"no_link"},{position:"fill",jumpType:"no_link"},{position:"fill",jumpType:"no_link"}]).slice(0,3)}},{key:"itemClick",value:function(t){this.$skip(t.jumpContent,t.jumpType,{authorize:t.authorize})}},{key:"topClick",value:function(){this.$skip(this.topOne.jumpContent,this.topOne.jumpType,{authorize:this.topOne.authorize})}},{key:"moreClick",value:function(){this.$skip(this.jumpContent,this.jumpType,{authorize:this.authorize})}}]),e}(u.default);(0,i.__decorate)([(0,c.Prop)({required:!0,default:[]})],m.prototype,"list",void 0),(0,i.__decorate)([(0,c.Prop)({required:!0})],m.prototype,"title",void 0),(0,i.__decorate)([(0,c.Prop)({default:0})],m.prototype,"more",void 0),(0,i.__decorate)([(0,c.Prop)({default:"更多"})],m.prototype,"moreName",void 0),(0,i.__decorate)([(0,c.Prop)()],m.prototype,"jumpContent",void 0),(0,i.__decorate)([(0,c.Prop)()],m.prototype,"jumpType",void 0),(0,i.__decorate)([(0,c.Prop)({default:0})],m.prototype,"authorize",void 0),(0,i.__decorate)([(0,c.Watch)("list")],m.prototype,"typeList",null),(0,i.__decorate)([(0,a.TrackEvent)("Home_Recommend_Highlight_C")],m.prototype,"itemClick",null),(0,i.__decorate)([(0,a.TrackEvent)("Home_Recommend_Highlight_C")],m.prototype,"topClick",null),(0,i.__decorate)([(0,a.TrackEvent)("Home_Recommend_HighlightMore_C")],m.prototype,"moreClick",null),m=(0,i.__decorate)([c.Component],m),o.default=m},"8be3":function(t,e,o){var n=o("3010");o.n(n).a},acba:function(t,e,o){o.r(e);var n=o("e32d"),r=o("fb88");for(var i in r)["default"].indexOf(i)<0&&function(t){o.d(e,t,(function(){return r[t]}))}(i);o("8be3");var u=o("f0c5"),c=Object(u.a)(r.default,n.b,n.c,!1,null,"71ddda43",null,!1,n.a,void 0);e.default=c.exports},e32d:function(t,e,o){o.d(e,"b",(function(){return r})),o.d(e,"c",(function(){return i})),o.d(e,"a",(function(){return n}));var n={uIcon:function(){return o.e("node-modules/uview-ui/components/u-icon/u-icon").then(o.bind(null,"f86b"))}},r=function(){var t=this,e=(t.$createElement,t._self._c,t.bottomList.length);t.$mp.data=Object.assign({},{$root:{g0:e}})},i=[]},fb88:function(t,e,o){o.r(e);var n=o("375b"),r=o.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){o.d(e,t,(function(){return n[t]}))}(i);e.default=r.a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageATP/buildBlock/OneThreeColumnBlock-create-component",{"packageATP/buildBlock/OneThreeColumnBlock-create-component":function(t,e,o){o("543d").createComponent(o("acba"))}},[["packageATP/buildBlock/OneThreeColumnBlock-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageATP/buildBlock/OneThreeColumnBlock.js'});require("packageATP/buildBlock/OneThreeColumnBlock.js");$gwx6_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_4 || [];
function gz$gwx6_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'row-block data-v-3ffa6b8a'])
Z([[7],[3,'more']])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-3ffa6b8a'])
Z([3,'#999'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'moreClick']]]]]]]]])
Z([[7],[3,'moreName']])
Z(z[5])
Z([3,'left'])
Z([3,'24'])
Z([3,'arrow-right'])
Z(z[10])
Z([3,'76909407-1'])
Z([3,'row-block-scroll data-v-3ffa6b8a'])
Z([[7],[3,'leftOne']])
Z(z[3])
Z([3,'list-item-left data-v-3ffa6b8a'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'itemClick']],[[4],[[5],[1,'$0']]]],[[4],[[5],[1,'leftOne']]]]]]]]]]])
Z([[6],[[7],[3,'leftOne']],[3,'contentTag']])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g0']],[1,0]])
Z([3,'inx'])
Z([3,'item'])
Z([[7],[3,'rightList']])
Z(z[21])
Z(z[3])
Z([3,'mini-item data-v-3ffa6b8a'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'itemClick']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'rightList']],[1,'']],[[7],[3,'inx']]]]]]]]]]]]]]]])
Z([[6],[[7],[3,'item']],[3,'contentTag']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_4=true;
var x=['./packageATP/buildBlock/OneTwoRowBlock.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_4_1()
var e8B=_n('view')
_rz(z,e8B,'class',0,e,s,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,1,e,s,gg)){b9B.wxVkey=1
var o0B=_mz(z,'u-icon',['bind:__l',2,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'label',5,'labelColor',6,'labelPos',7,'labelSize',8,'name',9,'size',10,'vueId',11],[],e,s,gg)
_(b9B,o0B)
}
var xAC=_n('view')
_rz(z,xAC,'class',14,e,s,gg)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,15,e,s,gg)){oBC.wxVkey=1
var cDC=_mz(z,'view',['bindtap',16,'class',1,'data-event-opts',2],[],e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,19,e,s,gg)){hEC.wxVkey=1
}
hEC.wxXCkey=1
_(oBC,cDC)
}
var fCC=_v()
_(xAC,fCC)
if(_oz(z,20,e,s,gg)){fCC.wxVkey=1
var oFC=_v()
_(fCC,oFC)
var cGC=function(lIC,oHC,aJC,gg){
var eLC=_mz(z,'view',['bindtap',25,'class',1,'data-event-opts',2],[],lIC,oHC,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,28,lIC,oHC,gg)){bMC.wxVkey=1
}
bMC.wxXCkey=1
_(aJC,eLC)
return aJC
}
oFC.wxXCkey=2
_2z(z,23,cGC,e,s,gg,oFC,'item','inx','inx')
}
oBC.wxXCkey=1
fCC.wxXCkey=1
_(e8B,xAC)
b9B.wxXCkey=1
b9B.wxXCkey=3
_(r,e8B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/buildBlock/OneTwoRowBlock.wxml'] = [$gwx6_XC_4, './packageATP/buildBlock/OneTwoRowBlock.wxml'];else __wxAppCode__['packageATP/buildBlock/OneTwoRowBlock.wxml'] = $gwx6_XC_4( './packageATP/buildBlock/OneTwoRowBlock.wxml' );
	;__wxRoute = "packageATP/buildBlock/OneTwoRowBlock";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/buildBlock/OneTwoRowBlock.js";define("packageATP/buildBlock/OneTwoRowBlock.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/buildBlock/OneTwoRowBlock"],{"2d5f":function(t,e,o){var n=o("bbc5");o.n(n).a},8012:function(e,o,n){function r(e){return(r="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var i=n("9ab4"),u=function(t){return t&&t.__esModule?t:{default:t}}(n("66fd")),c=n("60a3"),a=n("0b42"),l=n("a5be");function f(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function p(t,e){for(var o=0;o<e.length;o++){var n=e[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,s(n.key),n)}}function s(t){var e=function(t,e){if("object"!=r(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e);if("object"!=r(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==r(e)?e:String(e)}function d(t,e,o){return e=b(e),function(t,e){if(e&&("object"===r(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,o||[],b(t).constructor):e.apply(t,o))}function b(t){return(b=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function y(t,e){return(y=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var m=function(t){function e(){var t;return f(this,e),(t=d(this,e,arguments)).TEMPLATE_BG=a.TEMPLATE_BG,t.leftOne={},t.rightList=[],t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&y(t,e)}(e,t),function(t,e,o){e&&p(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(e,[{key:"created",value:function(){this.handleList(this.list)}},{key:"typeList",value:function(t){this.handleList(t)}},{key:"handleList",value:function(t){var e=t.filter((function(t){return"left"===t.position})).sort((function(t,e){return t.sort-e.sort})),o=t.filter((function(t){return"right"===t.position})).sort((function(t,e){return t.sort-e.sort}));this.leftOne=e[0]?e[0]:{position:"fill",jumpType:"no_link"},this.rightList=o.slice(0,2).concat([{position:"fill",jumpType:"no_link"},{position:"fill",jumpType:"no_link"}]).slice(0,2)}},{key:"itemClick",value:function(t){this.$skip(t.jumpContent,t.jumpType,{authorize:t.authorize})}},{key:"moreClick",value:function(){this.$skip(this.jumpContent,this.jumpType,{authorize:this.authorize})}}]),e}(u.default);(0,i.__decorate)([(0,c.Prop)({required:!0,default:[]})],m.prototype,"list",void 0),(0,i.__decorate)([(0,c.Prop)({required:!0})],m.prototype,"title",void 0),(0,i.__decorate)([(0,c.Prop)({default:0})],m.prototype,"more",void 0),(0,i.__decorate)([(0,c.Prop)({default:"更多"})],m.prototype,"moreName",void 0),(0,i.__decorate)([(0,c.Prop)()],m.prototype,"jumpContent",void 0),(0,i.__decorate)([(0,c.Prop)()],m.prototype,"jumpType",void 0),(0,i.__decorate)([(0,c.Prop)({default:0})],m.prototype,"authorize",void 0),(0,i.__decorate)([(0,c.Watch)("list")],m.prototype,"typeList",null),(0,i.__decorate)([(0,l.TrackEvent)("Home_Recommend_Highlight_C")],m.prototype,"itemClick",null),(0,i.__decorate)([(0,l.TrackEvent)("Home_Recommend_HighlightMore_C")],m.prototype,"moreClick",null),m=(0,i.__decorate)([c.Component],m),o.default=m},"847d":function(t,e,o){o.r(e);var n=o("a7c9"),r=o("d5d2");for(var i in r)["default"].indexOf(i)<0&&function(t){o.d(e,t,(function(){return r[t]}))}(i);o("2d5f");var u=o("f0c5"),c=Object(u.a)(r.default,n.b,n.c,!1,null,"3ffa6b8a",null,!1,n.a,void 0);e.default=c.exports},a7c9:function(t,e,o){o.d(e,"b",(function(){return r})),o.d(e,"c",(function(){return i})),o.d(e,"a",(function(){return n}));var n={uIcon:function(){return o.e("node-modules/uview-ui/components/u-icon/u-icon").then(o.bind(null,"f86b"))}},r=function(){var t=this,e=(t.$createElement,t._self._c,t.rightList.length);t.$mp.data=Object.assign({},{$root:{g0:e}})},i=[]},bbc5:function(t,e,o){},d5d2:function(t,e,o){o.r(e);var n=o("8012"),r=o.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){o.d(e,t,(function(){return n[t]}))}(i);e.default=r.a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageATP/buildBlock/OneTwoRowBlock-create-component",{"packageATP/buildBlock/OneTwoRowBlock-create-component":function(t,e,o){o("543d").createComponent(o("847d"))}},[["packageATP/buildBlock/OneTwoRowBlock-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageATP/buildBlock/OneTwoRowBlock.js'});require("packageATP/buildBlock/OneTwoRowBlock.js");$gwx6_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_5 || [];
function gz$gwx6_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'row-block data-v-5f8276a1'])
Z([[7],[3,'more']])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-5f8276a1'])
Z([3,'#999'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'moreClick']]]]]]]]])
Z([[7],[3,'moreName']])
Z(z[5])
Z([3,'left'])
Z([3,'24'])
Z([3,'arrow-right'])
Z(z[10])
Z([3,'400281ed-1'])
Z([3,'inx'])
Z([3,'item'])
Z([[7],[3,'list']])
Z(z[14])
Z(z[3])
Z([3,'list-item data-v-5f8276a1'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'itemClick']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'list']],[1,'']],[[7],[3,'inx']]]]]]]]]]]]]]]])
Z([[6],[[7],[3,'item']],[3,'contentTag']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_5=true;
var x=['./packageATP/buildBlock/RowBlock.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_5_1()
var xOC=_n('view')
_rz(z,xOC,'class',0,e,s,gg)
var oPC=_v()
_(xOC,oPC)
if(_oz(z,1,e,s,gg)){oPC.wxVkey=1
var fQC=_mz(z,'u-icon',['bind:__l',2,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'label',5,'labelColor',6,'labelPos',7,'labelSize',8,'name',9,'size',10,'vueId',11],[],e,s,gg)
_(oPC,fQC)
}
var cRC=_v()
_(xOC,cRC)
var hSC=function(cUC,oTC,oVC,gg){
var aXC=_mz(z,'view',['bindtap',18,'class',1,'data-event-opts',2],[],cUC,oTC,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,21,cUC,oTC,gg)){tYC.wxVkey=1
}
tYC.wxXCkey=1
_(oVC,aXC)
return oVC
}
cRC.wxXCkey=2
_2z(z,16,hSC,e,s,gg,cRC,'item','inx','inx')
oPC.wxXCkey=1
oPC.wxXCkey=3
_(r,xOC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/buildBlock/RowBlock.wxml'] = [$gwx6_XC_5, './packageATP/buildBlock/RowBlock.wxml'];else __wxAppCode__['packageATP/buildBlock/RowBlock.wxml'] = $gwx6_XC_5( './packageATP/buildBlock/RowBlock.wxml' );
	;__wxRoute = "packageATP/buildBlock/RowBlock";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/buildBlock/RowBlock.js";define("packageATP/buildBlock/RowBlock.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/buildBlock/RowBlock"],{"0a2b":function(e,t,o){o.d(t,"b",(function(){return n})),o.d(t,"c",(function(){return c})),o.d(t,"a",(function(){return r}));var r={uIcon:function(){return o.e("node-modules/uview-ui/components/u-icon/u-icon").then(o.bind(null,"f86b"))}},n=function(){this.$createElement,this._self._c},c=[]},"0ec99":function(e,t,o){o.r(t);var r=o("e2c2"),n=o.n(r);for(var c in r)["default"].indexOf(c)<0&&function(e){o.d(t,e,(function(){return r[e]}))}(c);t.default=n.a},"4c92":function(e,t,o){},"9c86":function(e,t,o){o.r(t);var r=o("0a2b"),n=o("0ec99");for(var c in n)["default"].indexOf(c)<0&&function(e){o.d(t,e,(function(){return n[e]}))}(c);o("c88e");var i=o("f0c5"),u=Object(i.a)(n.default,r.b,r.c,!1,null,"5f8276a1",null,!1,r.a,void 0);t.default=u.exports},c88e:function(e,t,o){var r=o("4c92");o.n(r).a},e2c2:function(t,o,r){function n(t){return(n="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var c=r("9ab4"),i=function(e){return e&&e.__esModule?e:{default:e}}(r("66fd")),u=r("60a3"),a=r("0b42"),l=r("a5be");function f(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function p(e,t){for(var o=0;o<t.length;o++){var r=t[o];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,d(r.key),r)}}function d(e){var t=function(e,t){if("object"!=n(e)||!e)return e;var o=e[Symbol.toPrimitive];if(void 0!==o){var r=o.call(e,t);if("object"!=n(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==n(t)?t:String(t)}function b(e,t,o){return t=s(t),function(e,t){if(t&&("object"===n(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,o||[],s(e).constructor):t.apply(e,o))}function s(e){return(s=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function y(e,t){return(y=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var m=function(e){function t(){var e;return f(this,t),(e=b(this,t,arguments)).TEMPLATE_BG=a.TEMPLATE_BG,e}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&y(e,t)}(t,e),function(e,t,o){t&&p(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1})}(t,[{key:"itemClick",value:function(e){this.$skip(e.jumpContent,e.jumpType,{authorize:e.authorize})}},{key:"moreClick",value:function(){this.$skip(this.jumpContent,this.jumpType,{authorize:this.authorize})}}]),t}(i.default);(0,c.__decorate)([(0,u.Prop)({required:!0,default:[]})],m.prototype,"list",void 0),(0,c.__decorate)([(0,u.Prop)({required:!0})],m.prototype,"title",void 0),(0,c.__decorate)([(0,u.Prop)({default:0})],m.prototype,"more",void 0),(0,c.__decorate)([(0,u.Prop)({default:"更多"})],m.prototype,"moreName",void 0),(0,c.__decorate)([(0,u.Prop)()],m.prototype,"jumpContent",void 0),(0,c.__decorate)([(0,u.Prop)()],m.prototype,"jumpType",void 0),(0,c.__decorate)([(0,u.Prop)({default:0})],m.prototype,"authorize",void 0),(0,c.__decorate)([(0,l.TrackEvent)("Home_Recommend_Highlight_C")],m.prototype,"itemClick",null),(0,c.__decorate)([(0,l.TrackEvent)("Home_Recommend_HighlightMore_C")],m.prototype,"moreClick",null),m=(0,c.__decorate)([u.Component],m),o.default=m}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageATP/buildBlock/RowBlock-create-component",{"packageATP/buildBlock/RowBlock-create-component":function(e,t,o){o("543d").createComponent(o("9c86"))}},[["packageATP/buildBlock/RowBlock-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageATP/buildBlock/RowBlock.js'});require("packageATP/buildBlock/RowBlock.js");$gwx6_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_6 || [];
function gz$gwx6_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'row-block data-v-028cf940'])
Z([[7],[3,'more']])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-028cf940'])
Z([3,'#999'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'moreClick']]]]]]]]])
Z([[7],[3,'moreName']])
Z(z[5])
Z([3,'left'])
Z([3,'24'])
Z([3,'arrow-right'])
Z(z[10])
Z([3,'176fa4a8-1'])
Z([3,'inx'])
Z([3,'item'])
Z([[7],[3,'list']])
Z(z[14])
Z(z[3])
Z([3,'list-item data-v-028cf940'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'itemClick']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'list']],[1,'']],[[7],[3,'inx']]]]]]]]]]]]]]]])
Z([[6],[[7],[3,'item']],[3,'contentTag']])
Z([[6],[[7],[3,'item']],[3,'subtitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_6=true;
var x=['./packageATP/buildBlock/RowBlockWithPrice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_6_1()
var b1C=_n('view')
_rz(z,b1C,'class',0,e,s,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,1,e,s,gg)){o2C.wxVkey=1
var x3C=_mz(z,'u-icon',['bind:__l',2,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'label',5,'labelColor',6,'labelPos',7,'labelSize',8,'name',9,'size',10,'vueId',11],[],e,s,gg)
_(o2C,x3C)
}
var o4C=_v()
_(b1C,o4C)
var f5C=function(h7C,c6C,o8C,gg){
var o0C=_mz(z,'view',['bindtap',18,'class',1,'data-event-opts',2],[],h7C,c6C,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,21,h7C,c6C,gg)){lAD.wxVkey=1
}
var aBD=_v()
_(o0C,aBD)
if(_oz(z,22,h7C,c6C,gg)){aBD.wxVkey=1
}
lAD.wxXCkey=1
aBD.wxXCkey=1
_(o8C,o0C)
return o8C
}
o4C.wxXCkey=2
_2z(z,16,f5C,e,s,gg,o4C,'item','inx','inx')
o2C.wxXCkey=1
o2C.wxXCkey=3
_(r,b1C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/buildBlock/RowBlockWithPrice.wxml'] = [$gwx6_XC_6, './packageATP/buildBlock/RowBlockWithPrice.wxml'];else __wxAppCode__['packageATP/buildBlock/RowBlockWithPrice.wxml'] = $gwx6_XC_6( './packageATP/buildBlock/RowBlockWithPrice.wxml' );
	;__wxRoute = "packageATP/buildBlock/RowBlockWithPrice";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/buildBlock/RowBlockWithPrice.js";define("packageATP/buildBlock/RowBlockWithPrice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/buildBlock/RowBlockWithPrice"],{"2ed2":function(e,t,o){},4136:function(e,t,o){o.r(t);var r=o("6809"),n=o.n(r);for(var i in r)["default"].indexOf(i)<0&&function(e){o.d(t,e,(function(){return r[e]}))}(i);t.default=n.a},6809:function(t,o,r){function n(t){return(n="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var i=r("9ab4"),u=function(e){return e&&e.__esModule?e:{default:e}}(r("66fd")),c=r("60a3"),a=r("0b42"),l=r("a5be");function f(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function p(e,t){for(var o=0;o<t.length;o++){var r=t[o];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,d(r.key),r)}}function d(e){var t=function(e,t){if("object"!=n(e)||!e)return e;var o=e[Symbol.toPrimitive];if(void 0!==o){var r=o.call(e,t);if("object"!=n(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==n(t)?t:String(t)}function b(e,t,o){return t=s(t),function(e,t){if(t&&("object"===n(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,o||[],s(e).constructor):t.apply(e,o))}function s(e){return(s=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function y(e,t){return(y=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var m=function(e){function t(){var e;return f(this,t),(e=b(this,t,arguments)).TEMPLATE_BG=a.TEMPLATE_BG,e}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&y(e,t)}(t,e),function(e,t,o){t&&p(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1})}(t,[{key:"itemClick",value:function(e){this.$skip(e.jumpContent,e.jumpType,{authorize:e.authorize})}},{key:"moreClick",value:function(){this.$skip(this.jumpContent,this.jumpType,{authorize:this.authorize})}}]),t}(u.default);(0,i.__decorate)([(0,c.Prop)({required:!0,default:[]})],m.prototype,"list",void 0),(0,i.__decorate)([(0,c.Prop)({required:!0})],m.prototype,"title",void 0),(0,i.__decorate)([(0,c.Prop)({default:0})],m.prototype,"more",void 0),(0,i.__decorate)([(0,c.Prop)({default:"更多"})],m.prototype,"moreName",void 0),(0,i.__decorate)([(0,c.Prop)()],m.prototype,"jumpContent",void 0),(0,i.__decorate)([(0,c.Prop)()],m.prototype,"jumpType",void 0),(0,i.__decorate)([(0,c.Prop)({default:0})],m.prototype,"authorize",void 0),(0,i.__decorate)([(0,l.TrackEvent)("Home_Recommend_Highlight_C")],m.prototype,"itemClick",null),(0,i.__decorate)([(0,l.TrackEvent)("Home_Recommend_HighlightMore_C")],m.prototype,"moreClick",null),m=(0,i.__decorate)([c.Component],m),o.default=m},"6ad6":function(e,t,o){var r=o("2ed2");o.n(r).a},"73b2":function(e,t,o){o.r(t);var r=o("a472"),n=o("4136");for(var i in n)["default"].indexOf(i)<0&&function(e){o.d(t,e,(function(){return n[e]}))}(i);o("6ad6");var u=o("f0c5"),c=Object(u.a)(n.default,r.b,r.c,!1,null,"028cf940",null,!1,r.a,void 0);t.default=c.exports},a472:function(e,t,o){o.d(t,"b",(function(){return n})),o.d(t,"c",(function(){return i})),o.d(t,"a",(function(){return r}));var r={uIcon:function(){return o.e("node-modules/uview-ui/components/u-icon/u-icon").then(o.bind(null,"f86b"))}},n=function(){this.$createElement,this._self._c},i=[]}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageATP/buildBlock/RowBlockWithPrice-create-component",{"packageATP/buildBlock/RowBlockWithPrice-create-component":function(e,t,o){o("543d").createComponent(o("73b2"))}},[["packageATP/buildBlock/RowBlockWithPrice-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageATP/buildBlock/RowBlockWithPrice.js'});require("packageATP/buildBlock/RowBlockWithPrice.js");$gwx6_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_7 || [];
function gz$gwx6_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'banner data-v-67bdba68'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-67bdba68'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^moreClick']],[[4],[[5],[[4],[[5],[1,'moreClick']]]]]]]]])
Z([[7],[3,'more']])
Z([[7],[3,'moreName']])
Z([[7],[3,'title']])
Z([3,'63d3c82a-1'])
Z([1,true])
Z(z[1])
Z(z[2])
Z([3,'16'])
Z(z[9])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'itemClick']]]]]]]]])
Z([3,'280'])
Z([3,'aspectFill'])
Z([[7],[3,'bannerList']])
Z([3,'thumbnail'])
Z([3,'63d3c82a-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_7=true;
var x=['./packageATP/templates/Banner.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_7_1()
var eDD=_n('view')
_rz(z,eDD,'class',0,e,s,gg)
var bED=_mz(z,'title',['bind:__l',1,'bind:moreClick',1,'class',2,'data-event-opts',3,'more',4,'moreName',5,'title',6,'vueId',7],[],e,s,gg)
_(eDD,bED)
var oFD=_mz(z,'u-swiper',['autoplay',9,'bind:__l',1,'bind:click',2,'borderRadius',3,'circular',4,'class',5,'data-event-opts',6,'height',7,'imgMode',8,'list',9,'name',10,'vueId',11],[],e,s,gg)
_(eDD,oFD)
_(r,eDD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/templates/Banner.wxml'] = [$gwx6_XC_7, './packageATP/templates/Banner.wxml'];else __wxAppCode__['packageATP/templates/Banner.wxml'] = $gwx6_XC_7( './packageATP/templates/Banner.wxml' );
	;__wxRoute = "packageATP/templates/Banner";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/templates/Banner.js";define("packageATP/templates/Banner.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/templates/Banner"],{"08e2":function(e,t,n){},"9f37":function(e,t,n){n.r(t);var o=n("fd55"),r=n.n(o);for(var i in o)["default"].indexOf(i)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(i);t.default=r.a},b9c4:function(e,t,n){var o=n("08e2");n.n(o).a},dea3:function(e,t,n){n.d(t,"b",(function(){return r})),n.d(t,"c",(function(){return i})),n.d(t,"a",(function(){return o}));var o={uSwiper:function(){return n.e("node-modules/uview-ui/components/u-swiper/u-swiper").then(n.bind(null,"1153"))}},r=function(){this.$createElement,this._self._c},i=[]},fd55:function(t,n,o){function r(t){return(r="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var i=o("9ab4"),u=function(e){return e&&e.__esModule?e:{default:e}}(o("66fd")),a=o("60a3"),c=o("0b42");function f(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function p(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,l(o.key),o)}}function l(e){var t=function(e,t){if("object"!=r(e)||!e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var o=n.call(e,t);if("object"!=r(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==r(t)?t:String(t)}function s(e,t,n){return t=d(t),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,n||[],d(e).constructor):t.apply(e,n))}function d(e){return(d=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function b(e,t){return(b=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var y=function(e){function t(){var e;return f(this,t),(e=s(this,t,arguments)).TEMPLATE_BG=c.TEMPLATE_BG,e.LISTITEM_BG=c.LISTITEM_BG,e}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&b(e,t)}(t,e),function(e,t,n){t&&p(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1})}(t,[{key:"bannerList",get:function(){return this.list.filter((function(e){return"fill"!==e.position})).map((function(e){return Object.assign(Object.assign({},e),{thumbnail:e.thumbnail.replace("[","%5B").replace("]","%5D")})}))||[]}},{key:"moreClick",value:function(){this.$skip(this.jumpContent,this.jumpType,{authorize:this.authorize})}},{key:"itemClick",value:function(e){var t=this.list[e];this.$skip(t.jumpContent,t.jumpType,{authorize:t.authorize})}}]),t}(u.default);(0,i.__decorate)([(0,a.Prop)({required:!0,default:[]})],y.prototype,"list",void 0),(0,i.__decorate)([(0,a.Prop)({required:!0})],y.prototype,"title",void 0),(0,i.__decorate)([(0,a.Prop)({default:0})],y.prototype,"authorize",void 0),(0,i.__decorate)([(0,a.Prop)({default:0})],y.prototype,"more",void 0),(0,i.__decorate)([(0,a.Prop)({default:"更多"})],y.prototype,"moreName",void 0),(0,i.__decorate)([(0,a.Prop)()],y.prototype,"jumpContent",void 0),(0,i.__decorate)([(0,a.Prop)()],y.prototype,"jumpType",void 0),y=(0,i.__decorate)([(0,a.Component)({components:{Title:function(){o.e("packageATP/templates/common/Title").then(function(){return resolve(o("543c"))}.bind(null,o)).catch(o.oe)}}})],y),n.default=y},fdba:function(e,t,n){n.r(t);var o=n("dea3"),r=n("9f37");for(var i in r)["default"].indexOf(i)<0&&function(e){n.d(t,e,(function(){return r[e]}))}(i);n("b9c4");var u=n("f0c5"),a=Object(u.a)(r.default,o.b,o.c,!1,null,"67bdba68",null,!1,o.a,void 0);t.default=a.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageATP/templates/Banner-create-component",{"packageATP/templates/Banner-create-component":function(e,t,n){n("543d").createComponent(n("fdba"))}},[["packageATP/templates/Banner-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageATP/templates/Banner.js'});require("packageATP/templates/Banner.js");$gwx6_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_8 || [];
function gz$gwx6_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'circle-role data-v-e84240f4'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-e84240f4'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^moreClick']],[[4],[[5],[[4],[[5],[1,'moreClick']]]]]]]]])
Z([[7],[3,'more']])
Z([[7],[3,'moreName']])
Z([[7],[3,'title']])
Z([3,'62a743a0-1'])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g0']],[1,0]])
Z([3,'inx'])
Z([3,'item'])
Z([[7],[3,'list']])
Z(z[10])
Z(z[2])
Z([3,'player-item data-v-e84240f4'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'itemClick']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'list']],[1,'']],[[7],[3,'inx']]]]]]]]]]]]]]]])
Z(z[1])
Z(z[3])
Z([1,24])
Z([1,120])
Z([[4],[[5],[[7],[3,'item']]]])
Z([1,16])
Z([3,'bottom'])
Z([3,'center'])
Z([[2,'+'],[1,'62a743a0-2-'],[[7],[3,'inx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_8=true;
var x=['./packageATP/templates/CircleRole.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_8_1()
var oHD=_n('view')
_rz(z,oHD,'class',0,e,s,gg)
var cJD=_mz(z,'title',['bind:__l',1,'bind:moreClick',1,'class',2,'data-event-opts',3,'more',4,'moreName',5,'title',6,'vueId',7],[],e,s,gg)
_(oHD,cJD)
var fID=_v()
_(oHD,fID)
if(_oz(z,9,e,s,gg)){fID.wxVkey=1
var hKD=_v()
_(fID,hKD)
var oLD=function(oND,cMD,lOD,gg){
var tQD=_mz(z,'view',['bindtap',14,'class',1,'data-event-opts',2],[],oND,cMD,gg)
var eRD=_mz(z,'player-block',['bind:__l',17,'class',1,'fontSize',2,'imgWidth',3,'items',4,'marginTop',5,'pos',6,'textAlign',7,'vueId',8],[],oND,cMD,gg)
_(tQD,eRD)
_(lOD,tQD)
return lOD
}
hKD.wxXCkey=4
_2z(z,12,oLD,e,s,gg,hKD,'item','inx','inx')
}
else{fID.wxVkey=2
}
fID.wxXCkey=1
fID.wxXCkey=3
_(r,oHD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/templates/CircleRole.wxml'] = [$gwx6_XC_8, './packageATP/templates/CircleRole.wxml'];else __wxAppCode__['packageATP/templates/CircleRole.wxml'] = $gwx6_XC_8( './packageATP/templates/CircleRole.wxml' );
	;__wxRoute = "packageATP/templates/CircleRole";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/templates/CircleRole.js";define("packageATP/templates/CircleRole.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/templates/CircleRole"],{"03b0":function(e,t,o){o.r(t);var n=o("0e27"),r=o("1628");for(var i in r)["default"].indexOf(i)<0&&function(e){o.d(t,e,(function(){return r[e]}))}(i);o("a98e");var c=o("f0c5"),u=Object(c.a)(r.default,n.b,n.c,!1,null,"e84240f4",null,!1,n.a,void 0);t.default=u.exports},"0e27":function(e,t,o){o.d(t,"b",(function(){return n})),o.d(t,"c",(function(){return r})),o.d(t,"a",(function(){}));var n=function(){var e=this,t=(e.$createElement,e._self._c,e.list.length);e.$mp.data=Object.assign({},{$root:{g0:t}})},r=[]},1628:function(e,t,o){o.r(t);var n=o("55da"),r=o.n(n);for(var i in n)["default"].indexOf(i)<0&&function(e){o.d(t,e,(function(){return n[e]}))}(i);t.default=r.a},"55da":function(t,o,n){function r(t){return(r="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var i=n("9ab4"),c=function(e){return e&&e.__esModule?e:{default:e}}(n("66fd")),u=n("60a3"),a=n("0b42");function l(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function f(e,t){for(var o=0;o<t.length;o++){var n=t[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,p(n.key),n)}}function p(e){var t=function(e,t){if("object"!=r(e)||!e)return e;var o=e[Symbol.toPrimitive];if(void 0!==o){var n=o.call(e,t);if("object"!=r(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==r(t)?t:String(t)}function s(e,t,o){return t=d(t),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,o||[],d(e).constructor):t.apply(e,o))}function d(e){return(d=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function b(e,t){return(b=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var y=function(e){function t(){var e;return l(this,t),(e=s(this,t,arguments)).LISTITEM_BG=a.LISTITEM_BG,e}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&b(e,t)}(t,e),function(e,t,o){t&&f(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1})}(t,[{key:"moreClick",value:function(){this.$skip(this.jumpContent,this.jumpType,{authorize:this.authorize})}},{key:"itemClick",value:function(e){this.$skip(e.jumpContent,e.jumpType,{authorize:e.authorize})}}]),t}(c.default);(0,i.__decorate)([(0,u.Prop)({required:!0,default:[]})],y.prototype,"list",void 0),(0,i.__decorate)([(0,u.Prop)({required:!0})],y.prototype,"title",void 0),(0,i.__decorate)([(0,u.Prop)({default:0})],y.prototype,"authorize",void 0),(0,i.__decorate)([(0,u.Prop)({default:0})],y.prototype,"more",void 0),(0,i.__decorate)([(0,u.Prop)({default:"更多"})],y.prototype,"moreName",void 0),(0,i.__decorate)([(0,u.Prop)()],y.prototype,"jumpContent",void 0),(0,i.__decorate)([(0,u.Prop)()],y.prototype,"jumpType",void 0),y=(0,i.__decorate)([(0,u.Component)({components:{Title:function(){n.e("packageATP/templates/common/Title").then(function(){return resolve(n("543c"))}.bind(null,n)).catch(n.oe)},PlayerBlock:function(){n.e("packageATP/ATPHome/components/PlayerBlock").then(function(){return resolve(n("a837"))}.bind(null,n)).catch(n.oe)}}})],y),o.default=y},a98e:function(e,t,o){var n=o("ff66");o.n(n).a},ff66:function(e,t,o){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageATP/templates/CircleRole-create-component",{"packageATP/templates/CircleRole-create-component":function(e,t,o){o("543d").createComponent(o("03b0"))}},[["packageATP/templates/CircleRole-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageATP/templates/CircleRole.js'});require("packageATP/templates/CircleRole.js");$gwx6_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_9 || [];
function gz$gwx6_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-0650270e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^moreClick']],[[4],[[5],[[4],[[5],[1,'moreClick']]]]]]]]])
Z([[7],[3,'more']])
Z([[7],[3,'moreName']])
Z([[7],[3,'title']])
Z([3,'e925f9a8-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_9=true;
var x=['./packageATP/templates/CouponHorizontal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_9_1()
var oTD=_mz(z,'title',['bind:__l',0,'bind:moreClick',1,'class',1,'data-event-opts',2,'more',3,'moreName',4,'title',5,'vueId',6],[],e,s,gg)
_(r,oTD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/templates/CouponHorizontal.wxml'] = [$gwx6_XC_9, './packageATP/templates/CouponHorizontal.wxml'];else __wxAppCode__['packageATP/templates/CouponHorizontal.wxml'] = $gwx6_XC_9( './packageATP/templates/CouponHorizontal.wxml' );
	;__wxRoute = "packageATP/templates/CouponHorizontal";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/templates/CouponHorizontal.js";define("packageATP/templates/CouponHorizontal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/templates/CouponHorizontal"],{"062e8":function(t,e,o){var n=o("a07a");o.n(n).a},1445:function(e,o,n){function r(e){return(r="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var i=n("9ab4"),u=n("60a3"),a=n("0b42");function c(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function p(t,e){for(var o=0;o<e.length;o++){var n=e[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,f(n.key),n)}}function f(t){var e=function(t,e){if("object"!=r(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e);if("object"!=r(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==r(e)?e:String(e)}function l(t,e,o){return e=s(e),function(t,e){if(e&&("object"===r(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,o||[],s(t).constructor):e.apply(t,o))}function s(t){return(s=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function d(t,e){return(d=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var b=function(t){function e(){var t;return c(this,e),(t=l(this,e,arguments)).LISTITEM_BG=a.LISTITEM_BG,t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&d(t,e)}(e,t),function(t,e,o){e&&p(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(e,[{key:"moreClick",value:function(){this.$skip(this.jumpContent,this.jumpType,{authorize:this.authorize})}},{key:"itemClick",value:function(t){this.$skip(t.jumpContent,t.jumpType,{authorize:t.authorize})}}]),e}(u.Vue);(0,i.__decorate)([(0,u.Prop)({required:!0,default:[]})],b.prototype,"list",void 0),(0,i.__decorate)([(0,u.Prop)({required:!0})],b.prototype,"title",void 0),(0,i.__decorate)([(0,u.Prop)({default:0})],b.prototype,"authorize",void 0),(0,i.__decorate)([(0,u.Prop)({default:0})],b.prototype,"more",void 0),(0,i.__decorate)([(0,u.Prop)({default:"更多"})],b.prototype,"moreName",void 0),(0,i.__decorate)([(0,u.Prop)()],b.prototype,"jumpContent",void 0),(0,i.__decorate)([(0,u.Prop)()],b.prototype,"jumpType",void 0),b=(0,i.__decorate)([(0,u.Component)({components:{Title:function(){n.e("packageATP/templates/common/Title").then(function(){return resolve(n("543c"))}.bind(null,n)).catch(n.oe)}}})],b),o.default=b},"643e7":function(t,e,o){o.d(e,"b",(function(){return n})),o.d(e,"c",(function(){return r})),o.d(e,"a",(function(){}));var n=function(){var t=this,e=(t.$createElement,t._self._c,t.list.length);t.$mp.data=Object.assign({},{$root:{g0:e}})},r=[]},8353:function(t,e,o){o.r(e);var n=o("1445"),r=o.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){o.d(e,t,(function(){return n[t]}))}(i);e.default=r.a},a07a:function(t,e,o){},e759:function(t,e,o){o.r(e);var n=o("643e7"),r=o("8353");for(var i in r)["default"].indexOf(i)<0&&function(t){o.d(e,t,(function(){return r[t]}))}(i);o("062e8");var u=o("f0c5"),a=Object(u.a)(r.default,n.b,n.c,!1,null,"0650270e",null,!1,n.a,void 0);e.default=a.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageATP/templates/CouponHorizontal-create-component",{"packageATP/templates/CouponHorizontal-create-component":function(t,e,o){o("543d").createComponent(o("e759"))}},[["packageATP/templates/CouponHorizontal-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageATP/templates/CouponHorizontal.js'});require("packageATP/templates/CouponHorizontal.js");$gwx6_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_10 || [];
function gz$gwx6_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-c77ddb4e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^moreClick']],[[4],[[5],[[4],[[5],[1,'moreClick']]]]]]]]])
Z([[7],[3,'more']])
Z([[7],[3,'moreName']])
Z([[7],[3,'title']])
Z([3,'4b7edb9a-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_10=true;
var x=['./packageATP/templates/CouponVertical.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_10_1()
var oVD=_mz(z,'title',['bind:__l',0,'bind:moreClick',1,'class',1,'data-event-opts',2,'more',3,'moreName',4,'title',5,'vueId',6],[],e,s,gg)
_(r,oVD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/templates/CouponVertical.wxml'] = [$gwx6_XC_10, './packageATP/templates/CouponVertical.wxml'];else __wxAppCode__['packageATP/templates/CouponVertical.wxml'] = $gwx6_XC_10( './packageATP/templates/CouponVertical.wxml' );
	;__wxRoute = "packageATP/templates/CouponVertical";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/templates/CouponVertical.js";define("packageATP/templates/CouponVertical.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/templates/CouponVertical"],{"2cbe":function(t,e,o){o.r(e);var r=o("cdf8"),n=o("ba8e");for(var i in n)["default"].indexOf(i)<0&&function(t){o.d(e,t,(function(){return n[t]}))}(i);o("d63c");var c=o("f0c5"),u=Object(c.a)(n.default,r.b,r.c,!1,null,"c77ddb4e",null,!1,r.a,void 0);e.default=u.exports},"56c9":function(t,e,o){},"5f16f0":function(e,o,r){function n(e){return(n="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var i=r("9ab4"),c=r("60a3"),u=r("0b42");function a(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function p(t,e){for(var o=0;o<e.length;o++){var r=e[o];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,f(r.key),r)}}function f(t){var e=function(t,e){if("object"!=n(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var r=o.call(t,e);if("object"!=n(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==n(e)?e:String(e)}function l(t,e,o){return e=d(e),function(t,e){if(e&&("object"===n(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,o||[],d(t).constructor):e.apply(t,o))}function d(t){return(d=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function s(t,e){return(s=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var b=function(t){function e(){var t;return a(this,e),(t=l(this,e,arguments)).LISTITEM_BG=u.LISTITEM_BG,t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&s(t,e)}(e,t),function(t,e,o){e&&p(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(e,[{key:"moreClick",value:function(){this.$skip(this.jumpContent,this.jumpType,{authorize:this.authorize})}},{key:"itemClick",value:function(t){this.$skip(t.jumpContent,t.jumpType,{authorize:t.authorize})}}]),e}(c.Vue);(0,i.__decorate)([(0,c.Prop)({required:!0,default:[]})],b.prototype,"list",void 0),(0,i.__decorate)([(0,c.Prop)({required:!0})],b.prototype,"title",void 0),(0,i.__decorate)([(0,c.Prop)({default:0})],b.prototype,"authorize",void 0),(0,i.__decorate)([(0,c.Prop)({default:0})],b.prototype,"more",void 0),(0,i.__decorate)([(0,c.Prop)({default:"更多"})],b.prototype,"moreName",void 0),(0,i.__decorate)([(0,c.Prop)()],b.prototype,"jumpContent",void 0),(0,i.__decorate)([(0,c.Prop)()],b.prototype,"jumpType",void 0),b=(0,i.__decorate)([(0,c.Component)({components:{Title:function(){r.e("packageATP/templates/common/Title").then(function(){return resolve(r("543c"))}.bind(null,r)).catch(r.oe)}}})],b),o.default=b},ba8e:function(t,e,o){o.r(e);var r=o("5f16f0"),n=o.n(r);for(var i in r)["default"].indexOf(i)<0&&function(t){o.d(e,t,(function(){return r[t]}))}(i);e.default=n.a},cdf8:function(t,e,o){o.d(e,"b",(function(){return r})),o.d(e,"c",(function(){return n})),o.d(e,"a",(function(){}));var r=function(){var t=this,e=(t.$createElement,t._self._c,t.list.length);t.$mp.data=Object.assign({},{$root:{g0:e}})},n=[]},d63c:function(t,e,o){var r=o("56c9");o.n(r).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageATP/templates/CouponVertical-create-component",{"packageATP/templates/CouponVertical-create-component":function(t,e,o){o("543d").createComponent(o("2cbe"))}},[["packageATP/templates/CouponVertical-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageATP/templates/CouponVertical.js'});require("packageATP/templates/CouponVertical.js");$gwx6_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-1e038744'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^moreClick']],[[4],[[5],[[4],[[5],[1,'moreClick']]]]]]]]])
Z([[7],[3,'more']])
Z([[7],[3,'moreName']])
Z([[7],[3,'title']])
Z([3,'4558dffe-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_11=true;
var x=['./packageATP/templates/OneRowHorizontal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_11_1()
var cXD=_mz(z,'title',['bind:__l',0,'bind:moreClick',1,'class',1,'data-event-opts',2,'more',3,'moreName',4,'title',5,'vueId',6],[],e,s,gg)
_(r,cXD)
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/templates/OneRowHorizontal.wxml'] = [$gwx6_XC_11, './packageATP/templates/OneRowHorizontal.wxml'];else __wxAppCode__['packageATP/templates/OneRowHorizontal.wxml'] = $gwx6_XC_11( './packageATP/templates/OneRowHorizontal.wxml' );
	;__wxRoute = "packageATP/templates/OneRowHorizontal";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/templates/OneRowHorizontal.js";define("packageATP/templates/OneRowHorizontal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/templates/OneRowHorizontal"],{"074d":function(t,e,o){var n=o("8240");o.n(n).a},"0c8a":function(e,o,n){function r(e){return(r="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var i=n("9ab4"),c=n("60a3"),u=n("0b42");function a(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function p(t,e){for(var o=0;o<e.length;o++){var n=e[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,f(n.key),n)}}function f(t){var e=function(t,e){if("object"!=r(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e);if("object"!=r(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==r(e)?e:String(e)}function l(t,e,o){return e=s(e),function(t,e){if(e&&("object"===r(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,o||[],s(t).constructor):e.apply(t,o))}function s(t){return(s=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function d(t,e){return(d=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var b=function(t){function e(){var t;return a(this,e),(t=l(this,e,arguments)).LISTITEM_BG=u.LISTITEM_BG,t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&d(t,e)}(e,t),function(t,e,o){e&&p(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(e,[{key:"moreClick",value:function(){this.$skip(this.jumpContent,this.jumpType,{authorize:this.authorize})}},{key:"itemClick",value:function(t){this.$skip(t.jumpContent,t.jumpType,{authorize:t.authorize})}}]),e}(c.Vue);(0,i.__decorate)([(0,c.Prop)({required:!0,default:[]})],b.prototype,"list",void 0),(0,i.__decorate)([(0,c.Prop)({required:!0})],b.prototype,"title",void 0),(0,i.__decorate)([(0,c.Prop)({default:0})],b.prototype,"authorize",void 0),(0,i.__decorate)([(0,c.Prop)({default:0})],b.prototype,"more",void 0),(0,i.__decorate)([(0,c.Prop)({default:"更多"})],b.prototype,"moreName",void 0),(0,i.__decorate)([(0,c.Prop)()],b.prototype,"jumpContent",void 0),(0,i.__decorate)([(0,c.Prop)()],b.prototype,"jumpType",void 0),b=(0,i.__decorate)([(0,c.Component)({components:{Title:function(){n.e("packageATP/templates/common/Title").then(function(){return resolve(n("543c"))}.bind(null,n)).catch(n.oe)}}})],b),o.default=b},"1c1b":function(t,e,o){o.d(e,"b",(function(){return n})),o.d(e,"c",(function(){return r})),o.d(e,"a",(function(){}));var n=function(){var t=this,e=(t.$createElement,t._self._c,t.list.length);t.$mp.data=Object.assign({},{$root:{g0:e}})},r=[]},8240:function(t,e,o){},9186:function(t,e,o){o.r(e);var n=o("0c8a"),r=o.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){o.d(e,t,(function(){return n[t]}))}(i);e.default=r.a},d647:function(t,e,o){o.r(e);var n=o("1c1b"),r=o("9186");for(var i in r)["default"].indexOf(i)<0&&function(t){o.d(e,t,(function(){return r[t]}))}(i);o("074d");var c=o("f0c5"),u=Object(c.a)(r.default,n.b,n.c,!1,null,"1e038744",null,!1,n.a,void 0);e.default=u.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageATP/templates/OneRowHorizontal-create-component",{"packageATP/templates/OneRowHorizontal-create-component":function(t,e,o){o("543d").createComponent(o("d647"))}},[["packageATP/templates/OneRowHorizontal-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageATP/templates/OneRowHorizontal.js'});require("packageATP/templates/OneRowHorizontal.js");$gwx6_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_12 || [];
function gz$gwx6_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[6],[[7],[3,'$root']],[3,'g0']],[1,0]])
Z([3,'recommond-news data-v-05d477b6'])
Z([3,'__l'])
Z([3,'data-v-05d477b6'])
Z([3,'精彩推荐'])
Z([3,'03252926-1'])
Z(z[2])
Z([3,'__e'])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'^check']],[[4],[[5],[[4],[[5],[1,'checkType']]]]]]]]])
Z([3,'name'])
Z([[7],[3,'category']])
Z([[7],[3,'checkedInx']])
Z([3,'03252926-2'])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g1']],[1,0]])
Z([3,'inx'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[15])
Z(z[3])
Z([[2,'==='],[[6],[[7],[3,'queryParams']],[3,'code']],[1,'venue']])
Z(z[2])
Z(z[3])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'agency']])
Z([[2,'+'],[1,'03252926-3-'],[[7],[3,'inx']]])
Z([[2,'==='],[[6],[[7],[3,'queryParams']],[3,'code']],[1,'mall']])
Z(z[7])
Z([3,'good-item data-v-05d477b6'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'$skip']],[[4],[[5],[[5],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'/packageStore/Goods/Index?shopId\x3d'],[[6],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'extend']],[3,'shopId']]],[1,'\x26productId\x3d']],[[6],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'extend']],[3,'id']]],[1,'\x26skuId\x3d']],[[2,'||'],[[6],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'extend']],[3,'skuId']],[1,'']]]],[1,'inside_mini']]]]]]]]]]])
Z([[2,'||'],[[6],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'extend']],[3,'priceNum']],[[2,'==='],[[6],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'extend']],[3,'priceNum']],[1,0]]])
Z([[2,'==='],[[6],[[7],[3,'queryParams']],[3,'code']],[1,'train']])
Z(z[7])
Z([3,'train-item data-v-05d477b6'])
Z(z[28])
Z(z[29])
Z([[2,'==='],[[6],[[7],[3,'queryParams']],[3,'code']],[1,'information']])
Z(z[7])
Z([3,'item item-info data-v-05d477b6'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'linkNew']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'categoryContent']],[1,'']],[[7],[3,'inx']]]]]]]]]]]]]]]])
Z([3,'item-img data-v-05d477b6'])
Z([[2,'+'],[[2,'+'],[1,'background-image:'],[[2,'+'],[[2,'+'],[1,'url('],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'thumbnail']]],[1,')']]],[1,';']])
Z([[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'contentType']],[1,'video']])
Z(z[41])
Z(z[7])
Z([3,'item data-v-05d477b6'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'$skip']],[[4],[[5],[[5],[1,'$0']],[1,'$1']]]],[[4],[[5],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'categoryContent']],[1,'']],[[7],[3,'inx']]],[1,'content']]]]]],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'categoryContent']],[1,'']],[[7],[3,'inx']]],[1,'contentType']]]]]]]]]]]]]]])
Z(z[41])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_12=true;
var x=['./packageATP/templates/RecommondNews.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_12_1()
var oZD=_v()
_(r,oZD)
if(_oz(z,0,e,s,gg)){oZD.wxVkey=1
var c1D=_n('view')
_rz(z,c1D,'class',1,e,s,gg)
var l3D=_mz(z,'title',['bind:__l',2,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(c1D,l3D)
var a4D=_mz(z,'scroll-to-view',['bind:__l',6,'bind:check',1,'class',2,'data-event-opts',3,'field',4,'list',5,'value',6,'vueId',7],[],e,s,gg)
_(c1D,a4D)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,14,e,s,gg)){o2D.wxVkey=1
var t5D=_v()
_(o2D,t5D)
var e6D=function(o8D,b7D,x9D,gg){
var fAE=_n('view')
_rz(z,fAE,'class',19,o8D,b7D,gg)
var cBE=_v()
_(fAE,cBE)
if(_oz(z,20,o8D,b7D,gg)){cBE.wxVkey=1
var hCE=_mz(z,'agency-item',['bind:__l',21,'class',1,'item',2,'vueId',3],[],o8D,b7D,gg)
_(cBE,hCE)
}
else{cBE.wxVkey=2
var oDE=_v()
_(cBE,oDE)
if(_oz(z,25,o8D,b7D,gg)){oDE.wxVkey=1
var cEE=_mz(z,'view',['bindtap',26,'class',1,'data-event-opts',2],[],o8D,b7D,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,29,o8D,b7D,gg)){oFE.wxVkey=1
}
oFE.wxXCkey=1
_(oDE,cEE)
}
else{oDE.wxVkey=2
var lGE=_v()
_(oDE,lGE)
if(_oz(z,30,o8D,b7D,gg)){lGE.wxVkey=1
var aHE=_mz(z,'view',['bindtap',31,'class',1,'data-event-opts',2],[],o8D,b7D,gg)
var tIE=_v()
_(aHE,tIE)
if(_oz(z,34,o8D,b7D,gg)){tIE.wxVkey=1
}
tIE.wxXCkey=1
_(lGE,aHE)
}
else{lGE.wxVkey=2
var eJE=_v()
_(lGE,eJE)
if(_oz(z,35,o8D,b7D,gg)){eJE.wxVkey=1
var bKE=_mz(z,'view',['bindtap',36,'class',1,'data-event-opts',2],[],o8D,b7D,gg)
var oLE=_mz(z,'view',['class',39,'style',1],[],o8D,b7D,gg)
var xME=_v()
_(oLE,xME)
if(_oz(z,41,o8D,b7D,gg)){xME.wxVkey=1
}
var oNE=_v()
_(oLE,oNE)
if(_oz(z,42,o8D,b7D,gg)){oNE.wxVkey=1
}
xME.wxXCkey=1
oNE.wxXCkey=1
_(bKE,oLE)
_(eJE,bKE)
}
else{eJE.wxVkey=2
var fOE=_mz(z,'view',['bindtap',43,'class',1,'data-event-opts',2],[],o8D,b7D,gg)
var cPE=_v()
_(fOE,cPE)
if(_oz(z,46,o8D,b7D,gg)){cPE.wxVkey=1
}
cPE.wxXCkey=1
_(eJE,fOE)
}
eJE.wxXCkey=1
}
lGE.wxXCkey=1
}
oDE.wxXCkey=1
}
cBE.wxXCkey=1
cBE.wxXCkey=3
_(x9D,fAE)
return x9D
}
t5D.wxXCkey=4
_2z(z,17,e6D,e,s,gg,t5D,'item','inx','inx')
}
else{o2D.wxVkey=2
}
o2D.wxXCkey=1
o2D.wxXCkey=3
_(oZD,c1D)
}
oZD.wxXCkey=1
oZD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/templates/RecommondNews.wxml'] = [$gwx6_XC_12, './packageATP/templates/RecommondNews.wxml'];else __wxAppCode__['packageATP/templates/RecommondNews.wxml'] = $gwx6_XC_12( './packageATP/templates/RecommondNews.wxml' );
	;__wxRoute = "packageATP/templates/RecommondNews";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/templates/RecommondNews.js";define("packageATP/templates/RecommondNews.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/templates/RecommondNews"],{"02c0a":function(t,e,r){r.d(e,"b",(function(){return o})),r.d(e,"c",(function(){return a})),r.d(e,"a",(function(){return n}));var n={ScrollToView:function(){return r.e("components/ScrollToView/ScrollToView").then(r.bind(null,"9eb7"))},AgencyItem:function(){return Promise.all([r.e("common/vendor"),r.e("components/AgencyItem/AgencyItem")]).then(r.bind(null,"9bdd"))}},o=function(){var t=this,e=(t.$createElement,t._self._c,t.category.length),r=0!==e?t.categoryContent.length:null,n=0!==e&&r>0?t.__map(t.categoryContent,(function(e,r){return{$orig:t.__get_orig(e),m0:"venue"!==t.queryParams.code&&"mall"!==t.queryParams.code&&"train"!==t.queryParams.code&&"information"===t.queryParams.code&&"video"===e.contentType?t.getVideoContent(e):null,m1:"venue"!==t.queryParams.code&&"mall"!==t.queryParams.code&&"train"!==t.queryParams.code&&"information"===t.queryParams.code?t.timeStr(e.createTime):null}})):null;t.$mp.data=Object.assign({},{$root:{g0:e,g1:r,l0:n}})},a=[]},15915:function(e,r,n){(function(e){function o(e){return(o="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var a=n("9ab4"),i=function(t){return t&&t.__esModule?t:{default:t}}(n("66fd")),c=n("60a3"),u=n("0b42"),s=n("6022"),l=n("4bb5"),f=n("a5be");function y(t,e){return function(t){if(Array.isArray(t))return t}(t)||function(t,e){var r=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=r){var n,o,a,i,c=[],u=!0,s=!1;try{if(a=(r=r.call(t)).next,0===e){if(Object(r)!==r)return;u=!1}else for(;!(u=(n=a.call(r)).done)&&(c.push(n.value),c.length!==e);u=!0);}catch(t){s=!0,o=t}finally{try{if(!u&&null!=r.return&&(i=r.return(),Object(i)!==i))return}finally{if(s)throw o}}return c}}(t,e)||function(t,e){if(t){if("string"==typeof t)return p(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);return"Object"===r&&t.constructor&&(r=t.constructor.name),"Map"===r||"Set"===r?Array.from(t):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?p(t,e):void 0}}(t,e)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function p(t,e){(null==e||e>t.length)&&(e=t.length);for(var r=0,n=new Array(e);r<e;r++)n[r]=t[r];return n}function h(){
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */h=function(){return e};var t,e={},r=Object.prototype,n=r.hasOwnProperty,a=Object.defineProperty||function(t,e,r){t[e]=r.value},i="function"==typeof Symbol?Symbol:{},c=i.iterator||"@@iterator",u=i.asyncIterator||"@@asyncIterator",s=i.toStringTag||"@@toStringTag";function l(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{l({},"")}catch(t){l=function(t,e,r){return t[e]=r}}function f(t,e,r,n){var o=e&&e.prototype instanceof g?e:g,i=Object.create(o.prototype),c=new E(n||[]);return a(i,"_invoke",{value:O(t,r,c)}),i}function y(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=f;var p="suspendedStart",d="executing",m="completed",v={};function g(){}function b(){}function w(){}var _={};l(_,c,(function(){return this}));var P=Object.getPrototypeOf,S=P&&P(P(I([])));S&&S!==r&&n.call(S,c)&&(_=S);var k=w.prototype=g.prototype=Object.create(_);function x(t){["next","throw","return"].forEach((function(e){l(t,e,(function(t){return this._invoke(e,t)}))}))}function j(t,e){function r(a,i,c,u){var s=y(t[a],t,i);if("throw"!==s.type){var l=s.arg,f=l.value;return f&&"object"==o(f)&&n.call(f,"__await")?e.resolve(f.__await).then((function(t){r("next",t,c,u)}),(function(t){r("throw",t,c,u)})):e.resolve(f).then((function(t){l.value=t,c(l)}),(function(t){return r("throw",t,c,u)}))}u(s.arg)}var i;a(this,"_invoke",{value:function(t,n){function o(){return new e((function(e,o){r(t,n,e,o)}))}return i=i?i.then(o,o):o()}})}function O(e,r,n){var o=p;return function(a,i){if(o===d)throw new Error("Generator is already running");if(o===m){if("throw"===a)throw i;return{value:t,done:!0}}for(n.method=a,n.arg=i;;){var c=n.delegate;if(c){var u=L(c,n);if(u){if(u===v)continue;return u}}if("next"===n.method)n.sent=n._sent=n.arg;else if("throw"===n.method){if(o===p)throw o=m,n.arg;n.dispatchException(n.arg)}else"return"===n.method&&n.abrupt("return",n.arg);o=d;var s=y(e,r,n);if("normal"===s.type){if(o=n.done?m:"suspendedYield",s.arg===v)continue;return{value:s.arg,done:n.done}}"throw"===s.type&&(o=m,n.method="throw",n.arg=s.arg)}}}function L(e,r){var n=r.method,o=e.iterator[n];if(o===t)return r.delegate=null,"throw"===n&&e.iterator.return&&(r.method="return",r.arg=t,L(e,r),"throw"===r.method)||"return"!==n&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+n+"' method")),v;var a=y(o,e.iterator,r.arg);if("throw"===a.type)return r.method="throw",r.arg=a.arg,r.delegate=null,v;var i=a.arg;return i?i.done?(r[e.resultName]=i.value,r.next=e.nextLoc,"return"!==r.method&&(r.method="next",r.arg=t),r.delegate=null,v):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,v)}function C(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function T(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function E(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(C,this),this.reset(!0)}function I(e){if(e||""===e){var r=e[c];if(r)return r.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var a=-1,i=function r(){for(;++a<e.length;)if(n.call(e,a))return r.value=e[a],r.done=!1,r;return r.value=t,r.done=!0,r};return i.next=i}}throw new TypeError(o(e)+" is not iterable")}return b.prototype=w,a(k,"constructor",{value:w,configurable:!0}),a(w,"constructor",{value:b,configurable:!0}),b.displayName=l(w,s,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===b||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,w):(t.__proto__=w,l(t,s,"GeneratorFunction")),t.prototype=Object.create(k),t},e.awrap=function(t){return{__await:t}},x(j.prototype),l(j.prototype,u,(function(){return this})),e.AsyncIterator=j,e.async=function(t,r,n,o,a){void 0===a&&(a=Promise);var i=new j(f(t,r,n,o),a);return e.isGeneratorFunction(r)?i:i.next().then((function(t){return t.done?t.value:i.next()}))},x(k),l(k,s,"Generator"),l(k,c,(function(){return this})),l(k,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=I,E.prototype={constructor:E,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(T),!e)for(var r in this)"t"===r.charAt(0)&&n.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var r=this;function o(n,o){return c.type="throw",c.arg=e,r.next=n,o&&(r.method="next",r.arg=t),!!o}for(var a=this.tryEntries.length-1;a>=0;--a){var i=this.tryEntries[a],c=i.completion;if("root"===i.tryLoc)return o("end");if(i.tryLoc<=this.prev){var u=n.call(i,"catchLoc"),s=n.call(i,"finallyLoc");if(u&&s){if(this.prev<i.catchLoc)return o(i.catchLoc,!0);if(this.prev<i.finallyLoc)return o(i.finallyLoc)}else if(u){if(this.prev<i.catchLoc)return o(i.catchLoc,!0)}else{if(!s)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return o(i.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var o=this.tryEntries[r];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var a=o;break}}a&&("break"===t||"continue"===t)&&a.tryLoc<=e&&e<=a.finallyLoc&&(a=null);var i=a?a.completion:{};return i.type=t,i.arg=e,a?(this.method="next",this.next=a.finallyLoc,v):this.complete(i)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),v},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),T(r),v}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;T(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(e,r,n){return this.delegate={iterator:I(e),resultName:r,nextLoc:n},"next"===this.method&&(this.arg=t),v}},e}function d(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function m(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,v(n.key),n)}}function v(t){var e=function(t,e){if("object"!=o(t)||!t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var n=r.call(t,e);if("object"!=o(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==o(e)?e:String(e)}function g(t,e,r){return e=b(e),function(t,e){if(e&&("object"===o(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,r||[],b(t).constructor):e.apply(t,r))}function b(t){return(b=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function w(t,e){return(w=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var _=(0,l.namespace)("news"),P=(0,l.namespace)("system"),S=(0,l.namespace)("agency"),k=function(t){function r(){var t;return d(this,r),(t=g(this,r,arguments)).LISTITEM_BG=u.LISTITEM_BG,t.checkedInx=0,t.PLAY=u.PLAY,t.categoryContent=[],t.category=[],t.categoryPage=1,t.categoryTotal=0,t.queryParams={},t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&w(t,e)}(r,t),function(t,e,r){e&&m(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(r,[{key:"timeStr",get:function(){return function(t){var e=(0,f.dayjs)().date()===(0,f.dayjs)(t).date(),r=(0,f.dayjs)().year()===(0,f.dayjs)(t).year();return e?(0,f.dayjs)(t).format("HH:mm"):r?(0,f.dayjs)(t).format("MM-DD"):(0,f.dayjs)(t).format("YYYY-MM-DD")}}},{key:"getVideoContent",get:function(){return function(t){var r=t.content,n=JSON.parse(r),o=(n.alipayVideo,n.wechatVideo);return n.appVideo,e.getSystemInfoSync().mPaaS||e.getSystemInfoSync().platformType,o}}},{key:"playVideo",value:function(t){var e=this.getVideoContent(t);"oss"===e.type?this.$skip("/packagePages/VideoPage/VideoPage?contentId=".concat(t.id),"inside_mini"):"h5_url"===e.type?this.$skip(e.videoUrl,"h5_url",{openType:"webview"}):"ouside_app_link"===e.type&&this.$skip(e.videoUrl,"ouside_app_link")}},{key:"mounted",value:function(){return(0,a.__awaiter)(this,void 0,void 0,h().mark((function t(){return h().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return this.queryParams.pageCode=this.pageCode,this.queryParams.columnCode="".concat(this.pageCode,"_recommend"),t.next=4,this.queryCategory();case 4:return this.queryParams=this.category[0]||{},t.next=7,this.queryCategoryContent();case 7:case"end":return t.stop()}}),t,this)})))}},{key:"queryCategory",value:function(){return(0,a.__awaiter)(this,void 0,void 0,h().mark((function t(){var e,r,n,o,a,i,c;return h().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e=this.queryParams,r=e.pageCode,n=e.columnCode,t.next=3,(0,s.queryInfomationCategoryColumn)({pageCode:r,columnCode:n});case 3:o=t.sent,a=y(o,2),(i=a[1])&&(c=i.map((function(t){var e=t;return e.categoryId=t.id,e.categoryCode=t.code,e.page=1,e.pageSize=100,e})),this.category=c);case 7:case"end":return t.stop()}}),t,this)})))}},{key:"formatVenue",value:function(t){return(0,a.__awaiter)(this,void 0,void 0,h().mark((function e(){var r,n,o;return h().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,s.getAgencyList)({userLatitude:this.location.latitude||"",userLongitude:this.location.longitude||"",sportName:""});case 2:r=e.sent,n=y(r,2),o=n[1],this.categoryContent=t.records.filter((function(t){var e=t.extend.id,r=o.agencyModelList.find((function(t){return t.agencyId===e}));return!!r&&(t.agency=r,!0)}));case 6:case"end":return e.stop()}}),e,this)})))}},{key:"queryCategoryContent",value:function(){return(0,a.__awaiter)(this,void 0,void 0,h().mark((function t(){var e,r,n;return h().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,s.queryInfomationCategoryContent)(this.queryParams);case 2:e=t.sent,r=y(e,2),(n=r[1])&&(this.categoryTotal=n.total,"venue"===this.queryParams.code?this.formatVenue(n):this.categoryContent=n.records);case 6:case"end":return t.stop()}}),t,this)})))}},{key:"checkType",value:function(t){return(0,a.__awaiter)(this,void 0,void 0,h().mark((function e(){var r,n,o,a;return h().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.checkedInx=t,this.categoryContent=[],(r=this.category[t]).page=1,this.queryParams=JSON.parse(JSON.stringify(r)),!r){e.next=12;break}return e.next=8,(0,s.queryInfomationCategoryContent)(this.queryParams);case 8:n=e.sent,o=y(n,2),(a=o[1])&&(this.categoryTotal=a.total,"venue"===this.queryParams.code?this.formatVenue(a):this.categoryContent=a.records);case 12:case"end":return e.stop()}}),e,this)})))}},{key:"linkNew",value:function(t){"video"===t.contentType?this.playVideo(t):(this.setSingleState(["curNews",t]),e.getSystemInfoSync().mPaaS||e.getSystemInfoSync().platformType,this.$skip(t.content,"h5_url",{openType:"webview"}))}}]),r}(i.default);(0,a.__decorate)([(0,c.Prop)()],k.prototype,"pageCode",void 0),(0,a.__decorate)([_.Mutation("setSingleState")],k.prototype,"setSingleState",void 0),(0,a.__decorate)([P.State("location")],k.prototype,"location",void 0),(0,a.__decorate)([S.Action("getAgencyList")],k.prototype,"getAgencyList",void 0),k=(0,a.__decorate)([(0,c.Component)({options:{styleIsolation:"shared"},components:{Title:function(){n.e("packageATP/templates/common/Title").then(function(){return resolve(n("543c"))}.bind(null,n)).catch(n.oe)},AgencyItem:function(){Promise.all([n.e("common/vendor"),n.e("components/AgencyItem/AgencyItem")]).then(function(){return resolve(n("9bdd"))}.bind(null,n)).catch(n.oe)}}})],k),r.default=k}).call(this,n("543d").default)},2626:function(t,e,r){var n=r("aaf1");r.n(n).a},aaf1:function(t,e,r){},dff5:function(t,e,r){r.r(e);var n=r("02c0a"),o=r("f668");for(var a in o)["default"].indexOf(a)<0&&function(t){r.d(e,t,(function(){return o[t]}))}(a);r("2626");var i=r("f0c5"),c=Object(i.a)(o.default,n.b,n.c,!1,null,"05d477b6",null,!1,n.a,void 0);e.default=c.exports},f668:function(t,e,r){r.r(e);var n=r("15915"),o=r.n(n);for(var a in n)["default"].indexOf(a)<0&&function(t){r.d(e,t,(function(){return n[t]}))}(a);e.default=o.a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageATP/templates/RecommondNews-create-component",{"packageATP/templates/RecommondNews-create-component":function(t,e,r){r("543d").createComponent(r("dff5"))}},[["packageATP/templates/RecommondNews-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageATP/templates/RecommondNews.js'});require("packageATP/templates/RecommondNews.js");$gwx6_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_13 || [];
function gz$gwx6_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'show-horizontal data-v-62dd3262'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-62dd3262'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^moreClick']],[[4],[[5],[[4],[[5],[1,'moreClick']]]]]]]]])
Z([[7],[3,'more']])
Z([[7],[3,'moreName']])
Z([[7],[3,'title']])
Z([3,'20b61175-1'])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g0']],[1,0]])
Z([3,'inx'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[10])
Z([[6],[[7],[3,'item']],[3,'g1']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_13=true;
var x=['./packageATP/templates/ShowHorizontal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_13_1()
var oRE=_n('view')
_rz(z,oRE,'class',0,e,s,gg)
var oTE=_mz(z,'title',['bind:__l',1,'bind:moreClick',1,'class',2,'data-event-opts',3,'more',4,'moreName',5,'title',6,'vueId',7],[],e,s,gg)
_(oRE,oTE)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,9,e,s,gg)){cSE.wxVkey=1
var lUE=_v()
_(cSE,lUE)
var aVE=function(eXE,tWE,bYE,gg){
var x1E=_v()
_(bYE,x1E)
if(_oz(z,14,eXE,tWE,gg)){x1E.wxVkey=1
}
x1E.wxXCkey=1
return bYE
}
lUE.wxXCkey=2
_2z(z,12,aVE,e,s,gg,lUE,'item','inx','inx')
}
else{cSE.wxVkey=2
}
cSE.wxXCkey=1
_(r,oRE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/templates/ShowHorizontal.wxml'] = [$gwx6_XC_13, './packageATP/templates/ShowHorizontal.wxml'];else __wxAppCode__['packageATP/templates/ShowHorizontal.wxml'] = $gwx6_XC_13( './packageATP/templates/ShowHorizontal.wxml' );
	;__wxRoute = "packageATP/templates/ShowHorizontal";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/templates/ShowHorizontal.js";define("packageATP/templates/ShowHorizontal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/templates/ShowHorizontal"],{3005:function(t,e,o){var n=o("c113");o.n(n).a},c113:function(t,e,o){},cb56:function(t,e,o){o.r(e);var n=o("e58f"),r=o("e109");for(var i in r)["default"].indexOf(i)<0&&function(t){o.d(e,t,(function(){return r[t]}))}(i);o("3005");var u=o("f0c5"),c=Object(u.a)(r.default,n.b,n.c,!1,null,"62dd3262",null,!1,n.a,void 0);e.default=c.exports},dd79:function(e,o,n){function r(e){return(r="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var i=n("9ab4"),u=function(t){return t&&t.__esModule?t:{default:t}}(n("66fd")),c=n("60a3"),a=n("0b42");function p(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function l(t,e){for(var o=0;o<e.length;o++){var n=e[o];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,f(n.key),n)}}function f(t){var e=function(t,e){if("object"!=r(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var n=o.call(t,e);if("object"!=r(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==r(e)?e:String(e)}function d(t,e,o){return e=s(e),function(t,e){if(e&&("object"===r(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,o||[],s(t).constructor):e.apply(t,o))}function s(t){return(s=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function b(t,e){return(b=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var y=function(t){function e(){var t;return p(this,e),(t=d(this,e,arguments)).LISTITEM_BG=a.LISTITEM_BG,t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&b(t,e)}(e,t),function(t,e,o){e&&l(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(e,[{key:"moreClick",value:function(){this.$skip(this.jumpContent,this.jumpType,{authorize:this.authorize})}},{key:"itemClick",value:function(t){this.$skip(t.jumpContent,t.jumpType,{authorize:t.authorize})}}]),e}(u.default);(0,i.__decorate)([(0,c.Prop)({required:!0,default:[]})],y.prototype,"list",void 0),(0,i.__decorate)([(0,c.Prop)({required:!0})],y.prototype,"title",void 0),(0,i.__decorate)([(0,c.Prop)({default:0})],y.prototype,"authorize",void 0),(0,i.__decorate)([(0,c.Prop)({default:0})],y.prototype,"more",void 0),(0,i.__decorate)([(0,c.Prop)({default:"更多"})],y.prototype,"moreName",void 0),(0,i.__decorate)([(0,c.Prop)()],y.prototype,"jumpContent",void 0),(0,i.__decorate)([(0,c.Prop)()],y.prototype,"jumpType",void 0),y=(0,i.__decorate)([(0,c.Component)({components:{Title:function(){n.e("packageATP/templates/common/Title").then(function(){return resolve(n("543c"))}.bind(null,n)).catch(n.oe)}}})],y),o.default=y},e109:function(t,e,o){o.r(e);var n=o("dd79"),r=o.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){o.d(e,t,(function(){return n[t]}))}(i);e.default=r.a},e58f:function(t,e,o){o.d(e,"b",(function(){return n})),o.d(e,"c",(function(){return r})),o.d(e,"a",(function(){}));var n=function(){var t=this,e=(t.$createElement,t._self._c,t.list.length),o=e>0?t.__map(t.list,(function(e,o){return{$orig:t.__get_orig(e),g1:e.extend&&e.extend.contentTagList&&e.extend.contentTagList.length>0}})):null;t.$mp.data=Object.assign({},{$root:{g0:e,l0:o}})},r=[]}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageATP/templates/ShowHorizontal-create-component",{"packageATP/templates/ShowHorizontal-create-component":function(t,e,o){o("543d").createComponent(o("cb56"))}},[["packageATP/templates/ShowHorizontal-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageATP/templates/ShowHorizontal.js'});require("packageATP/templates/ShowHorizontal.js");$gwx6_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_14 || [];
function gz$gwx6_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-6eb41b62'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^moreClick']],[[4],[[5],[[4],[[5],[1,'moreClick']]]]]]]]])
Z([[7],[3,'more']])
Z([[7],[3,'moreName']])
Z([[7],[3,'title']])
Z([3,'5f18e823-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_14=true;
var x=['./packageATP/templates/ShowVertical.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_14_1()
var f3E=_mz(z,'title',['bind:__l',0,'bind:moreClick',1,'class',1,'data-event-opts',2,'more',3,'moreName',4,'title',5,'vueId',6],[],e,s,gg)
_(r,f3E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/templates/ShowVertical.wxml'] = [$gwx6_XC_14, './packageATP/templates/ShowVertical.wxml'];else __wxAppCode__['packageATP/templates/ShowVertical.wxml'] = $gwx6_XC_14( './packageATP/templates/ShowVertical.wxml' );
	;__wxRoute = "packageATP/templates/ShowVertical";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/templates/ShowVertical.js";define("packageATP/templates/ShowVertical.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/templates/ShowVertical"],{"0ec9":function(t,e,o){},"24ba":function(t,e,o){o.r(e);var r=o("b23c7"),n=o("d13c");for(var i in n)["default"].indexOf(i)<0&&function(t){o.d(e,t,(function(){return n[t]}))}(i);o("756f");var c=o("f0c5"),u=Object(c.a)(n.default,r.b,r.c,!1,null,"6eb41b62",null,!1,r.a,void 0);e.default=u.exports},"440f":function(e,o,r){function n(e){return(n="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var i=r("9ab4"),c=function(t){return t&&t.__esModule?t:{default:t}}(r("66fd")),u=r("60a3"),a=r("0b42");function f(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function p(t,e){for(var o=0;o<e.length;o++){var r=e[o];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,l(r.key),r)}}function l(t){var e=function(t,e){if("object"!=n(t)||!t)return t;var o=t[Symbol.toPrimitive];if(void 0!==o){var r=o.call(t,e);if("object"!=n(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==n(e)?e:String(e)}function d(t,e,o){return e=s(e),function(t,e){if(e&&("object"===n(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,o||[],s(t).constructor):e.apply(t,o))}function s(t){return(s=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function b(t,e){return(b=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var y=function(t){function e(){var t;return f(this,e),(t=d(this,e,arguments)).LISTITEM_BG=a.LISTITEM_BG,t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&b(t,e)}(e,t),function(t,e,o){e&&p(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(e,[{key:"moreClick",value:function(){this.$skip(this.jumpContent,this.jumpType,{authorize:this.authorize})}},{key:"itemClick",value:function(t){this.$skip(t.jumpContent,t.jumpType,{authorize:t.authorize})}}]),e}(c.default);(0,i.__decorate)([(0,u.Prop)({required:!0,default:[]})],y.prototype,"list",void 0),(0,i.__decorate)([(0,u.Prop)({required:!0})],y.prototype,"title",void 0),(0,i.__decorate)([(0,u.Prop)({default:0})],y.prototype,"authorize",void 0),(0,i.__decorate)([(0,u.Prop)({default:0})],y.prototype,"more",void 0),(0,i.__decorate)([(0,u.Prop)({default:"更多"})],y.prototype,"moreName",void 0),(0,i.__decorate)([(0,u.Prop)()],y.prototype,"jumpContent",void 0),(0,i.__decorate)([(0,u.Prop)()],y.prototype,"jumpType",void 0),y=(0,i.__decorate)([(0,u.Component)({components:{Title:function(){r.e("packageATP/templates/common/Title").then(function(){return resolve(r("543c"))}.bind(null,r)).catch(r.oe)}}})],y),o.default=y},"756f":function(t,e,o){var r=o("0ec9");o.n(r).a},b23c7:function(t,e,o){o.d(e,"b",(function(){return r})),o.d(e,"c",(function(){return n})),o.d(e,"a",(function(){}));var r=function(){var t=this,e=(t.$createElement,t._self._c,t.list.length);t.$mp.data=Object.assign({},{$root:{g0:e}})},n=[]},d13c:function(t,e,o){o.r(e);var r=o("440f"),n=o.n(r);for(var i in r)["default"].indexOf(i)<0&&function(t){o.d(e,t,(function(){return r[t]}))}(i);e.default=n.a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageATP/templates/ShowVertical-create-component",{"packageATP/templates/ShowVertical-create-component":function(t,e,o){o("543d").createComponent(o("24ba"))}},[["packageATP/templates/ShowVertical-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageATP/templates/ShowVertical.js'});require("packageATP/templates/ShowVertical.js");$gwx6_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_15 || [];
function gz$gwx6_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'video-container data-v-695ec69c'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-695ec69c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^moreClick']],[[4],[[5],[[4],[[5],[1,'moreClick']]]]]]]]])
Z([[7],[3,'more']])
Z([[7],[3,'moreName']])
Z([[7],[3,'title']])
Z([3,'51452a6b-1'])
Z([3,'__i0__'])
Z([3,'item'])
Z([[7],[3,'list']])
Z([3,'title'])
Z(z[2])
Z([3,'video data-v-695ec69c'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'playVideo']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'list']],[1,'title']],[[6],[[7],[3,'item']],[3,'title']]]]]]]]]]]]]]]])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'background-image:'],[[2,'+'],[[2,'+'],[1,'url('],[[6],[[7],[3,'item']],[3,'thumbnail']]],[1,')']]],[1,';']],[[2,'+'],[[2,'+'],[1,'background-size:'],[1,'100% 100%']],[1,';']]])
Z([[6],[[6],[[7],[3,'item']],[3,'extend']],[3,'videoName']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_15=true;
var x=['./packageATP/templates/Video.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_15_1()
var h5E=_n('view')
_rz(z,h5E,'class',0,e,s,gg)
var o6E=_mz(z,'title',['bind:__l',1,'bind:moreClick',1,'class',2,'data-event-opts',3,'more',4,'moreName',5,'title',6,'vueId',7],[],e,s,gg)
_(h5E,o6E)
var c7E=_v()
_(h5E,c7E)
var o8E=function(a0E,l9E,tAF,gg){
var bCF=_mz(z,'view',['bindtap',13,'class',1,'data-event-opts',2,'style',3],[],a0E,l9E,gg)
var oDF=_v()
_(bCF,oDF)
if(_oz(z,17,a0E,l9E,gg)){oDF.wxVkey=1
}
oDF.wxXCkey=1
_(tAF,bCF)
return tAF
}
c7E.wxXCkey=2
_2z(z,11,o8E,e,s,gg,c7E,'item','__i0__','title')
_(r,h5E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/templates/Video.wxml'] = [$gwx6_XC_15, './packageATP/templates/Video.wxml'];else __wxAppCode__['packageATP/templates/Video.wxml'] = $gwx6_XC_15( './packageATP/templates/Video.wxml' );
	;__wxRoute = "packageATP/templates/Video";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/templates/Video.js";define("packageATP/templates/Video.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/templates/Video"],{"590c4":function(t,e,r){r.d(e,"b",(function(){return n})),r.d(e,"c",(function(){return o})),r.d(e,"a",(function(){}));var n=function(){this.$createElement,this._self._c},o=[]},"6be3":function(e,r,n){function o(e){return(o="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var i=n("9ab4"),a=function(t){return t&&t.__esModule?t:{default:t}}(n("66fd")),c=n("60a3"),u=n("0b42");function f(){
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */f=function(){return e};var t,e={},r=Object.prototype,n=r.hasOwnProperty,i=Object.defineProperty||function(t,e,r){t[e]=r.value},a="function"==typeof Symbol?Symbol:{},c=a.iterator||"@@iterator",u=a.asyncIterator||"@@asyncIterator",l=a.toStringTag||"@@toStringTag";function p(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{p({},"")}catch(t){p=function(t,e,r){return t[e]=r}}function s(t,e,r,n){var o=e&&e.prototype instanceof b?e:b,a=Object.create(o.prototype),c=new A(n||[]);return i(a,"_invoke",{value:E(t,r,c)}),a}function h(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}e.wrap=s;var d="suspendedStart",y="executing",v="completed",m={};function b(){}function g(){}function w(){}var _={};p(_,c,(function(){return this}));var P=Object.getPrototypeOf,O=P&&P(P(N([])));O&&O!==r&&n.call(O,c)&&(_=O);var j=w.prototype=b.prototype=Object.create(_);function x(t){["next","throw","return"].forEach((function(e){p(t,e,(function(t){return this._invoke(e,t)}))}))}function L(t,e){function r(i,a,c,u){var f=h(t[i],t,a);if("throw"!==f.type){var l=f.arg,p=l.value;return p&&"object"==o(p)&&n.call(p,"__await")?e.resolve(p.__await).then((function(t){r("next",t,c,u)}),(function(t){r("throw",t,c,u)})):e.resolve(p).then((function(t){l.value=t,c(l)}),(function(t){return r("throw",t,c,u)}))}u(f.arg)}var a;i(this,"_invoke",{value:function(t,n){function o(){return new e((function(e,o){r(t,n,e,o)}))}return a=a?a.then(o,o):o()}})}function E(e,r,n){var o=d;return function(i,a){if(o===y)throw new Error("Generator is already running");if(o===v){if("throw"===i)throw a;return{value:t,done:!0}}for(n.method=i,n.arg=a;;){var c=n.delegate;if(c){var u=k(c,n);if(u){if(u===m)continue;return u}}if("next"===n.method)n.sent=n._sent=n.arg;else if("throw"===n.method){if(o===d)throw o=v,n.arg;n.dispatchException(n.arg)}else"return"===n.method&&n.abrupt("return",n.arg);o=y;var f=h(e,r,n);if("normal"===f.type){if(o=n.done?v:"suspendedYield",f.arg===m)continue;return{value:f.arg,done:n.done}}"throw"===f.type&&(o=v,n.method="throw",n.arg=f.arg)}}}function k(e,r){var n=r.method,o=e.iterator[n];if(o===t)return r.delegate=null,"throw"===n&&e.iterator.return&&(r.method="return",r.arg=t,k(e,r),"throw"===r.method)||"return"!==n&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+n+"' method")),m;var i=h(o,e.iterator,r.arg);if("throw"===i.type)return r.method="throw",r.arg=i.arg,r.delegate=null,m;var a=i.arg;return a?a.done?(r[e.resultName]=a.value,r.next=e.nextLoc,"return"!==r.method&&(r.method="next",r.arg=t),r.delegate=null,m):a:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,m)}function T(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function S(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function A(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(T,this),this.reset(!0)}function N(e){if(e||""===e){var r=e[c];if(r)return r.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var i=-1,a=function r(){for(;++i<e.length;)if(n.call(e,i))return r.value=e[i],r.done=!1,r;return r.value=t,r.done=!0,r};return a.next=a}}throw new TypeError(o(e)+" is not iterable")}return g.prototype=w,i(j,"constructor",{value:w,configurable:!0}),i(w,"constructor",{value:g,configurable:!0}),g.displayName=p(w,l,"GeneratorFunction"),e.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===g||"GeneratorFunction"===(e.displayName||e.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,w):(t.__proto__=w,p(t,l,"GeneratorFunction")),t.prototype=Object.create(j),t},e.awrap=function(t){return{__await:t}},x(L.prototype),p(L.prototype,u,(function(){return this})),e.AsyncIterator=L,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new L(s(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},x(j),p(j,l,"Generator"),p(j,c,(function(){return this})),p(j,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=N,A.prototype={constructor:A,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(S),!e)for(var r in this)"t"===r.charAt(0)&&n.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=t)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var r=this;function o(n,o){return c.type="throw",c.arg=e,r.next=n,o&&(r.method="next",r.arg=t),!!o}for(var i=this.tryEntries.length-1;i>=0;--i){var a=this.tryEntries[i],c=a.completion;if("root"===a.tryLoc)return o("end");if(a.tryLoc<=this.prev){var u=n.call(a,"catchLoc"),f=n.call(a,"finallyLoc");if(u&&f){if(this.prev<a.catchLoc)return o(a.catchLoc,!0);if(this.prev<a.finallyLoc)return o(a.finallyLoc)}else if(u){if(this.prev<a.catchLoc)return o(a.catchLoc,!0)}else{if(!f)throw new Error("try statement without catch or finally");if(this.prev<a.finallyLoc)return o(a.finallyLoc)}}}},abrupt:function(t,e){for(var r=this.tryEntries.length-1;r>=0;--r){var o=this.tryEntries[r];if(o.tryLoc<=this.prev&&n.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=e,i?(this.method="next",this.next=i.finallyLoc,m):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),m},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),S(r),m}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;S(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(e,r,n){return this.delegate={iterator:N(e),resultName:r,nextLoc:n},"next"===this.method&&(this.arg=t),m}},e}function l(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function p(t,e){for(var r=0;r<e.length;r++){var n=e[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(t,s(n.key),n)}}function s(t){var e=function(t,e){if("object"!=o(t)||!t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var n=r.call(t,e);if("object"!=o(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"==o(e)?e:String(e)}function h(t,e,r){return e=d(e),function(t,e){if(e&&("object"===o(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return function(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}(t)}(t,function(){try{var t=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){}return!!t}()?Reflect.construct(e,r||[],d(t).constructor):e.apply(t,r))}function d(t){return(d=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function y(t,e){return(y=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t})(t,e)}var v=function(t){function e(){var t;return l(this,e),(t=h(this,e,arguments)).PLAY=u.PLAY,t}return function(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&y(t,e)}(e,t),function(t,e,r){e&&p(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1})}(e,[{key:"mounted",value:function(){return(0,i.__awaiter)(this,void 0,void 0,f().mark((function t(){return f().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,this.$nextTick();case 2:case"end":return t.stop()}}),t,this)})))}},{key:"moreClick",value:function(){this.$skip(this.jumpContent,this.jumpType,{authorize:this.authorize})}},{key:"playVideo",value:function(t){this.$skip("/packagePages/VideoPage/VideoPage?videoUrl=".concat(t.extend.video.videoUrl,"&cover=").concat(t.thumbnail),"inside_mini")}}]),e}(a.default);(0,i.__decorate)([(0,c.Prop)({required:!0,default:[]})],v.prototype,"list",void 0),(0,i.__decorate)([(0,c.Prop)({required:!0})],v.prototype,"title",void 0),(0,i.__decorate)([(0,c.Prop)({default:0})],v.prototype,"authorize",void 0),(0,i.__decorate)([(0,c.Prop)({default:0})],v.prototype,"more",void 0),(0,i.__decorate)([(0,c.Prop)({default:"更多"})],v.prototype,"moreName",void 0),(0,i.__decorate)([(0,c.Prop)()],v.prototype,"jumpContent",void 0),(0,i.__decorate)([(0,c.Prop)()],v.prototype,"jumpType",void 0),v=(0,i.__decorate)([(0,c.Component)({components:{Title:function(){n.e("packageATP/templates/common/Title").then(function(){return resolve(n("543c"))}.bind(null,n)).catch(n.oe)}}})],v),r.default=v},"7fae":function(t,e,r){},bac6:function(t,e,r){r.r(e);var n=r("590c4"),o=r("f951");for(var i in o)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return o[t]}))}(i);r("e4f6");var a=r("f0c5"),c=Object(a.a)(o.default,n.b,n.c,!1,null,"695ec69c",null,!1,n.a,void 0);e.default=c.exports},e4f6:function(t,e,r){var n=r("7fae");r.n(n).a},f951:function(t,e,r){r.r(e);var n=r("6be3"),o=r.n(n);for(var i in n)["default"].indexOf(i)<0&&function(t){r.d(e,t,(function(){return n[t]}))}(i);e.default=o.a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageATP/templates/Video-create-component",{"packageATP/templates/Video-create-component":function(t,e,r){r("543d").createComponent(r("bac6"))}},[["packageATP/templates/Video-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageATP/templates/Video.js'});require("packageATP/templates/Video.js");$gwx6_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_16 || [];
function gz$gwx6_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'more']])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-2e46d56d'])
Z([3,'#999'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'moreClick']]]]]]]]])
Z([[7],[3,'moreName']])
Z(z[4])
Z([3,'left'])
Z([3,'26'])
Z([3,'arrow-right'])
Z([3,'20'])
Z([3,'3d3b4562-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_16=true;
var x=['./packageATP/templates/common/Title.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_16_1()
var oFF=_v()
_(r,oFF)
if(_oz(z,0,e,s,gg)){oFF.wxVkey=1
var fGF=_mz(z,'u-icon',['bind:__l',1,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'label',5,'labelColor',6,'labelPos',7,'labelSize',8,'name',9,'size',10,'vueId',11],[],e,s,gg)
_(oFF,fGF)
}
oFF.wxXCkey=1
oFF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageATP/templates/common/Title.wxml'] = [$gwx6_XC_16, './packageATP/templates/common/Title.wxml'];else __wxAppCode__['packageATP/templates/common/Title.wxml'] = $gwx6_XC_16( './packageATP/templates/common/Title.wxml' );
	;__wxRoute = "packageATP/templates/common/Title";__wxRouteBegin = true;__wxAppCurrentFile__="packageATP/templates/common/Title.js";define("packageATP/templates/common/Title.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof");(global.webpackJsonp=global.webpackJsonp||[]).push([["packageATP/templates/common/Title"],{"0d13":function(e,t,n){var o=n("e203");n.n(o).a},"34e0":function(t,n,o){function r(t){return(r="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)})(t)}Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var c=o("9ab4"),i=o("60a3");function u(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function a(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,f(o.key),o)}}function f(e){var t=function(e,t){if("object"!=r(e)||!e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var o=n.call(e,t);if("object"!=r(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"==r(t)?t:String(t)}function l(e,t,n){return t=p(t),function(e,t){if(t&&("object"===r(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,function(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return!!e}()?Reflect.construct(t,n||[],p(e).constructor):t.apply(e,n))}function p(e){return(p=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function b(e,t){return(b=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}var d=function(e){function t(){return u(this,t),l(this,t,arguments)}return function(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&b(e,t)}(t,e),function(e,t,n){t&&a(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1})}(t,[{key:"moreClick",value:function(){}}]),t}(i.Vue);(0,c.__decorate)([(0,i.Prop)({required:!0})],d.prototype,"title",void 0),(0,c.__decorate)([(0,i.Prop)({default:!1})],d.prototype,"more",void 0),(0,c.__decorate)([(0,i.Prop)({default:"更多"})],d.prototype,"moreName",void 0),(0,c.__decorate)([(0,i.Emit)()],d.prototype,"moreClick",null),d=(0,c.__decorate)([i.Component],d),n.default=d},"543c":function(e,t,n){n.r(t);var o=n("8c35"),r=n("f93b");for(var c in r)["default"].indexOf(c)<0&&function(e){n.d(t,e,(function(){return r[e]}))}(c);n("0d13");var i=n("f0c5"),u=Object(i.a)(r.default,o.b,o.c,!1,null,"2e46d56d",null,!1,o.a,void 0);t.default=u.exports},"8c35":function(e,t,n){n.d(t,"b",(function(){return r})),n.d(t,"c",(function(){return c})),n.d(t,"a",(function(){return o}));var o={uIcon:function(){return n.e("node-modules/uview-ui/components/u-icon/u-icon").then(n.bind(null,"f86b"))}},r=function(){this.$createElement,this._self._c},c=[]},e203:function(e,t,n){},f93b:function(e,t,n){n.r(t);var o=n("34e0"),r=n.n(o);for(var c in o)["default"].indexOf(c)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(c);t.default=r.a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["packageATP/templates/common/Title-create-component",{"packageATP/templates/common/Title-create-component":function(e,t,n){n("543d").createComponent(n("543c"))}},[["packageATP/templates/common/Title-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'packageATP/templates/common/Title.js'});require("packageATP/templates/common/Title.js");