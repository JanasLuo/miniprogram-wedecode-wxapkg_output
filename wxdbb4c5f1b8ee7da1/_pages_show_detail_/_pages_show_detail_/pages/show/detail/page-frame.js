var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/show/detail/components/announcement/index.json'] = {"component":true,"usingComponents":{"real-name-modal":"/pages/show/detail/components/realNameModal/index"}};
		__wxAppCode__['pages/show/detail/components/assemble-button/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/bomb/AnimatedCard/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/bomb/FlipUnitContainer/index.json'] = {"component":true,"usingComponents":{"static-card":"../StaticCard/index","animated-card":"../AnimatedCard/index"}};
		__wxAppCode__['pages/show/detail/components/bomb/StaticCard/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/bomb/index.json'] = {"component":true,"usingComponents":{"flip-unit":"./FlipUnitContainer/index"}};
		__wxAppCode__['pages/show/detail/components/category/basic-info/index.json'] = {"component":true,"usingComponents":{"license-info-icon":"/pages/show/detail/components/new/license-info-icon/index"}};
		__wxAppCode__['pages/show/detail/components/category/comment/comment-tips/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/category/comment/index.json'] = {"component":true,"usingComponents":{"comment-tips":"./comment-tips/index"}};
		__wxAppCode__['pages/show/detail/components/category/discount/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/category/group-buying/index.json'] = {"component":true,"usingComponents":{"item":"./item/index","popup":"../../popup/index"}};
		__wxAppCode__['pages/show/detail/components/category/group-buying/item/index.json'] = {"usingComponents":{"group-purchase-count-down":"/pages/show/components/group-purchase-count-down/index"},"component":true};
		__wxAppCode__['pages/show/detail/components/category/service-title/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/category/show-adress/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/category/tool-tip/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/comment-item/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/comment-score-card/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/coupon-item/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/date-card/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/discount-detail/index.json'] = {"component":true,"usingComponents":{"coupon-item":"../coupon-item/index"}};
		__wxAppCode__['pages/show/detail/components/discount-information/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/fans-bomb/index.json'] = {"component":true,"usingComponents":{"remind-modal":"/pages/show/components/remind-modal/index","timer":"../fans-timer/index"}};
		__wxAppCode__['pages/show/detail/components/fans-timer/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/fill-info/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/fold-card/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/fold-mask/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/group-buying/index.json'] = {"component":true,"usingComponents":{"item":"./item/index","popup":"../popup/index"}};
		__wxAppCode__['pages/show/detail/components/group-buying/item/index.json'] = {"usingComponents":{"group-purchase-count-down":"/pages/show/components/group-purchase-count-down/index"},"component":true};
		__wxAppCode__['pages/show/detail/components/header-info/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/home/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/index-tab/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/kugou-music/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/light/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/loading/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/basic-info/index.json'] = {"component":true,"usingComponents":{"license-info-icon":"../license-info-icon/index"}};
		__wxAppCode__['pages/show/detail/components/new/buy-instruction/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/comment-tips/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/comment/index.json'] = {"component":true,"usingComponents":{"comment-tips":"../comment-tips/index"}};
		__wxAppCode__['pages/show/detail/components/new/discount/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/grab-ticket/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/license-info-icon/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/olddiscount/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/pre-sale/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/privilege/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/show-adress/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/show-time/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/want-to-see/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/new/wonderful-scene/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/npc-list/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/popup/index.json'] = {"component":true,"usingComponents":{"v-mask":"../../../components/v-mask/index"}};
		__wxAppCode__['pages/show/detail/components/prior-button/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/project-collect-button/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/realNameModal/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/remind-modal-with-price/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/reminder-public-modal/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/reminder-public/index.json'] = {"component":true,"usingComponents":{"flip-unit":"../bomb/FlipUnitContainer/index"}};
		__wxAppCode__['pages/show/detail/components/see-label/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/session-list/index.json'] = {"component":true,"usingComponents":{"v-mask":"../../../components/v-mask/index"}};
		__wxAppCode__['pages/show/detail/components/share-modal/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/show-list-modal/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/tip-to-comment/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/venue-address/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/video-list/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/willsell-noremind-btn/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/components/willsell-remind-btn/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/detail/index.json'] = {"navigationStyle":"custom","navigationBarTextStyle":"white","usingComponents":{"session-list":"./components/session-list/index","loading":"./components/loading/index","discount-information":"./components/discount-information/index","discount-detail":"./components/discount-detail/index","service-detail":"/pages/show/components/service-detail/index","light":"./components/light/index","show-rich-text":"/pages/show/components/show-rich-text/index","fill-info":"./components/fill-info/index","header-info":"./components/header-info/index","venue-address":"./components/venue-address/index","remind-modal":"/pages/show/components/remind-modal/index","willsell-noremind-btn":"./components/willsell-noremind-btn/index","willsell-remind-btn":"./components/willsell-remind-btn/index","compose-button":"/pages/show/components/compose-button/index","prior-button":"./components/prior-button/index","remind-modal-with-price":"./components/remind-modal-with-price/index","video-list":"./components/video-list/index","anchor":"/pages/show/components/anchor/index","bomb":"./components/bomb/index","fold-mask":"./components/fold-mask/index","recommand-for-u":"/pages/show/components/recommand-for-u/index","assemble-button":"./components/assemble-button/index","reminder-public":"./components/reminder-public/index","reminder-public-modal":"./components/reminder-public-modal/index","home":"./components/home/index","err-page":"../components/err-page/index","share-modal":"./components/share-modal/index","login-button":"../components/login-button/index","crowded-toast":"../components/crowded-toast/index","getphone-button":"../components/getphone-button/index","delay-modal":"/pages/show/components/delay-modal/index","see-label":"./components/see-label/index","delay-notice":"/pages/show/components/delay-notice/index","announcement":"./components/announcement/index","goods-list":"/pages/show/components/goods-list/index","kugou-music":"./components/kugou-music/index","comment-score-card":"./components/comment-score-card/index","comment-item":"./components/comment-item/index","customnavigation":"../../../components/navigation/index","tip-to-comment":"./components/tip-to-comment/index","show-list-modal":"./components/show-list-modal/index","npc-list":"./components/npc-list/index","fold-card":"./components/fold-card/index","index-tab":"./components/index-tab/index","project-collect-button":"/pages/show/detail/components/project-collect-button/index","wonderful-scene":"/pages/show/detail/components/new/wonderful-scene/index","basic-info":"/pages/show/detail/components/new/basic-info/index","discount":"/pages/show/detail/components/new/discount/index","olddiscount":"/pages/show/detail/components/new/olddiscount/index","show-time":"/pages/show/detail/components/new/show-time/index","show-adress":"/pages/show/detail/components/new/show-adress/index","service-title":"/pages/show/components/service-title/index","grab-ticket":"/pages/show/detail/components/new/grab-ticket/index","privilege":"/pages/show/detail/components/new/privilege/index","pre-sale":"/pages/show/detail/components/new/pre-sale/index","comment":"/pages/show/detail/components/new/comment/index","buy-instruction":"/pages/show/detail/components/new/buy-instruction/index","want-to-see":"/pages/show/detail/components/new/want-to-see/index","group-buying":"/pages/show/detail/components/group-buying/index"},"navigationBarTitleText":"演出详情"};
		__wxAppCode__['pages/show/detail/license-info-page/index.json'] = {"navigationBarTitleText":"证照信息详情","usingComponents":{}};
		__wxAppCode__['pages/show/detail/ticket-strategy/index.json'] = {"navigationBarTextStyle":"black","usingComponents":{"remind-modal":"/pages/show/components/remind-modal/index","popup-address":"/pages/show/components/popup-address/index","popup-realname":"/pages/show/components/popup-realname/index","popup-buyer-info":"/pages/show/components/popup-buyer-info/index"},"navigationBarTitleText":"抢票攻略"};
		__wxAppCode__['pages/show/detail/v2/index.json'] = {"navigationStyle":"custom","navigationBarTextStyle":"white","usingComponents":{"loading":"../components/loading/index","discount-information":"../components/discount-information/index","discount-detail":"../components/discount-detail/index","service-detail":"/pages/show/components/service-detail/index","light":"../components/light/index","show-rich-text":"/pages/show/components/show-rich-text/index","fill-info":"../components/fill-info/index","header-info":"../components/header-info/index","venue-address":"../components/venue-address/index","remind-modal":"/pages/show/components/remind-modal/index","willsell-noremind-btn":"../components/willsell-noremind-btn/index","willsell-remind-btn":"../components/willsell-remind-btn/index","compose-button":"/pages/show/components/compose-button/index","prior-button":"../components/prior-button/index","remind-modal-with-price":"../components/remind-modal-with-price/index","video-list":"../components/video-list/index","anchor":"/pages/show/components/anchor/index","bomb":"../components/bomb/index","fold-mask":"../components/fold-mask/index","fans-bomb":"../components/fans-bomb/index","recommand-for-u":"/pages/show/components/recommand-for-u/index","assemble-button":"../components/assemble-button/index","reminder-public":"../components/reminder-public/index","reminder-public-modal":"../components/reminder-public-modal/index","home":"../components/home/index","err-page":"../../components/err-page/index","share-modal":"../components/share-modal/index","login-button":"../../components/login-button/index","crowded-toast":"../../components/crowded-toast/index","getphone-button":"../../components/getphone-button/index","delay-modal":"/pages/show/components/delay-modal/index","see-label":"../components/see-label/index","delay-notice":"/pages/show/components/delay-notice/index","announcement":"../components/announcement/index","goods-list":"/pages/show/components/goods-list/index","kugou-music":"../components/kugou-music/index","comment-score-card":"../components/comment-score-card/index","comment-item":"../components/comment-item/index","customnavigation":"../../../../components/navigation/index","tip-to-comment":"../components/tip-to-comment/index","show-list-modal":"../components/show-list-modal/index","npc-list":"../components/npc-list/index","fold-card":"../components/fold-card/index","index-tab":"../components/index-tab/index","project-collect-button":"/pages/show/detail/components/project-collect-button/index","wonderful-scene":"/pages/show/detail/components/new/wonderful-scene/index","basic-info":"/pages/show/detail/components/new/basic-info/index","category-basic-info":"/pages/show/detail/components/category/basic-info/index","discount":"/pages/show/detail/components/new/discount/index","category-discount":"/pages/show/detail/components/category/discount/index","olddiscount":"/pages/show/detail/components/new/olddiscount/index","show-time":"/pages/show/detail/components/new/show-time/index","show-adress":"/pages/show/detail/components/new/show-adress/index","category-show-adress":"/pages/show/detail/components/category/show-adress/index","service-title":"/pages/show/components/service-title/index","category-service-title":"/pages/show/detail/components/category/service-title/index","grab-ticket":"/pages/show/detail/components/new/grab-ticket/index","privilege":"/pages/show/detail/components/new/privilege/index","pre-sale":"/pages/show/detail/components/new/pre-sale/index","comment":"/pages/show/detail/components/new/comment/index","category-comment":"/pages/show/detail/components/category/comment/index","buy-instruction":"/pages/show/detail/components/new/buy-instruction/index","want-to-see":"/pages/show/detail/components/new/want-to-see/index","group-buying":"/pages/show/detail/components/group-buying/index","category-group-buying":"/pages/show/detail/components/category/group-buying/index","date-card":"/pages/show/detail/components/date-card/index"},"navigationBarTitleText":"演出详情"};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/show/detail/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/show/detail/license-info-page/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/show/detail/ticket-strategy/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/show/detail/v2/index.wxml"]=["./footer.wxml",];var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16 || [];
function gz$gwx16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_1)return __WXML_GLOBAL__.ops_cached.$gwx16_1
__WXML_GLOBAL__.ops_cached.$gwx16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'_showMakeImageCanvas']]]])
Z([3,'width:0;height:0;overflow:hidden'])
Z([3,'make-image-canvas'])
Z([a,[3,'positon:absolute; top: -10000px; width:'],[[7],[3,'_makeImageCanvasWidth']],[3,'px;height:'],[[7],[3,'_makeImageCanvasHeight']],[3,'px']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_1);return __WXML_GLOBAL__.ops_cached.$gwx16_1
}
__WXML_GLOBAL__.ops_set.$gwx16=z;
__WXML_GLOBAL__.ops_init.$gwx16=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/show/detail/components/reminder-public-modal/tpl/image-maker/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'style',1,e,s,gg)
var oD=_mz(z,'canvas',['canvasId',2,'style',1],[],e,s,gg)
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/reminder-public-modal/tpl/image-maker/_index.wxml'] = [$gwx16, './pages/show/detail/components/reminder-public-modal/tpl/image-maker/_index.wxml'];else __wxAppCode__['pages/show/detail/components/reminder-public-modal/tpl/image-maker/_index.wxml'] = $gwx16( './pages/show/detail/components/reminder-public-modal/tpl/image-maker/_index.wxml' );
	;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/show/detail/template/_fbfg.wxss'))__COMMON_STYLESHEETS__['./pages/show/detail/template/_fbfg.wxss']=[".",[1],"fbfg{background-color:#fff;box-sizing:border-box;padding:",[0,30],";width:100%}\n.",[1],"fbfg-container{background-image:linear-gradient(-24deg,#f3f3f3 3%,#fcfcfc);border-radius:",[0,12],";padding-bottom:",[0,20],";width:",[0,690],"}\n.",[1],"fbfg-title{box-sizing:border-box;height:",[0,108],";-webkit-justify-content:space-between;justify-content:space-between;line-height:",[0,108],";padding:0 ",[0,30],";vertical-align:middle}\n.",[1],"fbfg-title,.",[1],"fbfg-title-left{display:-webkit-flex;display:flex}\n.",[1],"fbfg-title-left{-webkit-align-items:center;align-items:center;width:",[0,240],"}\n.",[1],"fbfg-title-img{height:",[0,36],";width:",[0,240],"}\n.",[1],"fbfg-title-right{color:#666;font-size:",[0,22],";margin-right:",[0,30],";position:relative}\n.",[1],"fbfg-title-right:after{border-color:#d0d0d0;border-style:solid;border-width:",[0,2]," ",[0,2]," 0 0;content:\x22 \x22;display:inline-block;height:",[0,12],";margin-top:",[0,-16],";position:absolute;right:",[0,-16],";top:60%;-webkit-transform:matrix(.71,.71,-.71,.71,0,0);transform:matrix(.71,.71,-.71,.71,0,0);width:",[0,12],"}\n.",[1],"fbfg-content-item{display:-webkit-flex;display:flex}\n.",[1],"fbfg-content-item-number{background:rgba(0,0,0,.8);border-radius:50%;color:#fff;font-size:",[0,22],";height:",[0,30],";line-height:",[0,30],";margin-left:",[0,30],";margin-top:",[0,6],";text-align:center;vertical-align:middle;width:",[0,30],"}\n.",[1],"fbfg-content-item-content-title{color:#111;font-size:",[0,32],";font-weight:500;height:",[0,44],";line-height:",[0,44],";text-align:left;vertical-align:middle}\n.",[1],"fbfg-content-item-content{margin-left:",[0,12],";padding-bottom:",[0,20],"}\n.",[1],"fbfg-content-item-content-content{color:#666;font-family:PingFangSC-Regular;font-size:",[0,26],";margin-top:",[0,6],"}\n.",[1],"fbfg-rule{border-top:",[0,2]," dotted #ccc;color:#f93a3c;font-family:PingFangSC-Regular;font-size:12px;height:",[0,80],";line-height:",[0,80],";text-align:center;vertical-align:middle;width:100%}\n.",[1],"xianfuxianqiang_qutianxie{color:#f93a3c;display:inline-block;position:relative}\n.",[1],"xianfuxianqiang_qutianxie::after{border-color:#f93a3c;border-style:solid;border-width:",[0,2]," ",[0,2]," 0 0;content:\x22 \x22;display:inline-block;height:",[0,12],";margin-top:",[0,-14],";position:absolute;right:",[0,-12],";top:80%;-webkit-transform:matrix(.71,.71,-.71,.71,0,0);transform:matrix(.71,.71,-.71,.71,0,0);width:",[0,12],"}\n",];
var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22components/double-feed/index\x22]{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n[is\x3d\x22pages/show/list/component/tab/index\x22]{box-sizing:border-box;-webkit-flex-shrink:0;flex-shrink:0;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/show/detail/app.wxss"})();;__wxAppCode__['pages/show/detail/components/reminder-public-modal/tpl/image-maker/_index.wxss'] = setCssToHead([],undefined,{path:"./pages/show/detail/components/reminder-public-modal/tpl/image-maker/_index.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/show/detail/');$gwx16_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_0 || [];
function gz$gwx16_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'config']])
Z([3,'announcement'])
Z([3,'announcement-wrap'])
Z([3,'announcement-header'])
Z([a,[[6],[[7],[3,'config']],[3,'title']]])
Z([3,'content-wrapper'])
Z([3,'handleScroll'])
Z([3,'announcement-main'])
Z([1,true])
Z([3,'richContent'])
Z([[6],[[7],[3,'config']],[3,'content']])
Z([[7],[3,'buttonDisable']])
Z([3,'image-wrapper'])
Z([3,'arrow-indicator'])
Z([3,'https://obj.pipi.cn/festatic/common/image/b3dee858b190aad474ca7601a3911609.png'])
Z([3,'close'])
Z([a,[3,'announcement-button '],[[2,'?:'],[[7],[3,'buttonDisable']],[1,'disabled'],[1,'']]])
Z([a,[[6],[[7],[3,'config']],[3,'buttonText']]])
Z([[7],[3,'showRealNameModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_0=true;
var x=['./pages/show/detail/components/announcement/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_0_1()
var cF=_v()
_(r,cF)
if(_oz(z,0,e,s,gg)){cF.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',1,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',2,e,s,gg)
var oJ=_n('view')
_rz(z,oJ,'class',3,e,s,gg)
var lK=_oz(z,4,e,s,gg)
_(oJ,lK)
_(cI,oJ)
var aL=_n('view')
_rz(z,aL,'class',5,e,s,gg)
var eN=_mz(z,'scroll-view',['bindscrolltolower',6,'class',1,'scrollY',2],[],e,s,gg)
var bO=_mz(z,'rich-text',['id',9,'nodes',1],[],e,s,gg)
_(eN,bO)
_(aL,eN)
var tM=_v()
_(aL,tM)
if(_oz(z,11,e,s,gg)){tM.wxVkey=1
var oP=_n('view')
_rz(z,oP,'class',12,e,s,gg)
var xQ=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(oP,xQ)
_(tM,oP)
}
tM.wxXCkey=1
_(cI,aL)
var oR=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var fS=_oz(z,17,e,s,gg)
_(oR,fS)
_(cI,oR)
_(oH,cI)
_(cF,oH)
}
var hG=_v()
_(r,hG)
if(_oz(z,18,e,s,gg)){hG.wxVkey=1
var cT=_n('real-name-modal')
_(hG,cT)
}
cF.wxXCkey=1
hG.wxXCkey=1
hG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/announcement/index.wxml'] = [$gwx16_XC_0, './pages/show/detail/components/announcement/index.wxml'];else __wxAppCode__['pages/show/detail/components/announcement/index.wxml'] = $gwx16_XC_0( './pages/show/detail/components/announcement/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/announcement/index.wxss'] = setCssToHead([".",[1],"announcement{-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.4);bottom:0;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;right:0;top:0;touch-action:none;z-index:1000}\n.",[1],"announcement .",[1],"announcement-wrap{background:#fff;border-radius:",[0,20],";margin:0 ",[0,60],";padding:",[0,40],";width:100%}\n.",[1],"announcement .",[1],"announcement-header{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-size:",[0,34],";font-weight:700;height:",[0,96],";-webkit-justify-content:center;justify-content:center}\n.",[1],"announcement .",[1],"announcement-main{max-height:",[0,620],";overflow-x:hidden;overflow-y:scroll;word-break:break-all}\n.",[1],"announcement .",[1],"content-wrapper{position:relative}\n.",[1],"announcement .",[1],"image-wrapper{background:linear-gradient(hsla(0,0%,100%,.4),#fff 50%);bottom:0;position:absolute;width:100%}\n.",[1],"announcement .",[1],"arrow-indicator{-webkit-animation:move 3s linear infinite alternate;animation:move 3s linear infinite alternate;display:-webkit-flex;display:flex;height:",[0,40],";margin:auto;text-align:center;-webkit-transform:rotateZ(90deg);transform:rotateZ(90deg);width:",[0,40],"}\n.",[1],"announcement .",[1],"announcement-button{-webkit-align-items:center;align-items:center;background-image:linear-gradient(137deg,#fa3a3d,#f03d37);border-radius:",[0,44],";color:#fff;display:-webkit-flex;display:flex;font-size:",[0,30],";font-weight:700;height:",[0,88],";-webkit-justify-content:center;justify-content:center;margin-top:",[0,40],";text-align:center}\n.",[1],"announcement .",[1],"announcement-button.",[1],"disabled{background:#ccc}\n@-webkit-keyframes move{0%{-webkit-transform:rotateZ(90deg) translate(0,0);transform:rotateZ(90deg) translate(0,0)}\n50%{-webkit-transform:rotateZ(90deg) translate(",[0,-12],",0);transform:rotateZ(90deg) translate(",[0,-12],",0)}\n100%{-webkit-transform:rotateZ(90deg) translate(0,0);transform:rotateZ(90deg) translate(0,0)}\n}@keyframes move{0%{-webkit-transform:rotateZ(90deg) translate(0,0);transform:rotateZ(90deg) translate(0,0)}\n50%{-webkit-transform:rotateZ(90deg) translate(",[0,-12],",0);transform:rotateZ(90deg) translate(",[0,-12],",0)}\n100%{-webkit-transform:rotateZ(90deg) translate(0,0);transform:rotateZ(90deg) translate(0,0)}\n}",],undefined,{path:"./pages/show/detail/components/announcement/index.wxss"});
}$gwx16_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_1 || [];
function gz$gwx16_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'assemble-button-container'])
Z([3,'pingtuan'])
Z([3,'aspectFit'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/pingtuan.png'])
Z([a,[[7],[3,'discount']]])
Z([3,'zheqi'])
Z(z[2])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/zheqi.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_1=true;
var x=['./pages/show/detail/components/assemble-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_1_1()
var oV=_n('view')
_rz(z,oV,'class',0,e,s,gg)
var cW=_mz(z,'image',['class',1,'mode',1,'src',2],[],e,s,gg)
_(oV,cW)
var oX=_oz(z,4,e,s,gg)
_(oV,oX)
var lY=_mz(z,'image',['class',5,'mode',1,'src',2],[],e,s,gg)
_(oV,lY)
_(r,oV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/assemble-button/index.wxml'] = [$gwx16_XC_1, './pages/show/detail/components/assemble-button/index.wxml'];else __wxAppCode__['pages/show/detail/components/assemble-button/index.wxml'] = $gwx16_XC_1( './pages/show/detail/components/assemble-button/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/assemble-button/index.wxss'] = setCssToHead([".",[1],"assemble-button-container{-webkit-align-items:center;align-items:center;background-image:linear-gradient(-137deg,#fbe4d0,#ebc4a0);color:#93533b!important;display:-webkit-flex;display:flex;font-family:Arial;font-size:",[0,44],"!important;font-weight:500;height:",[0,88],";-webkit-justify-content:center;justify-content:center;line-height:",[0,88],";text-align:center;vertical-align:middle}\n.",[1],"pingtuan{margin-right:",[0,4],"}\n.",[1],"pingtuan,.",[1],"zheqi{height:",[0,44],";position:relative;top:",[0,1],";width:",[0,60],"}\n.",[1],"zheqi{margin-left:",[0,4],"}\n",],undefined,{path:"./pages/show/detail/components/assemble-button/index.wxss"});
}$gwx16_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_2 || [];
function gz$gwx16_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'flipCard '],[[2,'?:'],[[2,'==='],[[7],[3,'animation']],[1,'fold']],[1,'fold'],[1,'unfold']]])
Z([3,'digit'])
Z([a,[[7],[3,'digit']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_2=true;
var x=['./pages/show/detail/components/bomb/AnimatedCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_2_1()
var t1=_n('view')
_rz(z,t1,'class',0,e,s,gg)
var e2=_n('text')
_rz(z,e2,'class',1,e,s,gg)
var b3=_oz(z,2,e,s,gg)
_(e2,b3)
_(t1,e2)
_(r,t1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/bomb/AnimatedCard/index.wxml'] = [$gwx16_XC_2, './pages/show/detail/components/bomb/AnimatedCard/index.wxml'];else __wxAppCode__['pages/show/detail/components/bomb/AnimatedCard/index.wxml'] = $gwx16_XC_2( './pages/show/detail/components/bomb/AnimatedCard/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/bomb/AnimatedCard/index.wxss'] = setCssToHead([".",[1],"flipCard{-webkit-backface-visibility:hidden;backface-visibility:hidden;border-radius:",[0,12],";box-sizing:border-box;display:-webkit-flex;display:flex;height:50%;-webkit-justify-content:center;justify-content:center;left:0;overflow:hidden;position:absolute;width:100%}\n.",[1],"flipCard .",[1],"digit{box-sizing:border-box;color:#fff;font-family:DIN-Regular,DINAlternate-Bold;font-size:",[0,72],"}\n.",[1],"flipCard.",[1],"unfold{-webkit-align-items:flex-start;align-items:flex-start;background-color:#ef4b4b;border-bottom-left-radius:",[0,12],";border-bottom-right-radius:",[0,12],";top:50%;-webkit-transform:rotateX(180deg);transform:rotateX(180deg);-webkit-transform-origin:50% 0;transform-origin:50% 0}\n.",[1],"flipCard.",[1],"unfold .",[1],"digit{-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"flipCard.",[1],"fold{-webkit-align-items:flex-end;align-items:flex-end;background-color:#ef4b4b;border-top-left-radius:",[0,12],";border-top-right-radius:",[0,12],";top:0;-webkit-transform:rotateX(0);transform:rotateX(0);-webkit-transform-origin:50% 100%;transform-origin:50% 100%}\n.",[1],"flipCard.",[1],"fold .",[1],"digit{-webkit-transform:translateY(50%);transform:translateY(50%)}\n.",[1],"fold{-webkit-animation:fold .6s cubic-bezier(.455,.03,.515,.955) 0s 1 normal forwards;animation:fold .6s cubic-bezier(.455,.03,.515,.955) 0s 1 normal forwards}\n.",[1],"fold,.",[1],"unfold{-webkit-transform-style:preserve-3d;transform-style:preserve-3d}\n.",[1],"unfold{-webkit-animation:unfold .6s cubic-bezier(.455,.03,.515,.955) 0s 1 normal forwards;animation:unfold .6s cubic-bezier(.455,.03,.515,.955) 0s 1 normal forwards}\n@-webkit-keyframes fold{0%{-webkit-transform:rotateX(0);transform:rotateX(0)}\n100%{-webkit-transform:rotateX(-180deg);transform:rotateX(-180deg)}\n}@keyframes fold{0%{-webkit-transform:rotateX(0);transform:rotateX(0)}\n100%{-webkit-transform:rotateX(-180deg);transform:rotateX(-180deg)}\n}@-webkit-keyframes unfold{0%{-webkit-transform:rotateX(180deg);transform:rotateX(180deg)}\n100%{-webkit-transform:rotateX(0);transform:rotateX(0)}\n}@keyframes unfold{0%{-webkit-transform:rotateX(180deg);transform:rotateX(180deg)}\n100%{-webkit-transform:rotateX(0);transform:rotateX(0)}\n}",],undefined,{path:"./pages/show/detail/components/bomb/AnimatedCard/index.wxss"});
}$gwx16_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_3 || [];
function gz$gwx16_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'flipUnitContainer my-class'])
Z([[7],[3,'currentDigit']])
Z([3,'upperCard'])
Z([[7],[3,'previousDigit']])
Z([3,'lowerCard'])
Z([[7],[3,'animation1']])
Z([[7],[3,'digit1']])
Z([[7],[3,'animation2']])
Z([[7],[3,'digit2']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_3=true;
var x=['./pages/show/detail/components/bomb/FlipUnitContainer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_3_1()
var x5=_n('view')
_rz(z,x5,'class',0,e,s,gg)
var o6=_mz(z,'static-card',['digit',1,'position',1],[],e,s,gg)
_(x5,o6)
var f7=_mz(z,'static-card',['digit',3,'position',1],[],e,s,gg)
_(x5,f7)
var c8=_mz(z,'animated-card',['animation',5,'digit',1],[],e,s,gg)
_(x5,c8)
var h9=_mz(z,'animated-card',['animation',7,'digit',1],[],e,s,gg)
_(x5,h9)
_(r,x5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/bomb/FlipUnitContainer/index.wxml'] = [$gwx16_XC_3, './pages/show/detail/components/bomb/FlipUnitContainer/index.wxml'];else __wxAppCode__['pages/show/detail/components/bomb/FlipUnitContainer/index.wxml'] = $gwx16_XC_3( './pages/show/detail/components/bomb/FlipUnitContainer/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/bomb/FlipUnitContainer/index.wxss'] = setCssToHead([".",[1],"flipUnitContainer{background-color:#ef4b4b;border-radius:",[0,6],";box-shadow:",[0,0]," ",[0,8]," ",[0,8]," ",[0,-8]," grey;box-sizing:border-box;display:block;height:",[0,120],";left:-50%;-webkit-perspective:",[0,200],";perspective:",[0,200],";-webkit-perspective-origin:50% 50%;perspective-origin:50% 50%;position:relative;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:top;transform-origin:top;width:",[0,120],"}\n",],undefined,{path:"./pages/show/detail/components/bomb/FlipUnitContainer/index.wxss"});
}$gwx16_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_4 || [];
function gz$gwx16_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'==='],[[7],[3,'position']],[1,'upperCard']],[1,'upperCard'],[1,'lowerCard']])
Z([3,'digit'])
Z([a,[[7],[3,'digit']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_4=true;
var x=['./pages/show/detail/components/bomb/StaticCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_4_1()
var cAB=_n('view')
_rz(z,cAB,'class',0,e,s,gg)
var oBB=_n('text')
_rz(z,oBB,'class',1,e,s,gg)
var lCB=_oz(z,2,e,s,gg)
_(oBB,lCB)
_(cAB,oBB)
_(r,cAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/bomb/StaticCard/index.wxml'] = [$gwx16_XC_4, './pages/show/detail/components/bomb/StaticCard/index.wxml'];else __wxAppCode__['pages/show/detail/components/bomb/StaticCard/index.wxml'] = $gwx16_XC_4( './pages/show/detail/components/bomb/StaticCard/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/bomb/StaticCard/index.wxss'] = setCssToHead([".",[1],"lowerCard,.",[1],"upperCard{border-radius:",[0,12],";box-sizing:border-box;display:-webkit-flex;display:flex;height:50%;-webkit-justify-content:center;justify-content:center;overflow:hidden;position:relative;width:100%}\n.",[1],"lowerCard .",[1],"digit,.",[1],"upperCard .",[1],"digit{box-sizing:border-box;color:#fff;font-family:DIN-Regular,DINAlternate-Bold;font-size:",[0,72],"}\n.",[1],"upperCard{-webkit-align-items:flex-end;align-items:flex-end;border-top-left-radius:",[0,12],";border-top-right-radius:",[0,12],"}\n.",[1],"upperCard .",[1],"digit{-webkit-transform:translateY(50%);transform:translateY(50%)}\n.",[1],"lowerCard{-webkit-align-items:flex-start;align-items:flex-start;border-bottom-left-radius:",[0,12],";border-bottom-right-radius:",[0,12],"}\n.",[1],"lowerCard .",[1],"digit{-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n",],undefined,{path:"./pages/show/detail/components/bomb/StaticCard/index.wxss"});
}$gwx16_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_5 || [];
function gz$gwx16_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showAnimationWrap']])
Z([3,'bomb-component'])
Z([[2,'!'],[[2,'!'],[[7],[3,'componentReady']]]])
Z([[7],[3,'animationData']])
Z([3,'bomb-component-container'])
Z([3,'bomb-component-onsaletime-container'])
Z([[2,'==='],[[7],[3,'mode']],[1,'firstGet']])
Z([3,'bomb-component-onsaletime-text bomb-component-slogan'])
Z([3,'您最早可在'])
Z([3,'bomb-component-onsaletime-month bomb-component-onsaletime-number'])
Z([a,[[6],[[7],[3,'onSaleTimeInfo']],[3,'monthText']]])
Z([3,'bomb-component-onsaletime-month-text bomb-component-onsaletime-text'])
Z([3,'月'])
Z([3,'bomb-component-onsaletime-day bomb-component-onsaletime-number'])
Z([a,[[6],[[7],[3,'onSaleTimeInfo']],[3,'dayText']]])
Z([3,'bomb-component-onsaletime-day-text bomb-component-onsaletime-text'])
Z([3,'日'])
Z([3,'bomb-component-onsaletime-hour bomb-component-onsaletime-number'])
Z([a,[[6],[[7],[3,'onSaleTimeInfo']],[3,'hourText']]])
Z([3,'bomb-component-maohao bomb-component-onsaletime-text'])
Z([3,':'])
Z([3,'bomb-component-onsaletime-minute bomb-component-onsaletime-number'])
Z([a,[[6],[[7],[3,'onSaleTimeInfo']],[3,'minuteText']]])
Z(z[7])
Z([3,'开抢'])
Z([[7],[3,'showCountDown']])
Z([3,'bomb-component-countdown'])
Z([3,'bomb-component-countdown-text'])
Z([3,'仅剩'])
Z([[2,'>'],[[6],[[7],[3,'leftTimeInfo']],[3,'allHours']],[1,24]])
Z([3,'bomb-component-countdown-number'])
Z([[7],[3,'days']])
Z([[7],[3,'daysShuffle']])
Z([3,'days'])
Z(z[29])
Z(z[27])
Z([3,'天'])
Z(z[30])
Z([[7],[3,'hours']])
Z([[7],[3,'hoursShuffle']])
Z([3,'hours'])
Z(z[27])
Z([3,'时'])
Z(z[30])
Z([[7],[3,'minutes']])
Z([[7],[3,'minutesShuffle']])
Z([3,'minutes'])
Z(z[27])
Z([3,'分'])
Z(z[30])
Z([[7],[3,'seconds']])
Z([[7],[3,'secondsShuffle']])
Z([3,'seconds'])
Z(z[27])
Z([3,'秒'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_5=true;
var x=['./pages/show/detail/components/bomb/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_5_1()
var tEB=_v()
_(r,tEB)
if(_oz(z,0,e,s,gg)){tEB.wxVkey=1
var eFB=_n('view')
_rz(z,eFB,'class',1,e,s,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,2,e,s,gg)){bGB.wxVkey=1
var oHB=_mz(z,'view',['animation',3,'class',1],[],e,s,gg)
var oJB=_n('view')
_rz(z,oJB,'class',5,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,6,e,s,gg)){fKB.wxVkey=1
var cLB=_n('view')
_rz(z,cLB,'class',7,e,s,gg)
var hMB=_oz(z,8,e,s,gg)
_(cLB,hMB)
_(fKB,cLB)
}
var oNB=_n('view')
_rz(z,oNB,'class',9,e,s,gg)
var cOB=_oz(z,10,e,s,gg)
_(oNB,cOB)
_(oJB,oNB)
var oPB=_n('view')
_rz(z,oPB,'class',11,e,s,gg)
var lQB=_oz(z,12,e,s,gg)
_(oPB,lQB)
_(oJB,oPB)
var aRB=_n('view')
_rz(z,aRB,'class',13,e,s,gg)
var tSB=_oz(z,14,e,s,gg)
_(aRB,tSB)
_(oJB,aRB)
var eTB=_n('view')
_rz(z,eTB,'class',15,e,s,gg)
var bUB=_oz(z,16,e,s,gg)
_(eTB,bUB)
_(oJB,eTB)
var oVB=_n('view')
_rz(z,oVB,'class',17,e,s,gg)
var xWB=_oz(z,18,e,s,gg)
_(oVB,xWB)
_(oJB,oVB)
var oXB=_n('view')
_rz(z,oXB,'class',19,e,s,gg)
var fYB=_oz(z,20,e,s,gg)
_(oXB,fYB)
_(oJB,oXB)
var cZB=_n('view')
_rz(z,cZB,'class',21,e,s,gg)
var h1B=_oz(z,22,e,s,gg)
_(cZB,h1B)
_(oJB,cZB)
var o2B=_n('view')
_rz(z,o2B,'class',23,e,s,gg)
var c3B=_oz(z,24,e,s,gg)
_(o2B,c3B)
_(oJB,o2B)
fKB.wxXCkey=1
_(oHB,oJB)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,25,e,s,gg)){xIB.wxVkey=1
var o4B=_n('view')
_rz(z,o4B,'class',26,e,s,gg)
var t7B=_n('view')
_rz(z,t7B,'class',27,e,s,gg)
var e8B=_oz(z,28,e,s,gg)
_(t7B,e8B)
_(o4B,t7B)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,29,e,s,gg)){l5B.wxVkey=1
var b9B=_n('view')
_rz(z,b9B,'class',30,e,s,gg)
var o0B=_mz(z,'flip-unit',['digit',31,'shuffle',1,'unit',2],[],e,s,gg)
_(b9B,o0B)
_(l5B,b9B)
}
var a6B=_v()
_(o4B,a6B)
if(_oz(z,34,e,s,gg)){a6B.wxVkey=1
var xAC=_n('view')
_rz(z,xAC,'class',35,e,s,gg)
var oBC=_oz(z,36,e,s,gg)
_(xAC,oBC)
_(a6B,xAC)
}
var fCC=_n('view')
_rz(z,fCC,'class',37,e,s,gg)
var cDC=_mz(z,'flip-unit',['digit',38,'shuffle',1,'unit',2],[],e,s,gg)
_(fCC,cDC)
_(o4B,fCC)
var hEC=_n('view')
_rz(z,hEC,'class',41,e,s,gg)
var oFC=_oz(z,42,e,s,gg)
_(hEC,oFC)
_(o4B,hEC)
var cGC=_n('View')
_rz(z,cGC,'class',43,e,s,gg)
var oHC=_mz(z,'flip-unit',['digit',44,'shuffle',1,'unit',2],[],e,s,gg)
_(cGC,oHC)
_(o4B,cGC)
var lIC=_n('view')
_rz(z,lIC,'class',47,e,s,gg)
var aJC=_oz(z,48,e,s,gg)
_(lIC,aJC)
_(o4B,lIC)
var tKC=_n('View')
_rz(z,tKC,'class',49,e,s,gg)
var eLC=_mz(z,'flip-unit',['digit',50,'shuffle',1,'unit',2],[],e,s,gg)
_(tKC,eLC)
_(o4B,tKC)
var bMC=_n('view')
_rz(z,bMC,'class',53,e,s,gg)
var oNC=_oz(z,54,e,s,gg)
_(bMC,oNC)
_(o4B,bMC)
l5B.wxXCkey=1
l5B.wxXCkey=3
a6B.wxXCkey=1
_(xIB,o4B)
}
xIB.wxXCkey=1
xIB.wxXCkey=3
_(bGB,oHB)
}
bGB.wxXCkey=1
bGB.wxXCkey=3
_(tEB,eFB)
}
tEB.wxXCkey=1
tEB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/bomb/index.wxml'] = [$gwx16_XC_5, './pages/show/detail/components/bomb/index.wxml'];else __wxAppCode__['pages/show/detail/components/bomb/index.wxml'] = $gwx16_XC_5( './pages/show/detail/components/bomb/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/bomb/index.wxss'] = setCssToHead([".",[1],"bomb-component{height:",[0,166],";overflow:hidden;position:relative;width:100%}\n.",[1],"bomb-component-container{background-image:url(https://s0.pipi.cn/wxapp/images/show/newDetail/bomb-bg.png);background-size:100% 100%;border-radius:",[0,12],";box-sizing:border-box;height:",[0,166],";left:0;margin:0 auto;padding-top:",[0,26],";position:relative;top:0;width:",[0,630],"}\n.",[1],"bomb-component-onsaletime-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"bomb-component-maohao,.",[1],"bomb-component-onsaletime-day,.",[1],"bomb-component-onsaletime-day-text,.",[1],"bomb-component-onsaletime-hour,.",[1],"bomb-component-onsaletime-minute,.",[1],"bomb-component-onsaletime-month,.",[1],"bomb-component-onsaletime-month-text,.",[1],"bomb-component-onsaletime-second{color:#0e0e0e}\n.",[1],"bomb-component-onsaletime-number{font-family:DIN-Regular,DINAlternate-Bold;font-size:",[0,28],"}\n.",[1],"bomb-component-onsaletime-text{font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:600;margin:0 ",[0,2],"}\n.",[1],"bomb-component-onsaletime-hour{margin-left:",[0,12],"}\n.",[1],"bomb-component-countdown{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-top:",[0,4],"}\n.",[1],"bomb-component-countdown-text{box-sizing:border-box;font-weight:600;padding-top:",[0,8],"}\n.",[1],"bomb-component-countdown-number{height:",[0,60],";margin:0 ",[0,6],";width:",[0,60],"}\n.",[1],"bomb-component-countdown-number-container{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;height:100%;-webkit-justify-content:center;justify-content:center;padding-top:",[0,4],";width:100%}\n.",[1],"bomb-component-countdown-text{color:#111;font-family:PingFangSC-Regular;font-size:",[0,24],";letter-spacing:0}\n",],undefined,{path:"./pages/show/detail/components/bomb/index.wxss"});
}$gwx16_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_6 || [];
function gz$gwx16_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'performanceInfo']])
Z([3,'basic-info-wrap'])
Z([3,'left'])
Z([3,'posterPreview'])
Z([3,'detail-poster'])
Z([[6],[[7],[3,'performanceInfo']],[3,'formatPosterUrl']])
Z([3,'right'])
Z([a,[3,'rTop '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'publicityStatus']],[1,1]],[[2,'!'],[[7],[3,'nameMore']]]],[1,'has-icon'],[1,'']]])
Z([3,'name-con'])
Z([3,'show-name-con'])
Z([a,[3,'name '],[[7],[3,'nameClass']],[3,' '],[[2,'?:'],[[7],[3,'nameMore']],[1,'has-more'],[1,'']]])
Z([3,'nameConEL'])
Z([[7],[3,'showExclusiveAgentIcon']])
Z([3,'tag exclusive-agent-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/image/352f7ebc4091317b1b2c5f22a5282b7c.png'])
Z([[7],[3,'showGeneralAgentIcon']])
Z([3,'tag general-agent-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/image/0f7fe476ac998056cd8f487bd209b8c6.png'])
Z([a,[[6],[[7],[3,'performanceInfo']],[3,'name']]])
Z([[7],[3,'nameMore']])
Z([3,'handleClickToolTip'])
Z([3,'nameMore'])
Z([3,'tooltip-target'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/4aab988abcfe6bbd5d6dfc3ed3bd9a8b.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'publicityStatus']],[1,1]])
Z(z[19])
Z([1,true])
Z([[6],[[7],[3,'performanceInfo']],[3,'performanceId']])
Z([[6],[[7],[3,'performanceInfo']],[3,'billBoardVO']])
Z([3,'gotoTop'])
Z([3,'detail-top-wrap'])
Z([[6],[[6],[[7],[3,'performanceInfo']],[3,'billBoardVO']],[3,'billBoardAttrType']])
Z([[6],[[6],[[7],[3,'performanceInfo']],[3,'billBoardVO']],[3,'billBoardCategoryId']])
Z([3,'detail-top-tag'])
Z([3,''])
Z([3,'top-icon'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/b2bd13cdf77859cb5c01de954b97cb5a.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([3,'detail-top-right'])
Z([3,'top-name'])
Z([a,[[6],[[6],[[7],[3,'performanceInfo']],[3,'billBoardVO']],[3,'billBoardTitle']]])
Z(z[34])
Z([3,'top-arrow'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/380aa302127bd95d846611195767ba02.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([[6],[[7],[3,'performanceInfo']],[3,'showTimeRange']])
Z([3,'show-time'])
Z([a,[[6],[[7],[3,'performanceInfo']],[3,'showTimeRange']]])
Z([[7],[3,'performanceDuration']])
Z([3,'show-duration'])
Z([a,[[7],[3,'performanceDuration']]])
Z([[7],[3,'detailActivityTagUrl']])
Z([3,'rBottom'])
Z([3,'discountInfo'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'priceRangeType']],[1,1]])
Z([3,'priceInfo'])
Z([3,'价格待定'])
Z([[2,'!'],[[6],[[7],[3,'performanceInfo']],[3,'priceRangeType']]])
Z(z[53])
Z([a,[3,'num '],[[2,'?:'],[[7],[3,'smallTag']],[1,'small_num'],[1,'']]])
Z([a,[[6],[[6],[[7],[3,'performanceInfo']],[3,'sellPriceList']],[1,0]]])
Z([[2,'>='],[[6],[[6],[[7],[3,'performanceInfo']],[3,'sellPriceList']],[3,'length']],[1,2]])
Z([a,[3,'-'],[[6],[[6],[[7],[3,'performanceInfo']],[3,'sellPriceList']],[1,1]]])
Z([a,[3,'unit '],[[2,'?:'],[[7],[3,'smallTag']],[1,'small_unit'],[1,'']]])
Z([3,'元'])
Z([3,'couponImg'])
Z(z[49])
Z([[6],[[7],[3,'performanceInfo']],[3,'seatUrl']])
Z([3,'seatPreview'])
Z([a,[3,'seatMap '],[[2,'?:'],[[2,'!'],[[7],[3,'isIphone']]],[1,'android'],[1,'']]])
Z([3,'icon'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/712bce35be523b2f21e0cd667c9ac517.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([3,'text'])
Z([3,'票区图'])
Z(z[50])
Z([a,[3,'priceWarp '],[[2,'?:'],[[7],[3,'priceWarpFlex']],[1,'priceWarpFlex'],[1,'']]])
Z([a,[3,'price-con '],[[2,'?:'],[[6],[[7],[3,'performanceInfo']],[3,'priceRangeType']],[1,'pending'],[1,'']]])
Z(z[55])
Z([3,'priceNum'])
Z([3,'num'])
Z([a,z[58][1]])
Z([[2,'>='],[[6],[[6],[[7],[3,'performanceInfo']],[3,'sellPriceList']],[3,'length']],[1,2]])
Z([a,z[60][1],z[60][2]])
Z([3,'unit'])
Z(z[62])
Z(z[52])
Z(z[54])
Z([[2,'&&'],[[6],[[7],[3,'performanceInfo']],[3,'discountPriceStr']],[[7],[3,'discountHtmlSnip']]])
Z([3,'openCouponModal'])
Z([3,'discountPrice'])
Z([[7],[3,'discountHtmlSnip']])
Z(z[65])
Z(z[66])
Z([a,z[67][1],z[67][2]])
Z(z[68])
Z(z[69])
Z(z[70])
Z(z[71])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_6=true;
var x=['./pages/show/detail/components/category/basic-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_6_1()
var oPC=_v()
_(r,oPC)
if(_oz(z,0,e,s,gg)){oPC.wxVkey=1
var fQC=_n('view')
_rz(z,fQC,'class',1,e,s,gg)
var cRC=_n('view')
_rz(z,cRC,'class',2,e,s,gg)
var hSC=_mz(z,'image',['bindtap',3,'class',1,'src',2],[],e,s,gg)
_(cRC,hSC)
_(fQC,cRC)
var oTC=_n('view')
_rz(z,oTC,'class',6,e,s,gg)
var oVC=_n('view')
_rz(z,oVC,'class',7,e,s,gg)
var eZC=_mz(z,'view',['class',8,'id',1],[],e,s,gg)
var o2C=_mz(z,'view',['class',10,'id',1],[],e,s,gg)
var x3C=_v()
_(o2C,x3C)
if(_oz(z,12,e,s,gg)){x3C.wxVkey=1
var c6C=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(x3C,c6C)
}
var o4C=_v()
_(o2C,o4C)
if(_oz(z,15,e,s,gg)){o4C.wxVkey=1
var h7C=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
_(o4C,h7C)
}
var o8C=_oz(z,18,e,s,gg)
_(o2C,o8C)
var f5C=_v()
_(o2C,f5C)
if(_oz(z,19,e,s,gg)){f5C.wxVkey=1
var c9C=_mz(z,'image',['bindtap',20,'class',1,'id',2,'src',3],[],e,s,gg)
_(f5C,c9C)
}
x3C.wxXCkey=1
o4C.wxXCkey=1
f5C.wxXCkey=1
_(eZC,o2C)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,24,e,s,gg)){b1C.wxVkey=1
var o0C=_mz(z,'license-info-icon',['nameMore',25,'newDetail',1,'performanceId',2],[],e,s,gg)
_(b1C,o0C)
}
b1C.wxXCkey=1
b1C.wxXCkey=3
_(oVC,eZC)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,28,e,s,gg)){lWC.wxVkey=1
var lAD=_mz(z,'view',['bindtap',29,'class',1,'data-attrtype',2,'data-categoryid',3],[],e,s,gg)
var aBD=_n('view')
_rz(z,aBD,'class',33,e,s,gg)
var tCD=_mz(z,'image',['alt',34,'class',1,'src',2],[],e,s,gg)
_(aBD,tCD)
var eDD=_n('view')
_rz(z,eDD,'class',37,e,s,gg)
var bED=_n('view')
_rz(z,bED,'class',38,e,s,gg)
var oFD=_oz(z,39,e,s,gg)
_(bED,oFD)
_(eDD,bED)
var xGD=_mz(z,'image',['alt',40,'class',1,'src',2],[],e,s,gg)
_(eDD,xGD)
_(aBD,eDD)
_(lAD,aBD)
_(lWC,lAD)
}
var aXC=_v()
_(oVC,aXC)
if(_oz(z,43,e,s,gg)){aXC.wxVkey=1
var oHD=_n('view')
_rz(z,oHD,'class',44,e,s,gg)
var fID=_oz(z,45,e,s,gg)
_(oHD,fID)
_(aXC,oHD)
}
var tYC=_v()
_(oVC,tYC)
if(_oz(z,46,e,s,gg)){tYC.wxVkey=1
var cJD=_n('view')
_rz(z,cJD,'class',47,e,s,gg)
var hKD=_oz(z,48,e,s,gg)
_(cJD,hKD)
_(tYC,cJD)
}
lWC.wxXCkey=1
aXC.wxXCkey=1
tYC.wxXCkey=1
_(oTC,oVC)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,49,e,s,gg)){cUC.wxVkey=1
var oLD=_n('view')
_rz(z,oLD,'class',50,e,s,gg)
var oND=_n('view')
_rz(z,oND,'class',51,e,s,gg)
var lOD=_v()
_(oND,lOD)
if(_oz(z,52,e,s,gg)){lOD.wxVkey=1
var tQD=_n('view')
_rz(z,tQD,'class',53,e,s,gg)
var eRD=_oz(z,54,e,s,gg)
_(tQD,eRD)
_(lOD,tQD)
}
var aPD=_v()
_(oND,aPD)
if(_oz(z,55,e,s,gg)){aPD.wxVkey=1
var bSD=_n('view')
_rz(z,bSD,'class',56,e,s,gg)
var oTD=_n('view')
_rz(z,oTD,'class',57,e,s,gg)
var oVD=_oz(z,58,e,s,gg)
_(oTD,oVD)
var xUD=_v()
_(oTD,xUD)
if(_oz(z,59,e,s,gg)){xUD.wxVkey=1
var fWD=_oz(z,60,e,s,gg)
_(xUD,fWD)
}
xUD.wxXCkey=1
_(bSD,oTD)
var cXD=_n('view')
_rz(z,cXD,'class',61,e,s,gg)
var hYD=_oz(z,62,e,s,gg)
_(cXD,hYD)
_(bSD,cXD)
_(aPD,bSD)
}
var oZD=_mz(z,'image',['class',63,'src',1],[],e,s,gg)
_(oND,oZD)
lOD.wxXCkey=1
aPD.wxXCkey=1
_(oLD,oND)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,65,e,s,gg)){cMD.wxVkey=1
var c1D=_mz(z,'view',['bindtap',66,'class',1],[],e,s,gg)
var o2D=_mz(z,'image',['class',68,'src',1],[],e,s,gg)
_(c1D,o2D)
var l3D=_n('view')
_rz(z,l3D,'class',70,e,s,gg)
var a4D=_oz(z,71,e,s,gg)
_(l3D,a4D)
_(c1D,l3D)
_(cMD,c1D)
}
cMD.wxXCkey=1
_(cUC,oLD)
}
else{cUC.wxVkey=2
var t5D=_n('view')
_rz(z,t5D,'class',72,e,s,gg)
var b7D=_n('view')
_rz(z,b7D,'class',73,e,s,gg)
var x9D=_n('view')
_rz(z,x9D,'class',74,e,s,gg)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,75,e,s,gg)){o0D.wxVkey=1
var cBE=_n('view')
var hCE=_n('view')
_rz(z,hCE,'class',76,e,s,gg)
var oDE=_n('view')
_rz(z,oDE,'class',77,e,s,gg)
var oFE=_oz(z,78,e,s,gg)
_(oDE,oFE)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,79,e,s,gg)){cEE.wxVkey=1
var lGE=_oz(z,80,e,s,gg)
_(cEE,lGE)
}
cEE.wxXCkey=1
_(hCE,oDE)
var aHE=_n('view')
_rz(z,aHE,'class',81,e,s,gg)
var tIE=_oz(z,82,e,s,gg)
_(aHE,tIE)
_(hCE,aHE)
_(cBE,hCE)
_(o0D,cBE)
}
var fAE=_v()
_(x9D,fAE)
if(_oz(z,83,e,s,gg)){fAE.wxVkey=1
var eJE=_oz(z,84,e,s,gg)
_(fAE,eJE)
}
o0D.wxXCkey=1
fAE.wxXCkey=1
_(b7D,x9D)
var o8D=_v()
_(b7D,o8D)
if(_oz(z,85,e,s,gg)){o8D.wxVkey=1
var bKE=_mz(z,'view',['bindtap',86,'class',1],[],e,s,gg)
var oLE=_n('rich-text')
_rz(z,oLE,'nodes',88,e,s,gg)
_(bKE,oLE)
_(o8D,bKE)
}
o8D.wxXCkey=1
_(t5D,b7D)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,89,e,s,gg)){e6D.wxVkey=1
var xME=_mz(z,'view',['bindtap',90,'class',1],[],e,s,gg)
var oNE=_mz(z,'image',['class',92,'src',1],[],e,s,gg)
_(xME,oNE)
var fOE=_n('view')
_rz(z,fOE,'class',94,e,s,gg)
var cPE=_oz(z,95,e,s,gg)
_(fOE,cPE)
_(xME,fOE)
_(e6D,xME)
}
e6D.wxXCkey=1
_(cUC,t5D)
}
cUC.wxXCkey=1
_(fQC,oTC)
_(oPC,fQC)
}
oPC.wxXCkey=1
oPC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/basic-info/index.wxml'] = [$gwx16_XC_6, './pages/show/detail/components/category/basic-info/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/basic-info/index.wxml'] = $gwx16_XC_6( './pages/show/detail/components/category/basic-info/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/category/basic-info/index.wxss'] = setCssToHead([".",[1],"center__v{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"center__h{left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"basic-info-wrap{display:-webkit-flex;display:flex;padding-left:",[0,30],";padding-right:",[0,30],"}\n.",[1],"basic-info-wrap .",[1],"left{border-radius:",[0,16],";-webkit-flex-shrink:0;flex-shrink:0;height:",[0,252],";overflow:hidden;position:relative;width:",[0,192],"}\n.",[1],"basic-info-wrap .",[1],"left:after{border:",[0,2]," solid hsla(0,0%,100%,.54);border-radius:",[0,32],";content:\x22\x22;height:198.5%;left:0;pointer-events:none;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:198%}\n.",[1],"basic-info-wrap .",[1],"left .",[1],"detail-poster{height:100%;width:100%}\n.",[1],"basic-info-wrap .",[1],"left wx-image{height:",[0,252],";width:",[0,192],"}\n.",[1],"basic-info-wrap .",[1],"right{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:space-between;justify-content:space-between;margin-left:",[0,20],";text-align:left}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"name-con{margin-bottom:",[0,6],";position:relative}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"name-con .",[1],"nameAll{background:rgba(0,0,0,.75);border-radius:",[0,8],";color:#fff;font-family:PingFangSC-Regular;font-size:",[0,24],";line-height:",[0,34],";padding:",[0,18]," ",[0,20],";position:absolute;right:0;top:calc(110%);width:",[0,426],";z-index:10}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"name-con .",[1],"nameAll .",[1],"css-arrow{border:",[0,8]," solid transparent;border-bottom-color:rgba(0,0,0,.75);height:0;position:absolute;right:",[0,8],";top:",[0,-14],";width:0}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"show-time{color:#fff;font-family:HelveticaNeue;font-size:",[0,28],";font-weight:400;letter-spacing:0;line-height:",[0,28],";margin-bottom:",[0,6],";opacity:.7}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"show-duration{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#fff;display:-webkit-box;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;letter-spacing:0;line-height:",[0,26],";margin-bottom:",[0,16],";opacity:.5;overflow:hidden;text-overflow:ellipsis}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"name{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,32],";font-weight:600;padding-top:",[0,2],";position:relative}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"name.",[1],"has-more{padding-right:22px}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"name.",[1],"line-2{-webkit-line-clamp:2}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"name.",[1],"line-2,.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"name.",[1],"line-3{-webkit-box-orient:vertical;display:-webkit-box;line-height:",[0,46],";overflow:hidden;text-overflow:ellipsis;visibility:visible}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"name.",[1],"line-3{-webkit-line-clamp:3}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"name .",[1],"tag{display:inline-block;margin-left:",[0,-2],";margin-right:",[0,4],";position:relative;top:",[0,-2],";vertical-align:text-top;width:auto}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"name .",[1],"tag.",[1],"exclusive-agent-icon{height:",[0,48],";width:",[0,106],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"name .",[1],"tag.",[1],"general-agent-icon{height:",[0,48],";width:",[0,130],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"name .",[1],"nameMore{bottom:",[0,4],";display:inline;height:",[0,36],";position:absolute;right:0;width:",[0,36],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"detail-top-wrap{margin-bottom:",[0,8],";overflow:hidden}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"detail-top-tag{-webkit-align-items:center;align-items:center;border-radius:",[0,6],";display:-webkit-inline-flex;display:inline-flex;-webkit-flex-grow:0;flex-grow:0;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,38],";line-height:",[0,38],";position:relative}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"detail-top-tag:after{border:",[0,2]," solid hsla(0,0%,100%,.3);border-radius:",[0,12],";content:\x22\x22;height:192%;left:0;pointer-events:none;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:200%}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"detail-top-tag .",[1],"detail-top-right{-webkit-align-items:center;align-items:center;background:hsla(0,0%,100%,.1);border-radius:",[0,0]," ",[0,6]," ",[0,6]," 0;display:-webkit-flex;display:flex;height:",[0,38],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"detail-top-tag .",[1],"detail-top-right .",[1],"top-name{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,22],";margin-left:",[0,8],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"detail-top-tag .",[1],"detail-top-right .",[1],"top-arrow{height:",[0,18],";margin-left:",[0,8],";margin-right:",[0,8],";width:",[0,12],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"detail-top-tag .",[1],"top-icon{height:",[0,22],";margin:",[0,0]," ",[0,10],";width:",[0,72],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"discountInfo{color:#fff;display:-webkit-flex;display:flex;height:",[0,64],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"discountInfo .",[1],"priceInfo{-webkit-align-items:center;align-items:center;background:#fd7752;border-radius:",[0,8]," ",[0,0]," ",[0,0]," ",[0,8],";display:-webkit-flex;display:flex;font-size:",[0,22],";height:",[0,64],";padding:",[0,0]," ",[0,8]," ",[0,0]," ",[0,12],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"discountInfo .",[1],"priceInfo .",[1],"unit{margin-top:",[0,3],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"discountInfo .",[1],"priceInfo .",[1],"unit.",[1],"small_unit{margin-top:0}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"discountInfo .",[1],"priceInfo .",[1],"num{color:#fff;font-family:DINAlternate-Bold;font-size:",[0,32],";font-weight:700;letter-spacing:0;margin-right:",[0,2],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"discountInfo .",[1],"priceInfo .",[1],"num.",[1],"small_num{font-size:",[0,24],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"discountInfo .",[1],"couponImg{height:100%;margin-left:",[0,-2],";width:",[0,196],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp.",[1],"priceWarpFlex{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp.",[1],"priceWarpFlex .",[1],"discountPrice{font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:500;margin-left:",[0,16],";margin-top:",[0,0],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp.",[1],"priceWarpFlex .",[1],"discountPrice::before{background:#ff804b;content:\x22\x22;display:block;height:",[0,12],";left:",[0,-5],";position:absolute;top:35%;-webkit-transform:rotate(45deg);transform:rotate(45deg);width:",[0,12],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp .",[1],"num{color:#f03d37;font-family:DINAlternate-Bold}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp .",[1],"price-con{-webkit-align-items:center;align-items:center;color:#fff;display:-webkit-flex;display:flex;font-size:",[0,22],";-webkit-justify-content:flex-start;justify-content:flex-start;letter-spacing:0}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp .",[1],"price-con .",[1],"priceNum{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp .",[1],"price-con .",[1],"priceNum .",[1],"num{color:#fff;font-family:DINAlternate-Bold;font-size:",[0,36],";line-height:",[0,32],";margin-right:",[0,4],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp .",[1],"price-con .",[1],"priceNum .",[1],"unit{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:500;letter-spacing:0;line-height:",[0,26],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp .",[1],"price-con.",[1],"pending{font-size:",[0,28],";font-weight:700}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp .",[1],"discountPrice{-webkit-align-items:center;align-items:center;background-image:linear-gradient(90deg,#ff804b,#ff6c62);border-radius:",[0,6],";color:#fff;display:-webkit-inline-flex;display:inline-flex;font-family:MaoYanHeiTi-DemiBold;font-size:",[0,22],";-webkit-justify-content:center;justify-content:center;margin-top:",[0,8],";padding:",[0,8],";position:relative;text-align:left}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp .",[1],"discountPrice .",[1],"num{color:#fff;font-size:",[0,20],";margin:",[0,0]," ",[0,2],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"seatMap{-webkit-align-items:center;align-items:center;color:hsla(0,0%,100%,.5);display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"seatMap.",[1],"android .",[1],"text{position:relative;top:",[0,2],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"seatMap .",[1],"icon{height:",[0,34],";margin-right:",[0,4],";width:",[0,34],"}\n.",[1],"basic-info-wrap .",[1],"has-icon{margin-right:",[0,20],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/category/basic-info/index.wxss:1:786)",{path:"./pages/show/detail/components/category/basic-info/index.wxss"});
}$gwx16_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_7 || [];
function gz$gwx16_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noop'])
Z([3,'widget__commenttipslist'])
Z([3,'onClose'])
Z([3,'mask'])
Z([3,'tipsList'])
Z([3,'tipsTitle'])
Z([3,'猫眼用户评分'])
Z(z[2])
Z([3,'close'])
Z([3,'tipsCon'])
Z([3,'item'])
Z([3,'title'])
Z([3,'规则一'])
Z([3,'info'])
Z([3,'猫眼评分以猫眼真实用户评价为依据，致力于客观反映真实口碑，真实观演用户，均可提交评价'])
Z(z[10])
Z(z[11])
Z([3,'规则二'])
Z(z[13])
Z([3,'作弊、与演出无关、包含不文明评论内容或猫眼平台认为不适宜公开发布的评价不计入猫眼评分'])
Z(z[10])
Z(z[11])
Z([3,'规则三'])
Z(z[13])
Z([3,'需要足够数量的有效评价方可计算出评分，否则无法显示评分'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_7=true;
var x=['./pages/show/detail/components/category/comment/comment-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_7_1()
var oRE=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var cSE=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
_(oRE,cSE)
var oTE=_n('view')
_rz(z,oTE,'class',4,e,s,gg)
var lUE=_n('view')
_rz(z,lUE,'class',5,e,s,gg)
var aVE=_oz(z,6,e,s,gg)
_(lUE,aVE)
var tWE=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
_(lUE,tWE)
_(oTE,lUE)
var eXE=_n('view')
_rz(z,eXE,'class',9,e,s,gg)
var bYE=_n('view')
_rz(z,bYE,'class',10,e,s,gg)
var oZE=_n('view')
_rz(z,oZE,'class',11,e,s,gg)
var x1E=_oz(z,12,e,s,gg)
_(oZE,x1E)
_(bYE,oZE)
var o2E=_n('view')
_rz(z,o2E,'class',13,e,s,gg)
var f3E=_oz(z,14,e,s,gg)
_(o2E,f3E)
_(bYE,o2E)
_(eXE,bYE)
var c4E=_n('view')
_rz(z,c4E,'class',15,e,s,gg)
var h5E=_n('view')
_rz(z,h5E,'class',16,e,s,gg)
var o6E=_oz(z,17,e,s,gg)
_(h5E,o6E)
_(c4E,h5E)
var c7E=_n('view')
_rz(z,c7E,'class',18,e,s,gg)
var o8E=_oz(z,19,e,s,gg)
_(c7E,o8E)
_(c4E,c7E)
_(eXE,c4E)
var l9E=_n('view')
_rz(z,l9E,'class',20,e,s,gg)
var a0E=_n('view')
_rz(z,a0E,'class',21,e,s,gg)
var tAF=_oz(z,22,e,s,gg)
_(a0E,tAF)
_(l9E,a0E)
var eBF=_n('view')
_rz(z,eBF,'class',23,e,s,gg)
var bCF=_oz(z,24,e,s,gg)
_(eBF,bCF)
_(l9E,eBF)
_(eXE,l9E)
_(oTE,eXE)
_(oRE,oTE)
_(r,oRE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/comment/comment-tips/index.wxml'] = [$gwx16_XC_7, './pages/show/detail/components/category/comment/comment-tips/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/comment/comment-tips/index.wxml'] = $gwx16_XC_7( './pages/show/detail/components/category/comment/comment-tips/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/category/comment/comment-tips/index.wxss'] = setCssToHead([".",[1],"widget__commenttipslist .",[1],"mask{background:rgba(0,0,0,.4);bottom:0;left:0;position:fixed;right:0;top:0;touch-action:none;z-index:100}\n.",[1],"widget__commenttipslist .",[1],"tipsList{bottom:0;left:0;position:fixed;text-align:left;width:100%;z-index:150}\n.",[1],"widget__commenttipslist .",[1],"tipsTitle{background:#fff;border-bottom:",[0,2]," solid rgba(0,0,0,.06);border-radius:",[0,24]," ",[0,24]," 0 0;color:#333;font-size:",[0,34],";font-weight:700;height:",[0,108],";line-height:",[0,108],";position:relative;text-align:center}\n.",[1],"widget__commenttipslist .",[1],"tipsCon{-webkit-overflow-scrolling:touch;background:#fff;height:",[0,480],";overflow-y:scroll;padding:0 ",[0,30]," ",[0,30],"}\n.",[1],"widget__commenttipslist .",[1],"tipsCon .",[1],"item{margin-top:",[0,32],"}\n.",[1],"widget__commenttipslist .",[1],"tipsCon .",[1],"item .",[1],"title{color:#222;font-size:",[0,28],";font-weight:700;letter-spacing:0;margin-bottom:",[0,8],";text-align:left}\n.",[1],"widget__commenttipslist .",[1],"tipsCon .",[1],"item .",[1],"info{color:#222;font-size:",[0,24],";letter-spacing:0;line-height:",[0,36],";text-align:left}\n.",[1],"widget__commenttipslist .",[1],"close{height:",[0,90],";opacity:.3;position:absolute;right:0;top:",[0,10],";width:",[0,90],"}\n.",[1],"widget__commenttipslist .",[1],"close:after,.",[1],"widget__commenttipslist .",[1],"close:before{background-color:#333;content:\x22 \x22;height:",[0,30],";left:",[0,40],";position:absolute;top:",[0,30],";width:",[0,4],"}\n.",[1],"widget__commenttipslist .",[1],"close:before{-webkit-transform:rotate(45deg);transform:rotate(45deg)}\n.",[1],"widget__commenttipslist .",[1],"close:after{-webkit-transform:rotate(-45deg);transform:rotate(-45deg)}\n",],undefined,{path:"./pages/show/detail/components/category/comment/comment-tips/index.wxss"});
}$gwx16_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_8 || [];
function gz$gwx16_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'detail-comment-con'])
Z([[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'scoreStatus']],[[6],[[7],[3,'commentInfo']],[3,'score']]])
Z([3,'comment-score-card'])
Z([3,'card-header'])
Z([3,'left'])
Z([3,'maoyan'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1661257539960-maoyan_icon.png'])
Z([3,'猫眼用户评分'])
Z([3,'triggerCommentTip'])
Z([3,'info'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/3d0eabb8427d1eabe3a721edb1d0e931.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([3,'toCommentList'])
Z([3,'right'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/4f6645da8bd6be2523bbc1a479d1fac9.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([3,'card-body flex-align-center'])
Z([3,'body-left row-direction border-right'])
Z([3,'flex-align-center row-direction'])
Z([3,'num-and-unit'])
Z([3,'num'])
Z([a,[[6],[[7],[3,'scoreInfo']],[3,'score']]])
Z([3,'unit'])
Z([a,[[2,'?:'],[[2,'>='],[[6],[[7],[3,'scoreInfo']],[3,'score']],[1,9]],[1,'超棒'],[[2,'?:'],[[2,'>='],[[6],[[7],[3,'scoreInfo']],[3,'score']],[1,7]],[1,'推荐'],[1,'']]]])
Z([3,'total-comment'])
Z([a,[[2,'&&'],[[7],[3,'tabCounts']],[[6],[[7],[3,'tabCounts']],[3,'totalCount']]],[3,'人评价']])
Z(z[11])
Z([3,'body-right'])
Z([[7],[3,'afterPushFirstcommentList']])
Z([[6],[[7],[3,'item']],[3,'commentId']])
Z([3,'scroll row-direction'])
Z([[7],[3,'style']])
Z([3,'comments'])
Z([a,[[6],[[7],[3,'item']],[3,'textContent']]])
Z([3,'user-stars'])
Z([3,'head-portrait flex-align-center'])
Z([3,'portrait'])
Z([[6],[[7],[3,'item']],[3,'userAvatar']])
Z([3,'nick-name flex-align-center'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'userName']],[1,'']]])
Z([3,'stars flex-align-center'])
Z([3,'i'])
Z([3,'star'])
Z([[6],[[7],[3,'stars']],[[7],[3,'index']]])
Z(z[40])
Z([[2,'+'],[[2,'+'],[[6],[[7],[3,'item']],[3,'commentId']],[[7],[3,'star']]],[[7],[3,'i']]])
Z([[7],[3,'star']])
Z([3,'noComment'])
Z(z[4])
Z(z[6])
Z([a,[[2,'?:'],[[6],[[7],[3,'commentInfo']],[3,'commented']],[1,'猫眼用户评分'],[1,'大家期待你的评价']]])
Z([[6],[[7],[3,'commentInfo']],[3,'commented']])
Z([3,'goTomyComment'])
Z(z[12])
Z([3,'我的评价'])
Z([3,'icon'])
Z(z[13])
Z([3,'gotoWrite'])
Z(z[12])
Z([3,'写评价'])
Z(z[53])
Z(z[13])
Z([[7],[3,'isShowCommentTips']])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_8=true;
var x=['./pages/show/detail/components/category/comment/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_8_1()
var xEF=_n('view')
_rz(z,xEF,'class',0,e,s,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,1,e,s,gg)){oFF.wxVkey=1
var cHF=_n('view')
_rz(z,cHF,'class',2,e,s,gg)
var hIF=_n('view')
_rz(z,hIF,'class',3,e,s,gg)
var oJF=_n('view')
_rz(z,oJF,'class',4,e,s,gg)
var cKF=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(oJF,cKF)
var oLF=_oz(z,7,e,s,gg)
_(oJF,oLF)
var lMF=_mz(z,'image',['bindtap',8,'class',1,'src',2],[],e,s,gg)
_(oJF,lMF)
_(hIF,oJF)
var aNF=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
var tOF=_n('image')
_rz(z,tOF,'src',13,e,s,gg)
_(aNF,tOF)
_(hIF,aNF)
_(cHF,hIF)
var ePF=_n('view')
_rz(z,ePF,'class',14,e,s,gg)
var bQF=_n('view')
_rz(z,bQF,'class',15,e,s,gg)
var oRF=_n('view')
_rz(z,oRF,'class',16,e,s,gg)
var xSF=_n('view')
_rz(z,xSF,'class',17,e,s,gg)
var oTF=_n('view')
_rz(z,oTF,'class',18,e,s,gg)
var fUF=_oz(z,19,e,s,gg)
_(oTF,fUF)
_(xSF,oTF)
var cVF=_n('view')
_rz(z,cVF,'class',20,e,s,gg)
var hWF=_oz(z,21,e,s,gg)
_(cVF,hWF)
_(xSF,cVF)
_(oRF,xSF)
var oXF=_n('view')
_rz(z,oXF,'class',22,e,s,gg)
var cYF=_oz(z,23,e,s,gg)
_(oXF,cYF)
_(oRF,oXF)
_(bQF,oRF)
_(ePF,bQF)
var oZF=_mz(z,'view',['bindtap',24,'class',1],[],e,s,gg)
var l1F=_v()
_(oZF,l1F)
var a2F=function(e4F,t3F,b5F,gg){
var x7F=_mz(z,'view',['class',28,'style',1],[],e4F,t3F,gg)
var o8F=_n('text')
_rz(z,o8F,'class',30,e4F,t3F,gg)
var f9F=_oz(z,31,e4F,t3F,gg)
_(o8F,f9F)
_(x7F,o8F)
var c0F=_n('view')
_rz(z,c0F,'class',32,e4F,t3F,gg)
var hAG=_n('view')
_rz(z,hAG,'class',33,e4F,t3F,gg)
var oBG=_mz(z,'image',['class',34,'src',1],[],e4F,t3F,gg)
_(hAG,oBG)
_(c0F,hAG)
var cCG=_n('view')
_rz(z,cCG,'class',36,e4F,t3F,gg)
var oDG=_oz(z,37,e4F,t3F,gg)
_(cCG,oDG)
_(c0F,cCG)
var lEG=_n('view')
_rz(z,lEG,'class',38,e4F,t3F,gg)
var aFG=_v()
_(lEG,aFG)
var tGG=function(bIG,eHG,oJG,gg){
var oLG=_mz(z,'image',['class',42,'key',1,'src',2],[],bIG,eHG,gg)
_(oJG,oLG)
return oJG
}
aFG.wxXCkey=2
_2z(z,41,tGG,e4F,t3F,gg,aFG,'star','i','')
_(c0F,lEG)
_(x7F,c0F)
_(b5F,x7F)
return b5F
}
l1F.wxXCkey=2
_2z(z,26,a2F,e,s,gg,l1F,'item','index','{{item.commentId}}')
_(ePF,oZF)
_(cHF,ePF)
_(oFF,cHF)
}
else{oFF.wxVkey=2
var fMG=_n('view')
_rz(z,fMG,'class',45,e,s,gg)
var hOG=_n('view')
_rz(z,hOG,'class',46,e,s,gg)
var oPG=_n('image')
_rz(z,oPG,'src',47,e,s,gg)
_(hOG,oPG)
var cQG=_oz(z,48,e,s,gg)
_(hOG,cQG)
_(fMG,hOG)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,49,e,s,gg)){cNG.wxVkey=1
var oRG=_mz(z,'view',['bindtap',50,'class',1],[],e,s,gg)
var lSG=_oz(z,52,e,s,gg)
_(oRG,lSG)
var aTG=_mz(z,'image',['class',53,'src',1],[],e,s,gg)
_(oRG,aTG)
_(cNG,oRG)
}
else{cNG.wxVkey=2
var tUG=_mz(z,'view',['bindtap',55,'class',1],[],e,s,gg)
var eVG=_oz(z,57,e,s,gg)
_(tUG,eVG)
var bWG=_mz(z,'image',['class',58,'src',1],[],e,s,gg)
_(tUG,bWG)
_(cNG,tUG)
}
cNG.wxXCkey=1
_(oFF,fMG)
}
var fGF=_v()
_(xEF,fGF)
if(_oz(z,60,e,s,gg)){fGF.wxVkey=1
var oXG=_n('comment-tips')
_rz(z,oXG,'bind:onClose',61,e,s,gg)
_(fGF,oXG)
}
oFF.wxXCkey=1
fGF.wxXCkey=1
fGF.wxXCkey=3
_(r,xEF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/comment/index.wxml'] = [$gwx16_XC_8, './pages/show/detail/components/category/comment/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/comment/index.wxml'] = $gwx16_XC_8( './pages/show/detail/components/category/comment/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/category/comment/index.wxss'] = setCssToHead([".",[1],"center__v{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"center__h{left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"detail-comment-con{background:#fff;margin:",[0,0]," 0 ",[0,16],";padding:0 ",[0,22]," 0 ",[0,30],";position:relative}\n.",[1],"detail-comment-con .",[1],"noComment{height:",[0,76],";-webkit-justify-content:space-between;justify-content:space-between;position:relative}\n.",[1],"detail-comment-con .",[1],"noComment,.",[1],"detail-comment-con .",[1],"noComment .",[1],"left{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"detail-comment-con .",[1],"noComment .",[1],"left{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:700;-webkit-justify-content:center;justify-content:center}\n.",[1],"detail-comment-con .",[1],"noComment .",[1],"left wx-image{height:",[0,40],";margin-right:",[0,8],";width:",[0,40],"}\n.",[1],"detail-comment-con .",[1],"noComment .",[1],"right{-webkit-align-items:center;align-items:center;color:#666;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,22],";-webkit-justify-content:center;justify-content:center}\n.",[1],"detail-comment-con .",[1],"noComment .",[1],"right .",[1],"icon{height:",[0,32],";width:",[0,32],"}\n.",[1],"comment-score-card{position:relative}\n.",[1],"comment-score-card .",[1],"row-direction{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"comment-score-card .",[1],"flex-align-center{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"comment-score-card .",[1],"center,.",[1],"comment-score-card .",[1],"flex-justifu-center{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"comment-score-card .",[1],"center{-webkit-align-items:center;align-items:center}\n.",[1],"comment-score-card .",[1],"card-header{height:",[0,66],";-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"comment-score-card .",[1],"card-header,.",[1],"comment-score-card .",[1],"card-header .",[1],"left{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"left{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:700;-webkit-justify-content:center;justify-content:center}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"left wx-image.",[1],"maoyan{height:",[0,40],";margin-right:",[0,8],";width:",[0,40],"}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"left wx-image.",[1],"info{height:",[0,38],";width:",[0,38],"}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"right{height:",[0,32],";padding-left:",[0,40],"}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"right wx-image{height:",[0,32],";width:",[0,32],"}\n.",[1],"comment-score-card .",[1],"card-body{box-sizing:border-box;margin-left:",[0,18],";padding-bottom:",[0,22],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-left{box-sizing:border-box;min-height:",[0,60],";padding:",[0,0]," ",[0,26]," ",[0,0]," 0}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-left.",[1],"border-right{border-right:",[0,1]," solid #f2f2f2}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-left .",[1],"num-and-unit{-webkit-align-items:baseline;align-items:baseline;display:-webkit-flex;display:flex;margin-bottom:4px}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-left .",[1],"num{color:#ff9b21;font-family:DINAlternate-Bold;font-size:",[0,40],";font-weight:700;line-height:",[0,36],";margin-right:",[0,8],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-left .",[1],"unit{color:#ff9b21;font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:700;font-weight:500;line-height:",[0,24],";position:relative;top:",[0,-3],";white-space:nowrap}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-left .",[1],"total-comment{color:#999;font-family:PingFangSC-Regular;font-size:",[0,20],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right{box-sizing:border-box;height:",[0,66],";-webkit-justify-content:center;justify-content:center;margin-left:",[0,20],";overflow:hidden;width:",[0,480],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,66],";-webkit-justify-content:space-between;justify-content:space-between;position:relative}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"comments{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#222;display:-webkit-box;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,36],";max-height:",[0,32],";overflow:hidden;text-align:left;text-overflow:ellipsis;width:",[0,480],";word-break:break-all}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"user-stars{display:-webkit-flex;display:flex}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"user-stars .",[1],"portrait{border-radius:50%;height:",[0,28],";width:",[0,28],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"user-stars .",[1],"nick-name{color:#666;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;line-height:",[0,20],";margin:0 ",[0,10]," 0 ",[0,6],";opacity:.7}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"user-stars .",[1],"stars{-webkit-justify-content:space-around;justify-content:space-around;width:",[0,110],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"user-stars .",[1],"stars .",[1],"star{height:",[0,20],";width:",[0,20],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"more-icon{height:",[0,28],";position:absolute;right:",[0,24],";top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,28],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"more-icon .",[1],"icon{height:",[0,24],";width:",[0,12],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/category/comment/index.wxss:1:2352)",{path:"./pages/show/detail/components/category/comment/index.wxss"});
}$gwx16_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_9 || [];
function gz$gwx16_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'togglePromotion'])
Z([3,'showDiscountInfo'])
Z([3,'discount'])
Z([3,'ticket-scroll-wrap'])
Z([[2,'&&'],[[7],[3,'promotionTitleHtml']],[[2,'>'],[[6],[[7],[3,'promotionTitleHtml']],[3,'length']],[1,0]]])
Z([3,'ticket-and-set-list'])
Z([[7],[3,'promotionTitleHtml']])
Z([3,'index'])
Z([3,'ticket-item'])
Z([3,'item-discount'])
Z([a,[[6],[[7],[3,'item']],[3,'ticketShowText']]])
Z([3,'divider'])
Z([3,'ticket-and-set'])
Z([a,[[6],[[7],[3,'item']],[3,'promotionShowText']]])
Z([[2,'&&'],[[7],[3,'getbusinessBatchList']],[[2,'>'],[[6],[[7],[3,'getbusinessBatchList']],[3,'length']],[1,0]]])
Z([a,[3,'tagCon '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'promotionTitleHtml']],[[2,'>'],[[6],[[7],[3,'promotionTitleHtml']],[3,'length']],[1,0]]],[[7],[3,'getbusinessBatchList']]],[[2,'>'],[[6],[[7],[3,'getbusinessBatchList']],[3,'length']],[1,0]]],[1,'mt'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'showMask']],[1,'scroll'],[1,'']]])
Z([3,'discountTagCon'])
Z([[7],[3,'businessBatchNum']])
Z([[7],[3,'getbusinessBatchList']])
Z([3,'activityId'])
Z([a,[3,'tag businessBatchTag '],[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]],[1,'receive'],[1,'']],z[15][3],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'getbusinessBatchList']],[3,'length']],[1,1]]],[1,'last'],[1,'']]])
Z([3,'discount-text'])
Z([a,[[6],[[7],[3,'item']],[3,'couponTagStr']],[[2,'?:'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,1]]],[1,'券'],[1,'']]])
Z([3,''])
Z([3,'discountIcon'])
Z([[2,'?:'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]],[1,'https://p0.pipi.cn/rock/prod/common/image/5e08b320f81c159b5e3f13a38ce6b9a6.png?imageMogr2/thumbnail/2500x2500%3E'],[1,'https://p0.pipi.cn/rock/prod/common/image/a372ee9553088234e46ef7e0bc050ba0.png?imageMogr2/thumbnail/2500x2500%3E']])
Z([[6],[[7],[3,'item']],[3,'receive']])
Z([3,'use-text'])
Z([a,[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]],[1,'已领'],[1,'已购']]])
Z(z[27])
Z([a,[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]],[1,'领取'],[1,'购买']]])
Z([a,[3,'right '],[[2,'?:'],[[2,'==='],[[7],[3,'discountFloorLength']],[1,2]],[1,'line-2'],[1,'']],z[15][3],[[2,'?:'],[[2,'==='],[[7],[3,'discountFloorLength']],[1,1]],[1,'line-1'],[1,'']]])
Z([[7],[3,'canReceive']])
Z([3,'text'])
Z([3,'全部'])
Z([3,'icon'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/7b02f678622eb9e61538c502b51e39ca.png?imageMogr2/thumbnail/2500x2500%3E'])
Z(z[33])
Z([3,'查看'])
Z(z[35])
Z(z[36])
Z([[2,'&&'],[[2,'==='],[[7],[3,'discountFloorLength']],[1,2]],[[7],[3,'showShandow']]])
Z([3,'shadow'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/48aeaa3498c537556c2008b949249d83.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'discountFloorLength']],[1,1]],[[7],[3,'showShandow']]])
Z(z[42])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/5fc2b55d9e3ad9a34e797fb47b4ad40b.png?imageMogr2/thumbnail/2500x2500%3E'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_9=true;
var x=['./pages/show/detail/components/category/discount/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_9_1()
var oZG=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var f1G=_mz(z,'view',['class',2,'id',1],[],e,s,gg)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,4,e,s,gg)){c2G.wxVkey=1
var o4G=_n('view')
_rz(z,o4G,'class',5,e,s,gg)
var c5G=_v()
_(o4G,c5G)
var o6G=function(a8G,l7G,t9G,gg){
var bAH=_n('view')
_rz(z,bAH,'class',8,a8G,l7G,gg)
var oBH=_n('view')
_rz(z,oBH,'class',9,a8G,l7G,gg)
var xCH=_oz(z,10,a8G,l7G,gg)
_(oBH,xCH)
_(bAH,oBH)
var oDH=_n('view')
_rz(z,oDH,'class',11,a8G,l7G,gg)
_(bAH,oDH)
var fEH=_n('view')
_rz(z,fEH,'class',12,a8G,l7G,gg)
var cFH=_oz(z,13,a8G,l7G,gg)
_(fEH,cFH)
_(bAH,fEH)
_(t9G,bAH)
return t9G
}
c5G.wxXCkey=2
_2z(z,6,o6G,e,s,gg,c5G,'item','index','index')
_(c2G,o4G)
}
var h3G=_v()
_(f1G,h3G)
if(_oz(z,14,e,s,gg)){h3G.wxVkey=1
var hGH=_mz(z,'view',['class',15,'id',1],[],e,s,gg)
var oHH=_v()
_(hGH,oHH)
if(_oz(z,17,e,s,gg)){oHH.wxVkey=1
var cIH=_v()
_(oHH,cIH)
var oJH=function(aLH,lKH,tMH,gg){
var bOH=_n('view')
_rz(z,bOH,'class',20,aLH,lKH,gg)
var xQH=_n('text')
_rz(z,xQH,'class',21,aLH,lKH,gg)
var oRH=_oz(z,22,aLH,lKH,gg)
_(xQH,oRH)
_(bOH,xQH)
var fSH=_mz(z,'image',['alt',23,'class',1,'src',2],[],aLH,lKH,gg)
_(bOH,fSH)
var oPH=_v()
_(bOH,oPH)
if(_oz(z,26,aLH,lKH,gg)){oPH.wxVkey=1
var cTH=_n('text')
_rz(z,cTH,'class',27,aLH,lKH,gg)
var hUH=_oz(z,28,aLH,lKH,gg)
_(cTH,hUH)
_(oPH,cTH)
}
else{oPH.wxVkey=2
var oVH=_n('text')
_rz(z,oVH,'class',29,aLH,lKH,gg)
var cWH=_oz(z,30,aLH,lKH,gg)
_(oVH,cWH)
_(oPH,oVH)
}
oPH.wxXCkey=1
_(tMH,bOH)
return tMH
}
cIH.wxXCkey=2
_2z(z,18,oJH,e,s,gg,cIH,'item','index','activityId')
}
oHH.wxXCkey=1
_(h3G,hGH)
}
c2G.wxXCkey=1
h3G.wxXCkey=1
_(oZG,f1G)
var oXH=_n('view')
_rz(z,oXH,'class',31,e,s,gg)
var lYH=_v()
_(oXH,lYH)
if(_oz(z,32,e,s,gg)){lYH.wxVkey=1
var e2H=_n('view')
_rz(z,e2H,'class',33,e,s,gg)
var b3H=_oz(z,34,e,s,gg)
_(e2H,b3H)
var o4H=_mz(z,'image',['class',35,'src',1],[],e,s,gg)
_(e2H,o4H)
_(lYH,e2H)
}
else{lYH.wxVkey=2
var x5H=_n('view')
_rz(z,x5H,'class',37,e,s,gg)
var o6H=_oz(z,38,e,s,gg)
_(x5H,o6H)
var f7H=_mz(z,'image',['class',39,'src',1],[],e,s,gg)
_(x5H,f7H)
_(lYH,x5H)
}
var aZH=_v()
_(oXH,aZH)
if(_oz(z,41,e,s,gg)){aZH.wxVkey=1
var c8H=_mz(z,'image',['class',42,'src',1],[],e,s,gg)
_(aZH,c8H)
}
var t1H=_v()
_(oXH,t1H)
if(_oz(z,44,e,s,gg)){t1H.wxVkey=1
var h9H=_mz(z,'image',['class',45,'src',1],[],e,s,gg)
_(t1H,h9H)
}
lYH.wxXCkey=1
aZH.wxXCkey=1
t1H.wxXCkey=1
_(oZG,oXH)
_(r,oZG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/discount/index.wxml'] = [$gwx16_XC_9, './pages/show/detail/components/category/discount/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/discount/index.wxml'] = $gwx16_XC_9( './pages/show/detail/components/category/discount/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/category/discount/index.wxss'] = setCssToHead([".",[1],"center__v{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"center__h{left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n@font-face{font-family:DIN-Medium;src:url(https://obj.pipi.cn/festatic/common/media/1646795287453-DIN-Medium.otf)}\n.",[1],"discount{-webkit-flex:1;flex:1;overflow-x:scroll;padding:",[0,20]," 0 ",[0,20]," ",[0,32],"}\n.",[1],"discount .",[1],"ticket-and-set-list{display:-webkit-flex;display:flex;-webkit-flex-wrap:nowrap;flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden}\n.",[1],"discount .",[1],"ticket-and-set-list::-webkit-scrollbar{display:none}\n.",[1],"discount .",[1],"ticket-and-set-list .",[1],"ticket-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex:",[0,0]," ",[0,0]," auto;flex:",[0,0]," ",[0,0]," auto;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,31],";line-height:",[0,31],";margin-right:",[0,12],";padding:0 ",[0,8],";position:relative}\n.",[1],"discount .",[1],"ticket-and-set-list .",[1],"ticket-item:after{border:",[0,2]," solid rgba(255,206,178,.5);border-radius:4px;content:\x22\x22;height:189%;left:0;pointer-events:none;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:200%}\n.",[1],"discount .",[1],"ticket-and-set-list .",[1],"ticket-item .",[1],"item-discount,.",[1],"discount .",[1],"ticket-and-set-list .",[1],"ticket-item .",[1],"ticket-and-set{-webkit-align-items:center;align-items:center;color:#ffd8c1;display:-webkit-flex;display:flex;font-family:DIN-Medium;font-size:",[0,20],";font-weight:500;line-height:",[0,31],";text-align:left}\n.",[1],"discount .",[1],"ticket-and-set-list .",[1],"ticket-item .",[1],"divider{background:rgba(255,206,178,.5);height:",[0,20],";margin-left:",[0,6],";margin-right:",[0,6],";-webkit-transform:scaleX(.5);transform:scaleX(.5);width:1px}\n.",[1],"discount.",[1],"mb10{padding-bottom:",[0,20],"}\n.",[1],"discount .",[1],"type{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-bottom:",[0,12],";text-align:left}\n.",[1],"discount .",[1],"type:last-child{margin-bottom:0}\n.",[1],"discount .",[1],"type .",[1],"label{background-image:linear-gradient(90deg,#ff804b,#ff6c62);border-radius:",[0,4],";color:#fff;display:inline-table;-webkit-flex-shrink:0;flex-shrink:0;font-family:PingFangSC-Medium;font-size:",[0,20],";font-weight:500;height:",[0,28],";line-height:",[0,30],";text-align:center;vertical-align:middle;width:",[0,52],"}\n.",[1],"discount .",[1],"type .",[1],"content__wrapper{display:-webkit-inline-flex;display:inline-flex;-webkit-flex-direction:column;flex-direction:column;margin-left:",[0,8],"}\n.",[1],"discount .",[1],"type .",[1],"content{color:#ffd8c1;display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,22],";letter-spacing:",[0,1],";overflow-x:hidden;text-overflow:ellipsis;vertical-align:middle;white-space:nowrap;width:",[0,540],"}\n.",[1],"showDiscountInfo{-webkit-align-items:baseline;align-items:baseline;background:hsla(0,0%,100%,.08);border-top-left-radius:",[0,24],";border-top-right-radius:",[0,24],";box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;padding-bottom:",[0,24],";position:relative;top:",[0,24],";z-index:1}\n.",[1],"showDiscountInfo:after{border:",[0,2]," solid hsla(0,0%,100%,.1);border-top-left-radius:",[0,48],";border-top-right-radius:",[0,48],";content:\x22\x22;height:200%;left:0;pointer-events:none;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:200%}\n.",[1],"showDiscountInfo .",[1],"tagCon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;overflow-x:scroll;overflow-y:hidden}\n.",[1],"showDiscountInfo .",[1],"tagCon.",[1],"mt{margin-top:",[0,14],"}\n.",[1],"showDiscountInfo .",[1],"tagCon::-webkit-scrollbar{display:none}\n.",[1],"showDiscountInfo .",[1],"mask{background-image:linear-gradient(90deg,hsla(0,0%,100%,0),rgba(0,0,0,.04));height:",[0,48],";position:absolute;right:",[0,96],";width:",[0,20],"}\n.",[1],"showDiscountInfo .",[1],"tag{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,20],";font-weight:500;-webkit-justify-content:center;justify-content:center;letter-spacing:",[0,1],";margin-right:",[0,12],";white-space:nowrap}\n.",[1],"showDiscountInfo .",[1],"tag,.",[1],"showDiscountInfo .",[1],"tag .",[1],"discount-text{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"showDiscountInfo .",[1],"tag .",[1],"discount-text{background:linear-gradient(90deg,#ff804c,#ff735b);border-bottom-left-radius:",[0,4],";border-top-left-radius:",[0,4],";font-family:DIN-Medium;height:",[0,30],";padding-left:",[0,8],"}\n.",[1],"showDiscountInfo .",[1],"tag .",[1],"discount-text .",[1],"number{display:inline-block;font-family:DIN-Medium;font-size:",[0,24],";font-weight:500;line-height:",[0,24],";position:relative;top:",[0,.5],"}\n.",[1],"showDiscountInfo .",[1],"tag .",[1],"discount-text .",[1],"word{font-family:PingFangSC-Medium;font-size:",[0,20],";font-weight:500;letter-spacing:0;line-height:",[0,20],"}\n.",[1],"showDiscountInfo .",[1],"tag .",[1],"discount-text .",[1],"coupon-tag-number,.",[1],"showDiscountInfo .",[1],"tag .",[1],"discount-text .",[1],"num{font-family:DIN-Medium;font-size:",[0,24],";font-weight:500;line-height:",[0,24],"}\n.",[1],"showDiscountInfo .",[1],"tag .",[1],"discountIcon{height:",[0,30],";top:",[0,-.4],";width:",[0,16],"}\n.",[1],"showDiscountInfo .",[1],"tag .",[1],"use-text{-webkit-align-items:center;align-items:center;background:linear-gradient(90deg,#ff715d,#ff6c63);border-bottom-right-radius:",[0,4],";border-top-right-radius:",[0,4],";display:-webkit-flex;display:flex;font-family:DIN-Medium;height:",[0,30],";padding-left:",[0,2],";padding-right:",[0,8],"}\n.",[1],"showDiscountInfo .",[1],"tag.",[1],"receive{color:#ffd8c1}\n.",[1],"showDiscountInfo .",[1],"tag.",[1],"receive .",[1],"discount-text{background:hsla(0,0%,100%,0);height:",[0,31],";position:relative}\n.",[1],"showDiscountInfo .",[1],"tag.",[1],"receive .",[1],"discount-text:after{border-bottom:",[0,2]," solid rgba(255,206,178,.5);border-bottom-left-radius:",[0,8],";border-left:",[0,2]," solid rgba(255,206,178,.5);border-top:",[0,2]," solid rgba(255,206,178,.5);border-top-left-radius:",[0,8],";content:\x22\x22;height:189%;left:0;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:200%}\n.",[1],"showDiscountInfo .",[1],"tag.",[1],"receive .",[1],"use-text{background:hsla(0,0%,100%,0);height:",[0,31],";position:relative}\n.",[1],"showDiscountInfo .",[1],"tag.",[1],"receive .",[1],"use-text:after{border-bottom:",[0,2]," solid rgba(255,206,178,.5);border-bottom-right-radius:",[0,8],";border-right:",[0,2]," solid rgba(255,206,178,.5);border-top:",[0,2]," solid rgba(255,206,178,.5);border-top-right-radius:",[0,8],";content:\x22\x22;height:189%;left:0;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:200%}\n.",[1],"showDiscountInfo .",[1],"right{-webkit-align-items:flex-start;align-items:flex-start;-webkit-align-self:stretch;align-self:stretch;color:hsla(0,0%,100%,.5);display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;-webkit-justify-content:flex-end;justify-content:flex-end;padding-left:",[0,12],";padding-right:",[0,22],";padding-top:",[0,18],";position:relative}\n.",[1],"showDiscountInfo .",[1],"right .",[1],"text{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;white-space:nowrap}\n.",[1],"showDiscountInfo .",[1],"right .",[1],"icon{color:red;height:",[0,32],";width:",[0,32],"}\n.",[1],"showDiscountInfo .",[1],"right .",[1],"shadow{height:100%;left:",[0,-44],";position:absolute;top:0;width:",[0,44],"}\n",],undefined,{path:"./pages/show/detail/components/category/discount/index.wxss"});
}$gwx16_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_10 || [];
function gz$gwx16_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'category-group-buying'])
Z([3,'header'])
Z([3,'header-title'])
Z([3,'image'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/2c0d5a74e41355b26fabfd7be7eb8db6.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([3,'header-sub-title'])
Z([3,'list'])
Z([3,'list-item'])
Z([3,''])
Z(z[3])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/0ac7488abeb6de0298e9e781afa8fec6.png?imageMogr2/thumbnail/2500x2500%3E'])
Z(z[8])
Z([3,'先囤券再兑换'])
Z(z[7])
Z(z[8])
Z(z[3])
Z(z[10])
Z(z[8])
Z([3,'不用可退'])
Z([a,[3,'content '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'originList']],[3,'length']],[1,1]],[1,'only-one-item'],[1,'']]])
Z([3,'category-show-list'])
Z([3,'item'])
Z([[7],[3,'showList']])
Z([3,'productId'])
Z([3,'onCountDownFinish'])
Z([[7],[3,'cityId']])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'showList']],[3,'length']],[1,1]]])
Z([[7],[3,'item']])
Z([[7],[3,'performanceId']])
Z([[2,'&&'],[[2,'<'],[[6],[[7],[3,'originList']],[3,'length']],[1,5]],[[7],[3,'showUpDown']]])
Z([3,'handleClickUpDown'])
Z([3,'show-up-down'])
Z([[7],[3,'isUp']])
Z([3,'收起'])
Z([3,'up'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/1214feb7dea6ede0fbcb1d52dc11ed95.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([[2,'!'],[[7],[3,'isUp']]])
Z([3,'查看全部'])
Z([3,'number'])
Z([a,[[6],[[7],[3,'originList']],[3,'length']]])
Z([3,'个团购'])
Z([3,'down'])
Z(z[35])
Z([[2,'>='],[[6],[[7],[3,'originList']],[3,'length']],[1,5]])
Z([3,'handleOpenPopup'])
Z([3,'show-all-group-buying'])
Z(z[37])
Z(z[38])
Z([a,z[39][1]])
Z(z[40])
Z([3,'right'])
Z(z[35])
Z([[7],[3,'show']])
Z([3,'handleClose'])
Z([1,true])
Z([[7],[3,'popupInfo']])
Z([3,'all-group-buying'])
Z(z[20])
Z([3,'index'])
Z(z[21])
Z([[7],[3,'originList']])
Z(z[23])
Z(z[24])
Z(z[25])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'originList']],[3,'length']],[1,1]]])
Z(z[27])
Z(z[28])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_10=true;
var x=['./pages/show/detail/components/category/group-buying/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_10_1()
var cAI=_n('view')
_rz(z,cAI,'class',0,e,s,gg)
var lCI=_n('view')
_rz(z,lCI,'class',1,e,s,gg)
var aDI=_n('view')
_rz(z,aDI,'class',2,e,s,gg)
var tEI=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(aDI,tEI)
_(lCI,aDI)
var eFI=_n('view')
_rz(z,eFI,'class',5,e,s,gg)
var bGI=_n('view')
_rz(z,bGI,'class',6,e,s,gg)
var oHI=_n('view')
_rz(z,oHI,'class',7,e,s,gg)
var xII=_mz(z,'image',['alt',8,'class',1,'src',2,'srcset',3],[],e,s,gg)
_(oHI,xII)
var oJI=_n('text')
var fKI=_oz(z,12,e,s,gg)
_(oJI,fKI)
_(oHI,oJI)
_(bGI,oHI)
var cLI=_n('view')
_rz(z,cLI,'class',13,e,s,gg)
var hMI=_mz(z,'image',['alt',14,'class',1,'src',2,'srcset',3],[],e,s,gg)
_(cLI,hMI)
var oNI=_n('text')
var cOI=_oz(z,18,e,s,gg)
_(oNI,cOI)
_(cLI,oNI)
_(bGI,cLI)
_(eFI,bGI)
_(lCI,eFI)
_(cAI,lCI)
var oPI=_n('view')
_rz(z,oPI,'class',19,e,s,gg)
var tSI=_n('view')
_rz(z,tSI,'class',20,e,s,gg)
var eTI=_v()
_(tSI,eTI)
var bUI=function(xWI,oVI,oXI,gg){
var cZI=_mz(z,'item',['bind:onCountDownFinish',24,'cityId',1,'isLastChild',2,'item',3,'performanceId',4],[],xWI,oVI,gg)
_(oXI,cZI)
return oXI
}
eTI.wxXCkey=4
_2z(z,22,bUI,e,s,gg,eTI,'item','index','productId')
_(oPI,tSI)
var lQI=_v()
_(oPI,lQI)
if(_oz(z,29,e,s,gg)){lQI.wxVkey=1
var h1I=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
var o2I=_v()
_(h1I,o2I)
if(_oz(z,32,e,s,gg)){o2I.wxVkey=1
var o4I=_n('view')
var l5I=_n('view')
var a6I=_oz(z,33,e,s,gg)
_(l5I,a6I)
_(o4I,l5I)
var t7I=_mz(z,'image',['class',34,'src',1],[],e,s,gg)
_(o4I,t7I)
_(o2I,o4I)
}
var c3I=_v()
_(h1I,c3I)
if(_oz(z,36,e,s,gg)){c3I.wxVkey=1
var e8I=_n('view')
var b9I=_n('view')
var o0I=_oz(z,37,e,s,gg)
_(b9I,o0I)
var xAJ=_n('text')
_rz(z,xAJ,'class',38,e,s,gg)
var oBJ=_oz(z,39,e,s,gg)
_(xAJ,oBJ)
_(b9I,xAJ)
var fCJ=_oz(z,40,e,s,gg)
_(b9I,fCJ)
_(e8I,b9I)
var cDJ=_mz(z,'image',['class',41,'src',1],[],e,s,gg)
_(e8I,cDJ)
_(c3I,e8I)
}
o2I.wxXCkey=1
c3I.wxXCkey=1
_(lQI,h1I)
}
var aRI=_v()
_(oPI,aRI)
if(_oz(z,43,e,s,gg)){aRI.wxVkey=1
var hEJ=_mz(z,'view',['bindtap',44,'class',1],[],e,s,gg)
var oFJ=_n('view')
var cGJ=_oz(z,46,e,s,gg)
_(oFJ,cGJ)
var oHJ=_n('text')
_rz(z,oHJ,'class',47,e,s,gg)
var lIJ=_oz(z,48,e,s,gg)
_(oHJ,lIJ)
_(oFJ,oHJ)
var aJJ=_oz(z,49,e,s,gg)
_(oFJ,aJJ)
_(hEJ,oFJ)
var tKJ=_mz(z,'image',['class',50,'src',1],[],e,s,gg)
_(hEJ,tKJ)
_(aRI,hEJ)
}
lQI.wxXCkey=1
aRI.wxXCkey=1
_(cAI,oPI)
var oBI=_v()
_(cAI,oBI)
if(_oz(z,52,e,s,gg)){oBI.wxVkey=1
var eLJ=_mz(z,'popup',['bind:tapclose',53,'hasMask',1,'info',2],[],e,s,gg)
var bMJ=_n('view')
_rz(z,bMJ,'class',56,e,s,gg)
var oNJ=_n('view')
_rz(z,oNJ,'class',57,e,s,gg)
var xOJ=_v()
_(oNJ,xOJ)
var oPJ=function(cRJ,fQJ,hSJ,gg){
var cUJ=_mz(z,'item',['bind:onCountDownFinish',62,'cityId',1,'isLastChild',2,'item',3,'performanceId',4],[],cRJ,fQJ,gg)
_(hSJ,cUJ)
return hSJ
}
xOJ.wxXCkey=4
_2z(z,60,oPJ,e,s,gg,xOJ,'item','index','productId')
_(bMJ,oNJ)
_(eLJ,bMJ)
_(oBI,eLJ)
}
oBI.wxXCkey=1
oBI.wxXCkey=3
_(r,cAI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/group-buying/index.wxml'] = [$gwx16_XC_10, './pages/show/detail/components/category/group-buying/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/group-buying/index.wxml'] = $gwx16_XC_10( './pages/show/detail/components/category/group-buying/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/category/group-buying/index.wxss'] = setCssToHead([".",[1],"category-group-buying{background-image:linear-gradient(179deg,#ffdfdf 33%,#f6f6f6);margin-bottom:",[0,8],";padding:",[0,0]," ",[0,8]," ",[0,8],"}\n.",[1],"category-group-buying .",[1],"header{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,64],";-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,0]," ",[0,22],"}\n.",[1],"category-group-buying .",[1],"header .",[1],"header-title{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"category-group-buying .",[1],"header .",[1],"header-title .",[1],"image{height:",[0,30],";width:",[0,146],"}\n.",[1],"category-group-buying .",[1],"header .",[1],"header-sub-title .",[1],"list{display:-webkit-flex;display:flex}\n.",[1],"category-group-buying .",[1],"header .",[1],"header-sub-title .",[1],"list .",[1],"list-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-right:",[0,16],"}\n.",[1],"category-group-buying .",[1],"header .",[1],"header-sub-title .",[1],"list .",[1],"list-item:last-child{margin-right:",[0,0],"}\n.",[1],"category-group-buying .",[1],"header .",[1],"header-sub-title .",[1],"list .",[1],"list-item .",[1],"image{height:",[0,22],";margin-right:",[0,8],";width:",[0,22],"}\n.",[1],"category-group-buying .",[1],"header .",[1],"header-sub-title .",[1],"list .",[1],"list-item wx-text{color:#f03d37;font-size:",[0,22],"}\n.",[1],"category-group-buying .",[1],"content{background:#fff;border-radius:",[0,20],"}\n.",[1],"category-group-buying .",[1],"content.",[1],"only-one-item{padding-bottom:",[0,20],"}\n.",[1],"category-group-buying .",[1],"show-all-group-buying,.",[1],"category-group-buying .",[1],"show-up-down{color:#f03d37;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,22],";-webkit-justify-content:center;justify-content:center;line-height:",[0,22],";padding:",[0,22]," ",[0,0]," ",[0,20],"}\n.",[1],"category-group-buying .",[1],"show-all-group-buying .",[1],"number,.",[1],"category-group-buying .",[1],"show-up-down .",[1],"number{display:inline-block;margin:",[0,0]," ",[0,8],"}\n.",[1],"category-group-buying .",[1],"show-all-group-buying wx-image,.",[1],"category-group-buying .",[1],"show-up-down wx-image{height:",[0,24],";margin-left:",[0,4],";width:",[0,24],"}\n.",[1],"category-group-buying .",[1],"show-all-group-buying wx-image.",[1],"down,.",[1],"category-group-buying .",[1],"show-up-down wx-image.",[1],"down{-webkit-transform:rotate(180deg);transform:rotate(180deg)}\n.",[1],"category-group-buying .",[1],"show-all-group-buying wx-image.",[1],"right,.",[1],"category-group-buying .",[1],"show-up-down wx-image.",[1],"right{-webkit-transform:rotate(90deg);transform:rotate(90deg)}\n.",[1],"category-group-buying .",[1],"show-all-group-buying .",[1],"show-up-down wx-view,.",[1],"category-group-buying .",[1],"show-up-down .",[1],"show-up-down wx-view{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"category-group-buying .",[1],"show-all-group-buying.",[1],"only-one-item,.",[1],"category-group-buying .",[1],"show-up-down.",[1],"only-one-item{padding-bottom:",[0,20],"}\n.",[1],"category-group-buying .",[1],"show-up-down wx-view{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"category-group-buying.",[1],"only-one-item{padding-bottom:",[0,20],"}\n.",[1],"category-group-buying .",[1],"all-group-buying{padding-bottom:",[0,68],"}\n.",[1],"category-group-buying .",[1],"popup .",[1],"category-show-list{padding-left:",[0,8],";padding-right:",[0,8],"}\n.",[1],"category-group-buying .",[1],"popup .",[1],"category-show-list wx-li:first-child{padding-top:",[0,30],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/category/group-buying/index.wxss:1:2945)",{path:"./pages/show/detail/components/category/group-buying/index.wxss"});
}$gwx16_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_11 || [];
function gz$gwx16_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([a,[3,'group-buying-item '],[[2,'?:'],[[7],[3,'isLastChild']],[1,'last-child'],[1,'']]])
Z([3,'left-info'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'item']],[3,'productName']]])
Z([3,'labels__wrapper'])
Z([3,'labels'])
Z([3,'lIndex'])
Z([3,'lItem'])
Z([[7],[3,'limitLabels']])
Z([3,'productId'])
Z([3,'label-item'])
Z([3,'item-text'])
Z([a,[[6],[[7],[3,'lItem']],[3,'title']]])
Z([[2,'!=='],[[7],[3,'lIndex']],[[2,'-'],[[6],[[7],[3,'limitLabels']],[3,'length']],[1,1]]])
Z([3,'divider'])
Z([[6],[[7],[3,'item']],[3,'sellNumDesc']])
Z([3,'sale'])
Z([a,[3,'已售'],[[6],[[7],[3,'item']],[3,'sellNumDesc']]])
Z([3,'right-btn'])
Z([3,'price-group'])
Z([3,'price'])
Z([3,'currency'])
Z([3,'¥'])
Z([a,[[6],[[7],[3,'item']],[3,'sellPrice']]])
Z([3,'discount__wrapper'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'sellPrice']],[[6],[[7],[3,'item']],[3,'storePrice']]])
Z([3,'delete-price'])
Z([a,z[23],[[6],[[7],[3,'item']],[3,'storePrice']]])
Z(z[26])
Z([3,'discount'])
Z([a,[[6],[[7],[3,'item']],[3,'priceDiscount']],[3,'折']])
Z([3,'on-sale'])
Z([[2,'!'],[[7],[3,'timeIsEnd']]])
Z([3,'time-not-end'])
Z([3,'show'])
Z([a,[[7],[3,'sellDate']]])
Z(z[35])
Z([a,[[7],[3,'sellTime']],[3,'开抢']])
Z([[7],[3,'timeIsEnd']])
Z([3,'time-end'])
Z([3,'buy'])
Z([3,'立抢'])
Z([3,'category-count-down-text'])
Z([[7],[3,'item']])
Z([3,'onCountDownFinish'])
Z([[6],[[7],[3,'item']],[3,'currentTime']])
Z([[6],[[7],[3,'item']],[3,'endTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_11=true;
var x=['./pages/show/detail/components/category/group-buying/item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_11_1()
var lWJ=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var aXJ=_n('view')
_rz(z,aXJ,'class',2,e,s,gg)
var tYJ=_n('view')
_rz(z,tYJ,'class',3,e,s,gg)
var eZJ=_oz(z,4,e,s,gg)
_(tYJ,eZJ)
_(aXJ,tYJ)
var b1J=_n('view')
_rz(z,b1J,'class',5,e,s,gg)
var x3J=_n('view')
_rz(z,x3J,'class',6,e,s,gg)
var o4J=_v()
_(x3J,o4J)
var f5J=function(h7J,c6J,o8J,gg){
var o0J=_n('view')
_rz(z,o0J,'class',11,h7J,c6J,gg)
var aBK=_n('text')
_rz(z,aBK,'class',12,h7J,c6J,gg)
var tCK=_oz(z,13,h7J,c6J,gg)
_(aBK,tCK)
_(o0J,aBK)
var lAK=_v()
_(o0J,lAK)
if(_oz(z,14,h7J,c6J,gg)){lAK.wxVkey=1
var eDK=_n('text')
_rz(z,eDK,'class',15,h7J,c6J,gg)
_(lAK,eDK)
}
lAK.wxXCkey=1
_(o8J,o0J)
return o8J
}
o4J.wxXCkey=2
_2z(z,9,f5J,e,s,gg,o4J,'lItem','lIndex','productId')
_(b1J,x3J)
var o2J=_v()
_(b1J,o2J)
if(_oz(z,16,e,s,gg)){o2J.wxVkey=1
var bEK=_n('view')
_rz(z,bEK,'class',17,e,s,gg)
var oFK=_oz(z,18,e,s,gg)
_(bEK,oFK)
_(o2J,bEK)
}
o2J.wxXCkey=1
_(aXJ,b1J)
_(lWJ,aXJ)
var xGK=_n('view')
_rz(z,xGK,'class',19,e,s,gg)
var oHK=_n('view')
_rz(z,oHK,'class',20,e,s,gg)
var fIK=_n('view')
_rz(z,fIK,'class',21,e,s,gg)
var cJK=_n('text')
_rz(z,cJK,'class',22,e,s,gg)
var hKK=_oz(z,23,e,s,gg)
_(cJK,hKK)
_(fIK,cJK)
var oLK=_oz(z,24,e,s,gg)
_(fIK,oLK)
_(oHK,fIK)
var cMK=_n('view')
_rz(z,cMK,'class',25,e,s,gg)
var oNK=_v()
_(cMK,oNK)
if(_oz(z,26,e,s,gg)){oNK.wxVkey=1
var aPK=_n('view')
_rz(z,aPK,'class',27,e,s,gg)
var tQK=_oz(z,28,e,s,gg)
_(aPK,tQK)
_(oNK,aPK)
}
var lOK=_v()
_(cMK,lOK)
if(_oz(z,29,e,s,gg)){lOK.wxVkey=1
var eRK=_n('view')
_rz(z,eRK,'class',30,e,s,gg)
var bSK=_n('view')
var oTK=_oz(z,31,e,s,gg)
_(bSK,oTK)
_(eRK,bSK)
_(lOK,eRK)
}
oNK.wxXCkey=1
lOK.wxXCkey=1
_(oHK,cMK)
_(xGK,oHK)
var xUK=_n('view')
_rz(z,xUK,'class',32,e,s,gg)
var oVK=_v()
_(xUK,oVK)
if(_oz(z,33,e,s,gg)){oVK.wxVkey=1
var cXK=_n('view')
_rz(z,cXK,'class',34,e,s,gg)
var hYK=_n('view')
_rz(z,hYK,'class',35,e,s,gg)
var oZK=_oz(z,36,e,s,gg)
_(hYK,oZK)
_(cXK,hYK)
var c1K=_n('view')
_rz(z,c1K,'class',37,e,s,gg)
var o2K=_oz(z,38,e,s,gg)
_(c1K,o2K)
_(cXK,c1K)
_(oVK,cXK)
}
var fWK=_v()
_(xUK,fWK)
if(_oz(z,39,e,s,gg)){fWK.wxVkey=1
var l3K=_n('view')
_rz(z,l3K,'class',40,e,s,gg)
var a4K=_n('view')
_rz(z,a4K,'class',41,e,s,gg)
var t5K=_oz(z,42,e,s,gg)
_(a4K,t5K)
_(l3K,a4K)
var e6K=_n('view')
_rz(z,e6K,'class',43,e,s,gg)
var b7K=_v()
_(e6K,b7K)
if(_oz(z,44,e,s,gg)){b7K.wxVkey=1
var o8K=_mz(z,'group-purchase-count-down',['isCategory',-1,'bind:onCountDownFinish',45,'currentTime',1,'endTime',2],[],e,s,gg)
_(b7K,o8K)
}
b7K.wxXCkey=1
b7K.wxXCkey=3
_(l3K,e6K)
_(fWK,l3K)
}
oVK.wxXCkey=1
fWK.wxXCkey=1
fWK.wxXCkey=3
_(xGK,xUK)
_(lWJ,xGK)
_(r,lWJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/group-buying/item/index.wxml'] = [$gwx16_XC_11, './pages/show/detail/components/category/group-buying/item/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/group-buying/item/index.wxml'] = $gwx16_XC_11( './pages/show/detail/components/category/group-buying/item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/category/group-buying/item/index.wxss'] = setCssToHead(["@font-face{font-family:DINPro-Bold;src:url(https://obj.pipi.cn/festatic/common/media/1653900797816-DINPro-Bold.OTF)}\n.",[1],"center__v{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"center__h{left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"group-buying-item{border-bottom:",[0,1]," solid #efefef;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,0]," ",[0,22],";padding:",[0,20]," 0}\n.",[1],"group-buying-item.",[1],"last-child{border-bottom:0;padding-bottom:",[0,0],"}\n.",[1],"group-buying-item .",[1],"left-info{-webkit-flex:1;flex:1;overflow:hidden}\n.",[1],"group-buying-item .",[1],"title{color:#222;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;line-height:",[0,32],";margin-bottom:",[0,6],";overflow:hidden;text-align:left;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"group-buying-item .",[1],"labels__wrapper{color:#999;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;line-height:",[0,28],"}\n.",[1],"group-buying-item .",[1],"labels__wrapper,.",[1],"group-buying-item .",[1],"labels__wrapper .",[1],"labels{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;overflow:hidden;white-space:nowrap}\n.",[1],"group-buying-item .",[1],"labels__wrapper .",[1],"labels .",[1],"label-item .",[1],"divider{background:#ccc;display:inline-block;height:",[0,16],";margin-left:",[0,8],";margin-right:",[0,8],";width:",[0,1],"}\n.",[1],"group-buying-item .",[1],"labels__wrapper .",[1],"sale{margin-left:",[0,24],"}\n.",[1],"group-buying-item .",[1],"right-btn{-webkit-align-items:center;align-items:center;background:#ffefef;border-radius:",[0,200],";display:-webkit-flex;display:flex;height:",[0,72],"}\n.",[1],"group-buying-item .",[1],"right-btn .",[1],"price-group{-webkit-align-items:flex-start;align-items:flex-start;border-radius:",[0,200]," ",[0,0]," ",[0,0]," ",[0,200],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;padding:",[0,4]," ",[0,0]," ",[0,10]," ",[0,20],";width:",[0,135],"}\n.",[1],"group-buying-item .",[1],"right-btn .",[1],"price-group .",[1],"price{color:#f03d37;font-family:DINPro-Bold;font-size:",[0,32],";line-height:",[0,32],"}\n.",[1],"group-buying-item .",[1],"right-btn .",[1],"price-group .",[1],"price .",[1],"currency{font-size:",[0,24],";line-height:",[0,24],"}\n.",[1],"group-buying-item .",[1],"right-btn .",[1],"price-group .",[1],"discount__wrapper{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-top:",[0,4],"}\n.",[1],"group-buying-item .",[1],"right-btn .",[1],"price-group .",[1],"discount__wrapper .",[1],"delete-price{color:#999;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;line-height:",[0,20],";margin-right:",[0,6],";text-decoration:line-through}\n.",[1],"group-buying-item .",[1],"right-btn .",[1],"price-group .",[1],"discount__wrapper .",[1],"discount{-webkit-align-items:center;align-items:center;color:#f03d37;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,18],";font-weight:500;-webkit-justify-content:center;justify-content:center;line-height:",[0,24],";padding:",[0,0]," ",[0,4],";position:relative}\n.",[1],"group-buying-item .",[1],"right-btn .",[1],"price-group .",[1],"discount__wrapper .",[1],"discount:after{border:",[0,2]," solid #ff7a76;border-radius:",[0,8],";content:\x22\x22;height:190%;left:0;pointer-events:none;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:190%}\n.",[1],"group-buying-item .",[1],"right-btn .",[1],"on-sale{-webkit-align-items:center;align-items:center;border-radius:",[0,0]," ",[0,200]," ",[0,200]," 0;display:-webkit-flex;display:flex;height:",[0,72],";-webkit-justify-content:center;justify-content:center;width:",[0,161],"}\n.",[1],"group-buying-item .",[1],"right-btn .",[1],"on-sale .",[1],"time-not-end{-webkit-align-items:flex-end;align-items:flex-end;background:url(https://p0.pipi.cn/rock/prod/common/image/47c8dc5468c77355d73aaddfcca4663c.png?imageMogr2/thumbnail/2500x2500%3E)no-repeat 50%;background-size:",[0,161]," ",[0,72],";font-size:",[0,22],";line-height:",[0,26],";padding-right:",[0,20],";text-align:center}\n.",[1],"group-buying-item .",[1],"right-btn .",[1],"on-sale .",[1],"time-end,.",[1],"group-buying-item .",[1],"right-btn .",[1],"on-sale .",[1],"time-not-end{color:#fff;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-family:PingFangSC-Medium;font-weight:500;height:",[0,72],";-webkit-justify-content:center;justify-content:center;width:",[0,161],"}\n.",[1],"group-buying-item .",[1],"right-btn .",[1],"on-sale .",[1],"time-end{-webkit-align-items:center;align-items:center;background:url(https://p0.pipi.cn/rock/prod/common/image/31d41d47835c35d0ec42995fe27519f8.png?imageMogr2/thumbnail/2500x2500%3E)no-repeat 50%;background-size:",[0,161]," ",[0,72],";font-size:",[0,26],";padding-left:",[0,20],";text-align:left}\n.",[1],"group-buying-item .",[1],"right-btn .",[1],"on-sale .",[1],"time-end .",[1],"category-count-down-text{color:#fb3e26;font-family:DIN-Bold;font-size:.625rem;font-weight:500;line-height:.625rem;text-align:left;white-space:nowrap}\n",],undefined,{path:"./pages/show/detail/components/category/group-buying/item/index.wxss"});
}$gwx16_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_12 || [];
function gz$gwx16_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'click'])
Z([a,[3,'category-showServiceCon '],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,'detail']],[1,'detailCon'],[1,'']]])
Z([3,'left'])
Z([3,'leftWrapper'])
Z(z[3])
Z([[7],[3,'serviceTitleList']])
Z([3,'type'])
Z([3,'item'])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,11]],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,7]]],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,8]],[[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'不支持开发票']]]])
Z([3,'icon'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/49d6664641a161fa6d4a0216a7ebd3b9.png?imageMogr2/thumbnail/2500x2500%3E'])
Z(z[9])
Z([3,'https://obj.pipi.cn/festatic/common/media/1661154283700-service_support.png'])
Z([a,[[6],[[7],[3,'item']],[3,'key']]])
Z([[7],[3,'showMask']])
Z([3,'mask'])
Z([3,'right'])
Z([3,''])
Z(z[9])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/4f6645da8bd6be2523bbc1a479d1fac9.png?imageMogr2/thumbnail/2500x2500%3E'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_12=true;
var x=['./pages/show/detail/components/category/service-title/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_12_1()
var o0K=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var cBL=_mz(z,'view',['class',2,'id',1,'ref',2],[],e,s,gg)
var hCL=_v()
_(cBL,hCL)
var oDL=function(oFL,cEL,lGL,gg){
var tIL=_n('view')
_rz(z,tIL,'class',7,oFL,cEL,gg)
var eJL=_v()
_(tIL,eJL)
if(_oz(z,8,oFL,cEL,gg)){eJL.wxVkey=1
var bKL=_mz(z,'image',['class',9,'src',1],[],oFL,cEL,gg)
_(eJL,bKL)
}
else{eJL.wxVkey=2
var oLL=_mz(z,'image',['class',11,'src',1],[],oFL,cEL,gg)
_(eJL,oLL)
}
var xML=_oz(z,13,oFL,cEL,gg)
_(tIL,xML)
eJL.wxXCkey=1
_(lGL,tIL)
return lGL
}
hCL.wxXCkey=2
_2z(z,5,oDL,e,s,gg,hCL,'item','index','type')
_(o0K,cBL)
var fAL=_v()
_(o0K,fAL)
if(_oz(z,14,e,s,gg)){fAL.wxVkey=1
var oNL=_n('view')
_rz(z,oNL,'class',15,e,s,gg)
_(fAL,oNL)
}
var fOL=_n('view')
_rz(z,fOL,'class',16,e,s,gg)
var cPL=_mz(z,'image',['alt',17,'class',1,'src',2],[],e,s,gg)
_(fOL,cPL)
_(o0K,fOL)
fAL.wxXCkey=1
_(r,o0K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/service-title/index.wxml'] = [$gwx16_XC_12, './pages/show/detail/components/category/service-title/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/service-title/index.wxml'] = $gwx16_XC_12( './pages/show/detail/components/category/service-title/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/category/service-title/index.wxss'] = setCssToHead([".",[1],"center__v{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"center__h{left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"category-showServiceCon{-webkit-align-items:center;align-items:center;background:#fff;display:-webkit-flex;display:flex;height:",[0,66],";-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:",[0,16],";padding-left:",[0,30],";padding-right:",[0,22],";position:relative}\n.",[1],"category-showServiceCon .",[1],"mask{background-image:linear-gradient(90deg,hsla(0,0%,100%,0),rgba(0,0,0,.04));height:100%;position:absolute;right:",[0,60],";top:0;width:",[0,40],"}\n.",[1],"category-showServiceCon .",[1],"left{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-right:",[0,48],";overflow-x:scroll}\n.",[1],"category-showServiceCon .",[1],"left::-webkit-scrollbar{display:none}\n.",[1],"category-showServiceCon .",[1],"left .",[1],"item{-webkit-align-items:center;align-items:center;color:#222;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,22],";margin-right:",[0,24],";white-space:nowrap}\n.",[1],"category-showServiceCon .",[1],"left .",[1],"item .",[1],"icon{height:",[0,22],";margin-right:",[0,6],";width:",[0,22],"}\n.",[1],"category-showServiceCon .",[1],"right{height:",[0,32],"}\n.",[1],"category-showServiceCon .",[1],"right .",[1],"icon{height:",[0,32],";width:",[0,32],"}\n",],undefined,{path:"./pages/show/detail/components/category/service-title/index.wxss"});
}$gwx16_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_13 || [];
function gz$gwx16_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'click'])
Z([3,'category-showAddressCon'])
Z([3,'left'])
Z([3,'showName'])
Z([a,[[7],[3,'shopName']]])
Z([3,'adress'])
Z([a,[[7],[3,'cityName']],[3,' '],[[7],[3,'address']]])
Z([[2,'!'],[[7],[3,'isFromMtwxapp']]])
Z([3,'right'])
Z([3,'text'])
Z([3,'路线'])
Z([3,''])
Z([3,'icon'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/4f6645da8bd6be2523bbc1a479d1fac9.png?imageMogr2/thumbnail/2500x2500%3E'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_13=true;
var x=['./pages/show/detail/components/category/show-adress/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_13_1()
var oRL=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oTL=_n('view')
_rz(z,oTL,'class',2,e,s,gg)
var lUL=_n('view')
_rz(z,lUL,'class',3,e,s,gg)
var aVL=_oz(z,4,e,s,gg)
_(lUL,aVL)
_(oTL,lUL)
var tWL=_n('view')
_rz(z,tWL,'class',5,e,s,gg)
var eXL=_oz(z,6,e,s,gg)
_(tWL,eXL)
_(oTL,tWL)
_(oRL,oTL)
var cSL=_v()
_(oRL,cSL)
if(_oz(z,7,e,s,gg)){cSL.wxVkey=1
var bYL=_n('view')
_rz(z,bYL,'class',8,e,s,gg)
var oZL=_n('view')
_rz(z,oZL,'class',9,e,s,gg)
var x1L=_oz(z,10,e,s,gg)
_(oZL,x1L)
_(bYL,oZL)
var o2L=_mz(z,'image',['alt',11,'class',1,'src',2],[],e,s,gg)
_(bYL,o2L)
_(cSL,bYL)
}
cSL.wxXCkey=1
_(r,oRL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/show-adress/index.wxml'] = [$gwx16_XC_13, './pages/show/detail/components/category/show-adress/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/show-adress/index.wxml'] = $gwx16_XC_13( './pages/show/detail/components/category/show-adress/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/category/show-adress/index.wxss'] = setCssToHead([".",[1],"center__v{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"center__h{left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"category-showAddressCon{-webkit-align-items:center;align-items:center;background:#fff;border-top-left-radius:",[0,24],";border-top-right-radius:",[0,24],";display:-webkit-flex;display:flex;height:",[0,108],";-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,-24],";padding-left:",[0,30],";padding-right:",[0,22],";position:relative;z-index:3}\n.",[1],"category-showAddressCon .",[1],"left{-webkit-align-items:baseline;align-items:baseline;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;white-space:nowrap}\n.",[1],"category-showAddressCon .",[1],"left .",[1],"showName{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:600}\n.",[1],"category-showAddressCon .",[1],"left .",[1],"adress,.",[1],"category-showAddressCon .",[1],"left .",[1],"showName{overflow:hidden;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:calc(100%)}\n.",[1],"category-showAddressCon .",[1],"left .",[1],"adress{color:#999;font-family:PingFangSC-Regular;font-size:",[0,22],";margin-top:",[0,8],"}\n.",[1],"category-showAddressCon .",[1],"right{-webkit-align-items:center;align-items:center;color:#666;display:-webkit-flex;display:flex;-webkit-flex:",[0,0]," ",[0,0]," ",[0,80],";flex:",[0,0]," ",[0,0]," ",[0,80],";font-size:",[0,22],";-webkit-justify-content:end;justify-content:end}\n.",[1],"category-showAddressCon .",[1],"right .",[1],"text{line-height:",[0,32],"}\n.",[1],"category-showAddressCon .",[1],"right .",[1],"icon{height:",[0,32],";width:",[0,32],"}\n",],undefined,{path:"./pages/show/detail/components/category/show-adress/index.wxss"});
}$gwx16_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_14 || [];
function gz$gwx16_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'nameAll'])
Z([[7],[3,'tooltipStyle']])
Z([a,[[7],[3,'content']]])
Z([3,'css-arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_14=true;
var x=['./pages/show/detail/components/category/tool-tip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_14_1()
var c4L=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var h5L=_oz(z,2,e,s,gg)
_(c4L,h5L)
var o6L=_n('view')
_rz(z,o6L,'class',3,e,s,gg)
_(c4L,o6L)
_(r,c4L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/category/tool-tip/index.wxml'] = [$gwx16_XC_14, './pages/show/detail/components/category/tool-tip/index.wxml'];else __wxAppCode__['pages/show/detail/components/category/tool-tip/index.wxml'] = $gwx16_XC_14( './pages/show/detail/components/category/tool-tip/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/category/tool-tip/index.wxss'] = setCssToHead([],undefined,{path:"./pages/show/detail/components/category/tool-tip/index.wxss"});
}$gwx16_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_15 || [];
function gz$gwx16_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toComment'])
Z([3,'comment-item'])
Z([3,'item-header flex'])
Z([3,'header-left'])
Z([3,'flex'])
Z([3,'head-icon'])
Z([[6],[[7],[3,'commentData']],[3,'userAvatar']])
Z([3,'header-desc'])
Z([3,'header-name'])
Z([a,[[2,'||'],[[6],[[7],[3,'commentData']],[3,'userNickName']],[[6],[[7],[3,'commentData']],[3,'userName']]]])
Z([a,[3,'header-info '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'commentData']],[3,'featured']],[1,1]],[1,'header-info-min'],[1,'']]])
Z([a,[[7],[3,'info']]])
Z([3,'stars flex'])
Z([3,'star-text'])
Z([3,'打分'])
Z([[7],[3,'stars']])
Z([3,'star'])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'commentData']],[3,'featured']],[1,1]])
Z([3,'header-right'])
Z([3,'https://p0.meituan.net/scarlett/86f57366cf36981370c08bf98312ebe529876.png'])
Z([3,'item-body'])
Z([3,'text-ellipsis'])
Z([a,[3,'text1 '],[[2,'?:'],[[7],[3,'isShowMore']],[1,'show-more'],[1,'']]])
Z([a,[[6],[[7],[3,'commentData']],[3,'textContent']]])
Z([[2,'&&'],[[7],[3,'isOverFlow']],[[2,'!'],[[7],[3,'isShowMore']]]])
Z([3,'more-btn'])
Z([3,'更多'])
Z([3,'text2'])
Z([a,z[24][1]])
Z([3,'images-wrapper'])
Z([3,'img-wrapper'])
Z([[7],[3,'list']])
Z([3,'previewImage'])
Z([3,'img'])
Z(z[17])
Z([3,'aspectFill'])
Z(z[17])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,3]])
Z([3,'more-images'])
Z([3,'img-icon'])
Z([3,'https://p0.meituan.net/scarlett/739b9f5354cfef991b707fbe2659340f643.png'])
Z([a,[[6],[[7],[3,'list']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_15=true;
var x=['./pages/show/detail/components/comment-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_15_1()
var o8L=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var l9L=_n('view')
_rz(z,l9L,'class',2,e,s,gg)
var tAM=_n('view')
_rz(z,tAM,'class',3,e,s,gg)
var eBM=_n('view')
_rz(z,eBM,'class',4,e,s,gg)
var bCM=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(eBM,bCM)
var oDM=_n('view')
_rz(z,oDM,'class',7,e,s,gg)
var xEM=_n('view')
_rz(z,xEM,'class',8,e,s,gg)
var oFM=_oz(z,9,e,s,gg)
_(xEM,oFM)
_(oDM,xEM)
var fGM=_n('view')
_rz(z,fGM,'class',10,e,s,gg)
var cHM=_oz(z,11,e,s,gg)
_(fGM,cHM)
_(oDM,fGM)
_(eBM,oDM)
_(tAM,eBM)
var hIM=_n('view')
_rz(z,hIM,'class',12,e,s,gg)
var oJM=_n('span')
_rz(z,oJM,'class',13,e,s,gg)
var cKM=_oz(z,14,e,s,gg)
_(oJM,cKM)
_(hIM,oJM)
var oLM=_v()
_(hIM,oLM)
var lMM=function(tOM,aNM,ePM,gg){
var oRM=_mz(z,'image',['class',16,'src',1],[],tOM,aNM,gg)
_(ePM,oRM)
return ePM
}
oLM.wxXCkey=2
_2z(z,15,lMM,e,s,gg,oLM,'item','index','')
_(tAM,hIM)
_(l9L,tAM)
var a0L=_v()
_(l9L,a0L)
if(_oz(z,18,e,s,gg)){a0L.wxVkey=1
var xSM=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(a0L,xSM)
}
a0L.wxXCkey=1
_(o8L,l9L)
var oTM=_n('view')
_rz(z,oTM,'class',21,e,s,gg)
var fUM=_n('view')
_rz(z,fUM,'class',22,e,s,gg)
var cVM=_n('view')
_rz(z,cVM,'class',23,e,s,gg)
var oXM=_oz(z,24,e,s,gg)
_(cVM,oXM)
var hWM=_v()
_(cVM,hWM)
if(_oz(z,25,e,s,gg)){hWM.wxVkey=1
var cYM=_n('view')
_rz(z,cYM,'class',26,e,s,gg)
var oZM=_oz(z,27,e,s,gg)
_(cYM,oZM)
_(hWM,cYM)
}
hWM.wxXCkey=1
_(fUM,cVM)
var l1M=_n('view')
_rz(z,l1M,'class',28,e,s,gg)
var a2M=_oz(z,29,e,s,gg)
_(l1M,a2M)
_(fUM,l1M)
_(oTM,fUM)
var t3M=_n('view')
_rz(z,t3M,'class',30,e,s,gg)
var e4M=_n('view')
_rz(z,e4M,'class',31,e,s,gg)
var o6M=_v()
_(e4M,o6M)
var x7M=function(f9M,o8M,c0M,gg){
var oBN=_mz(z,'image',['catchtap',33,'class',1,'data-src',2,'mode',3,'src',4],[],f9M,o8M,gg)
_(c0M,oBN)
return c0M
}
o6M.wxXCkey=2
_2z(z,32,x7M,e,s,gg,o6M,'item','index','')
var b5M=_v()
_(e4M,b5M)
if(_oz(z,38,e,s,gg)){b5M.wxVkey=1
var cCN=_n('view')
_rz(z,cCN,'class',39,e,s,gg)
var oDN=_mz(z,'image',['class',40,'src',1],[],e,s,gg)
_(cCN,oDN)
var lEN=_n('span')
var aFN=_oz(z,42,e,s,gg)
_(lEN,aFN)
_(cCN,lEN)
_(b5M,cCN)
}
b5M.wxXCkey=1
_(t3M,e4M)
_(oTM,t3M)
_(o8L,oTM)
_(r,o8L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/comment-item/index.wxml'] = [$gwx16_XC_15, './pages/show/detail/components/comment-item/index.wxml'];else __wxAppCode__['pages/show/detail/components/comment-item/index.wxml'] = $gwx16_XC_15( './pages/show/detail/components/comment-item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/comment-item/index.wxss'] = setCssToHead([".",[1],"comment-item{padding:",[0,40]," 0 ",[0,26],";text-align:left;width:100%}\n.",[1],"comment-item .",[1],"flex{display:-webkit-flex;display:flex}\n.",[1],"comment-item .",[1],"item-header{-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"comment-item .",[1],"item-header .",[1],"header-left .",[1],"head-icon{background:#eee;border-radius:",[0,42],";height:",[0,84],";width:",[0,84],"}\n.",[1],"comment-item .",[1],"item-header .",[1],"header-left .",[1],"header-desc{margin-left:",[0,20],"}\n.",[1],"comment-item .",[1],"item-header .",[1],"header-left .",[1],"header-desc .",[1],"header-name{color:#496a8b;font-family:PingFangSC-Regular;font-size:",[0,30],";font-weight:400;line-height:",[0,42],"}\n.",[1],"comment-item .",[1],"item-header .",[1],"header-left .",[1],"header-desc .",[1],"header-info{color:#888;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,34],";margin-top:",[0,6],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,600],";word-break:break-all}\n.",[1],"comment-item .",[1],"item-header .",[1],"header-left .",[1],"header-desc .",[1],"header-info-min{width:",[0,460],"}\n.",[1],"comment-item .",[1],"item-header .",[1],"header-left .",[1],"stars{-webkit-align-items:center;align-items:center;height:",[0,28],";margin-top:",[0,20],"}\n.",[1],"comment-item .",[1],"item-header .",[1],"header-left .",[1],"stars .",[1],"star-text{color:#666;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;margin-right:",[0,12],"}\n.",[1],"comment-item .",[1],"item-header .",[1],"header-left .",[1],"stars .",[1],"star{height:",[0,24],";margin-right:",[0,6],";width:",[0,24],"}\n.",[1],"comment-item .",[1],"item-header .",[1],"header-right{height:",[0,120],";width:",[0,120],"}\n.",[1],"comment-item .",[1],"item-body{margin-top:",[0,20],"}\n.",[1],"comment-item .",[1],"item-body .",[1],"img-wrapper{border-radius:",[0,16],";display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;margin-top:",[0,24],";max-height:",[0,224],";overflow:hidden;position:relative}\n.",[1],"comment-item .",[1],"item-body .",[1],"img-wrapper .",[1],"img{height:",[0,224],";margin:",[0,10]," ",[0,9]," 0 0;width:",[0,224],"}\n.",[1],"comment-item .",[1],"item-body .",[1],"img-wrapper .",[1],"img:nth-child(1),.",[1],"comment-item .",[1],"item-body .",[1],"img-wrapper .",[1],"img:nth-child(2),.",[1],"comment-item .",[1],"item-body .",[1],"img-wrapper .",[1],"img:nth-child(3){margin-top:0}\n.",[1],"comment-item .",[1],"item-body .",[1],"img-wrapper .",[1],"img:nth-child(3n+3){margin-right:0}\n.",[1],"comment-item .",[1],"item-body .",[1],"img-wrapper .",[1],"more-images{-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.63)!important;border-radius:",[0,24],";bottom:",[0,16],";color:#fff;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;height:",[0,40],";letter-spacing:0;line-height:1;padding:0 ",[0,10],";position:absolute;right:",[0,16],";text-align:left}\n.",[1],"comment-item .",[1],"item-body .",[1],"img-wrapper .",[1],"more-images .",[1],"img-icon{height:",[0,24],";margin-right:",[0,4],";width:",[0,24],"}\n.",[1],"text-ellipsis{color:#333;font-family:PingFangSC-Regular;font-size:",[0,30],";font-weight:400;line-height:",[0,44],";text-align:justify}\n.",[1],"text-ellipsis .",[1],"text1{max-height:",[0,132],";overflow:hidden;position:relative;text-align:justify;width:",[0,690],";word-break:break-all}\n.",[1],"text-ellipsis .",[1],"text1.",[1],"show-more{max-height:none!important}\n.",[1],"text-ellipsis .",[1],"text1 .",[1],"more-btn{background:linear-gradient(90deg,hsla(0,0%,100%,0),#fff 40%,#fff);bottom:0;color:#6d9ddc;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;height:",[0,44],";line-height:",[0,44],";position:absolute;right:0;text-align:right;width:",[0,120],"}\n.",[1],"text-ellipsis .",[1],"text2{position:absolute;text-align:justify;top:",[0,-10000],";width:",[0,690],";word-break:break-all}\n",],undefined,{path:"./pages/show/detail/components/comment-item/index.wxss"});
}$gwx16_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_16 || [];
function gz$gwx16_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'comment-score-card '],[[2,'?:'],[[7],[3,'isGameProject']],[1,'game-project'],[1,'']]])
Z([3,'card-header'])
Z([3,'icon'])
Z([3,'https://p1.meituan.net/scarlett/7dff9c85390c34a57c9646bc6ee186452964.png'])
Z([3,'text'])
Z([3,'猫眼用户评分'])
Z([3,'showInfo'])
Z([3,'info-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/image/264593f44bddd504296e27020659e5a8.png'])
Z([[7],[3,'info']])
Z([3,'info'])
Z([3,'info-title flex-align-center'])
Z(z[5])
Z([3,'info-items row-direction'])
Z([3,'item'])
Z([3,'第一，演出评分以猫眼真实用户评价为依据，致力于客观反映真实口碑，真实观演用户，均可提交评价；'])
Z(z[14])
Z([3,'第二，作弊、与演出无关、包含不文明评论内容或猫眼平台认为不适宜公开发布的的评价不计入猫眼评分；'])
Z(z[14])
Z([3,'第三，需要足够数量的有效评价方可计算得出评分，否则无法显示评分；'])
Z([3,'triangle'])
Z([3,'card-body flex-align-center'])
Z([3,'body-left row-direction border-right'])
Z([3,'flex-align-center'])
Z([3,'num'])
Z([a,[[6],[[7],[3,'scoreInfo']],[3,'score']]])
Z([3,'unit'])
Z([a,[[2,'?:'],[[2,'>='],[[6],[[7],[3,'scoreInfo']],[3,'score']],[1,9]],[1,'超棒'],[[2,'?:'],[[2,'>='],[[6],[[7],[3,'scoreInfo']],[3,'score']],[1,7]],[1,'推荐'],[1,'']]]])
Z([3,'num-text flex-justifu-center'])
Z([a,[[2,'&&'],[[7],[3,'tabCounts']],[[6],[[7],[3,'tabCounts']],[3,'totalCount']]],[3,'人评分']])
Z([3,'toList'])
Z([3,'body-right'])
Z([a,[3,'height: '],[[7],[3,'height']]])
Z([[7],[3,'afterPushFirstcommentList']])
Z([[6],[[7],[3,'item']],[3,'commentId']])
Z([3,'scroll row-direction'])
Z([[7],[3,'style']])
Z([3,'comments'])
Z([a,[[6],[[7],[3,'item']],[3,'textContent']]])
Z([3,'user-stars'])
Z([3,'head-portrait flex-align-center'])
Z([3,'portrait'])
Z([[6],[[7],[3,'item']],[3,'userAvatar']])
Z([3,'nick-name flex-align-center'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'userName']],[1,'']]])
Z([3,'stars flex-align-center'])
Z([3,'i'])
Z([3,'star'])
Z([[6],[[7],[3,'stars']],[[7],[3,'index']]])
Z(z[47])
Z([[2,'+'],[[2,'+'],[[6],[[7],[3,'item']],[3,'commentId']],[[7],[3,'star']]],[[7],[3,'i']]])
Z([[7],[3,'star']])
Z([3,'isShowComment'])
Z([3,'more-icon'])
Z(z[2])
Z([3,'https://obj.pipi.cn/festatic/common/image/66efe34e1eec70636b86b990ecbca851.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_16=true;
var x=['./pages/show/detail/components/comment-score-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_16_1()
var eHN=_n('view')
_rz(z,eHN,'class',0,e,s,gg)
var bIN=_n('view')
_rz(z,bIN,'class',1,e,s,gg)
var xKN=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(bIN,xKN)
var oLN=_n('span')
_rz(z,oLN,'class',4,e,s,gg)
var fMN=_oz(z,5,e,s,gg)
_(oLN,fMN)
_(bIN,oLN)
var cNN=_mz(z,'image',['catchtap',6,'class',1,'src',2],[],e,s,gg)
_(bIN,cNN)
var oJN=_v()
_(bIN,oJN)
if(_oz(z,9,e,s,gg)){oJN.wxVkey=1
var hON=_n('view')
_rz(z,hON,'class',10,e,s,gg)
var oPN=_n('view')
_rz(z,oPN,'class',11,e,s,gg)
var cQN=_oz(z,12,e,s,gg)
_(oPN,cQN)
_(hON,oPN)
var oRN=_n('view')
_rz(z,oRN,'class',13,e,s,gg)
var lSN=_n('view')
_rz(z,lSN,'class',14,e,s,gg)
var aTN=_oz(z,15,e,s,gg)
_(lSN,aTN)
_(oRN,lSN)
var tUN=_n('view')
_rz(z,tUN,'class',16,e,s,gg)
var eVN=_oz(z,17,e,s,gg)
_(tUN,eVN)
_(oRN,tUN)
var bWN=_n('view')
_rz(z,bWN,'class',18,e,s,gg)
var oXN=_oz(z,19,e,s,gg)
_(bWN,oXN)
_(oRN,bWN)
_(hON,oRN)
_(oJN,hON)
}
var xYN=_n('view')
_rz(z,xYN,'class',20,e,s,gg)
_(bIN,xYN)
oJN.wxXCkey=1
_(eHN,bIN)
var oZN=_n('view')
_rz(z,oZN,'class',21,e,s,gg)
var f1N=_n('view')
_rz(z,f1N,'class',22,e,s,gg)
var c2N=_n('view')
_rz(z,c2N,'class',23,e,s,gg)
var h3N=_n('view')
_rz(z,h3N,'class',24,e,s,gg)
var o4N=_oz(z,25,e,s,gg)
_(h3N,o4N)
_(c2N,h3N)
var c5N=_n('view')
_rz(z,c5N,'class',26,e,s,gg)
var o6N=_oz(z,27,e,s,gg)
_(c5N,o6N)
_(c2N,c5N)
_(f1N,c2N)
var l7N=_n('view')
_rz(z,l7N,'class',28,e,s,gg)
var a8N=_oz(z,29,e,s,gg)
_(l7N,a8N)
_(f1N,l7N)
_(oZN,f1N)
var t9N=_mz(z,'view',['bindtap',30,'class',1,'style',2],[],e,s,gg)
var bAO=_v()
_(t9N,bAO)
var oBO=function(oDO,xCO,fEO,gg){
var hGO=_mz(z,'view',['class',35,'style',1],[],oDO,xCO,gg)
var oHO=_n('view')
_rz(z,oHO,'class',37,oDO,xCO,gg)
var cIO=_oz(z,38,oDO,xCO,gg)
_(oHO,cIO)
_(hGO,oHO)
var oJO=_n('view')
_rz(z,oJO,'class',39,oDO,xCO,gg)
var lKO=_n('view')
_rz(z,lKO,'class',40,oDO,xCO,gg)
var aLO=_mz(z,'image',['class',41,'src',1],[],oDO,xCO,gg)
_(lKO,aLO)
_(oJO,lKO)
var tMO=_n('view')
_rz(z,tMO,'class',43,oDO,xCO,gg)
var eNO=_oz(z,44,oDO,xCO,gg)
_(tMO,eNO)
_(oJO,tMO)
var bOO=_n('view')
_rz(z,bOO,'class',45,oDO,xCO,gg)
var oPO=_v()
_(bOO,oPO)
var xQO=function(fSO,oRO,cTO,gg){
var oVO=_mz(z,'image',['class',49,'key',1,'src',2],[],fSO,oRO,gg)
_(cTO,oVO)
return cTO
}
oPO.wxXCkey=2
_2z(z,48,xQO,oDO,xCO,gg,oPO,'star','i','')
_(oJO,bOO)
_(hGO,oJO)
_(fEO,hGO)
return fEO
}
bAO.wxXCkey=2
_2z(z,33,oBO,e,s,gg,bAO,'item','index','{{item.commentId}}')
var e0N=_v()
_(t9N,e0N)
if(_oz(z,52,e,s,gg)){e0N.wxVkey=1
var cWO=_n('view')
_rz(z,cWO,'class',53,e,s,gg)
var oXO=_mz(z,'image',['class',54,'src',1],[],e,s,gg)
_(cWO,oXO)
_(e0N,cWO)
}
e0N.wxXCkey=1
_(oZN,t9N)
_(eHN,oZN)
_(r,eHN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/comment-score-card/index.wxml'] = [$gwx16_XC_16, './pages/show/detail/components/comment-score-card/index.wxml'];else __wxAppCode__['pages/show/detail/components/comment-score-card/index.wxml'] = $gwx16_XC_16( './pages/show/detail/components/comment-score-card/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/comment-score-card/index.wxss'] = setCssToHead([".",[1],"game-project.",[1],"comment-score-card{background:rgba(220,217,255,.12);box-shadow:0 6px 12px 0 rgba(0,0,0,.04)}\n.",[1],"comment-score-card{background-image:linear-gradient(270deg,rgba(28,27,54,.73),rgba(21,22,51,.73));border-radius:",[0,16],";margin-bottom:",[0,26],";margin-top:",[0,40],";padding:",[0,14]," ",[0,20]," ",[0,25.6],";position:relative}\n.",[1],"comment-score-card .",[1],"row-direction{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"comment-score-card .",[1],"flex-align-center{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"comment-score-card .",[1],"center,.",[1],"comment-score-card .",[1],"flex-justifu-center{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"comment-score-card .",[1],"card-header,.",[1],"comment-score-card .",[1],"center{-webkit-align-items:center;align-items:center}\n.",[1],"comment-score-card .",[1],"card-header{display:-webkit-flex;display:flex;margin-bottom:",[0,14.4],"}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"icon{height:",[0,32],";margin-right:",[0,10],";width:",[0,32],"}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"text{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,24],";font-weight:600;line-height:",[0,32],";opacity:.9}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"info-icon{height:",[0,32],";position:relative;width:",[0,32],";z-index:999}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"info{background:#49548a;border-radius:",[0,12],";box-sizing:border-box;opacity:.9;padding:0 ",[0,35]," ",[0,20]," ",[0,25],";position:absolute;right:",[0,-15],";text-align:left;top:",[0,-318],";width:",[0,712],"}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"info .",[1],"info-title{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,24],";font-weight:600;height:",[0,60],"}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"info .",[1],"info-items{display:-webkit-flex;display:flex;height:",[0,240],"}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"info .",[1],"info-items .",[1],"item{color:#fff;-webkit-flex:1;flex:1;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,36],";opacity:.9}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"info .",[1],"triangle{border-left:",[0,8]," solid transparent;border-right:",[0,8]," solid transparent;border-top:",[0,8]," solid #979797;bottom:",[0,-6],";height:0;left:",[0,240],";position:absolute;width:0}\n.",[1],"comment-score-card .",[1],"card-body{box-sizing:border-box;height:",[0,126],";margin-left:",[0,20],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-left{box-sizing:border-box;padding:",[0,16]," ",[0,30]," ",[0,24]," 0}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-left.",[1],"border-right{border-right:",[0,1]," solid hsla(0,0%,100%,.2)}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-left .",[1],"num{color:#ffb400;font-family:DINAlternate-Bold;font-size:",[0,52],";font-weight:700;margin-right:",[0,2],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-left .",[1],"unit{color:#ffb400;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:500;line-height:",[0,32],";margin-top:",[0,20],";white-space:nowrap}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-left .",[1],"num-text{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;opacity:.7;text-align:right}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right{box-sizing:border-box;height:",[0,126],";-webkit-justify-content:center;justify-content:center;margin-left:",[0,30],";overflow:hidden;width:",[0,396],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll{height:",[0,126],";margin-bottom:",[0,40],";position:relative}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"comments{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#fff;display:-webkit-box;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,34],";max-height:",[0,68],";overflow:hidden;text-align:left;text-overflow:ellipsis;width:",[0,396],";word-break:break-all}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"user-stars{bottom:",[0,6],";display:-webkit-flex;display:flex;position:absolute}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"user-stars .",[1],"portrait{border-radius:50%;height:",[0,32],";width:",[0,32],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"user-stars .",[1],"nick-name{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;line-height:",[0,20],";margin:0 ",[0,10]," 0 ",[0,14],";opacity:.7}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"user-stars .",[1],"stars{-webkit-justify-content:space-around;justify-content:space-around;width:",[0,110],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"user-stars .",[1],"stars .",[1],"star{height:",[0,20],";width:",[0,20],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"more-icon{height:",[0,28],";position:absolute;right:",[0,24],";top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,28],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"more-icon .",[1],"icon{height:",[0,24],";width:",[0,12],"}\n",],undefined,{path:"./pages/show/detail/components/comment-score-card/index.wxss"});
}$gwx16_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_17 || [];
function gz$gwx16_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-item'])
Z([3,'coupon'])
Z([a,[3,'left normal__bg-left '],[[2,'?:'],[[2,'==='],[[7],[3,'status']],[1,3]],[1,'disabled__left'],[1,'']]])
Z([[2,'==='],[[7],[3,'couponIconType']],[1,1]])
Z([3,'left__discount'])
Z([[2,'==='],[[7],[3,'type']],[1,1]])
Z([3,'content'])
Z([3,'left__discount-label'])
Z([3,'¥'])
Z([a,[3,'left__discount-content '],[[2,'?:'],[[7],[3,'showMaxText']],[1,'left__discount-max'],[1,'']]])
Z([a,[[7],[3,'discountValue']]])
Z([[2,'==='],[[7],[3,'type']],[1,4]])
Z(z[6])
Z([3,'left__discount-content'])
Z([a,z[10][1]])
Z([3,'left__discount-right-label'])
Z([3,'折'])
Z([[2,'==='],[[7],[3,'couponIconType']],[1,2]])
Z([3,'left__discount show-icon'])
Z([3,'image'])
Z([[7],[3,'couponIconUrl']])
Z([3,'left__desc'])
Z([a,[[7],[3,'amountThreshold']]])
Z([a,[3,'left__coupon-desc '],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,1]],[1,'cash-coupon'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[1,4]],[1,'discount-coupon'],[1,'']]])
Z([a,[[7],[3,'couponTypeName']]])
Z([a,[3,'right \x27normal__bg-right\x27 '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[2,'!=='],[[7],[3,'type']],[1,2]]],[1,'received__bg'],[1,'']],[3,', '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[2,'==='],[[7],[3,'type']],[1,2]]],[1,'received__bg2'],[1,'']],[3,', '],[[2,'?:'],[[2,'==='],[[7],[3,'status']],[1,3]],[1,'disabled__bg'],[1,'']],[3,',']])
Z([3,'right__content-top'])
Z([[7],[3,'labelType']])
Z([3,'right__tag'])
Z([a,[[7],[3,'labelType']]])
Z([3,'right__title'])
Z([a,[[7],[3,'batchName']]])
Z([3,'right__content-middle'])
Z([[2,'==='],[[6],[[7],[3,'endTimeInfo']],[3,'endTimeType']],[1,3]])
Z([3,'time-desc-red'])
Z([a,[[7],[3,'timeStr']]])
Z([a,[3,'time-desc '],[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'endTimeInfo']],[3,'endTimeType']],[1,1]],[1,'time-desc-red'],[1,'']]])
Z([a,[[6],[[7],[3,'endTimeInfo']],[3,'endTimeDesc']]])
Z([3,'showRule'])
Z([3,'limitDesc'])
Z([3,'limitDesc-text'])
Z([3,'使用条件'])
Z([a,[3,'coupon-img-down '],[[2,'?:'],[[7],[3,'showDetial']],[1,'coupon-img-up'],[1,'']]])
Z([[7],[3,'showBtn']])
Z([3,'receiveCoupon'])
Z([3,'right__btn'])
Z([a,[[7],[3,'showText']]])
Z([[2,'?:'],[[7],[3,'showDetial']],[1,'rules-detail'],[1,'rules-detail-none']])
Z([[2,'?:'],[[7],[3,'showDetial']],[1,'rules-background'],[1,'rules-background-none']])
Z([3,'rules-ul'])
Z([[7],[3,'rules']])
Z([3,'index'])
Z([a,[3,'rules-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'displayType']],[1,2]],[1,'line-ellipsis'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'displayType']],[1,2]])
Z([3,'point'])
Z([3,'·'])
Z(z[52][2])
Z([a,[[6],[[7],[3,'item']],[3,'rule']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_17=true;
var x=['./pages/show/detail/components/coupon-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_17_1()
var aZO=_n('view')
_rz(z,aZO,'class',0,e,s,gg)
var t1O=_n('view')
_rz(z,t1O,'class',1,e,s,gg)
var e2O=_n('view')
_rz(z,e2O,'class',2,e,s,gg)
var b3O=_v()
_(e2O,b3O)
if(_oz(z,3,e,s,gg)){b3O.wxVkey=1
var x5O=_n('view')
_rz(z,x5O,'class',4,e,s,gg)
var o6O=_v()
_(x5O,o6O)
if(_oz(z,5,e,s,gg)){o6O.wxVkey=1
var c8O=_n('view')
_rz(z,c8O,'class',6,e,s,gg)
var h9O=_n('span')
_rz(z,h9O,'class',7,e,s,gg)
var o0O=_oz(z,8,e,s,gg)
_(h9O,o0O)
_(c8O,h9O)
var cAP=_n('span')
_rz(z,cAP,'class',9,e,s,gg)
var oBP=_oz(z,10,e,s,gg)
_(cAP,oBP)
_(c8O,cAP)
_(o6O,c8O)
}
var f7O=_v()
_(x5O,f7O)
if(_oz(z,11,e,s,gg)){f7O.wxVkey=1
var lCP=_n('view')
_rz(z,lCP,'class',12,e,s,gg)
var aDP=_n('span')
_rz(z,aDP,'class',13,e,s,gg)
var tEP=_oz(z,14,e,s,gg)
_(aDP,tEP)
_(lCP,aDP)
var eFP=_n('span')
_rz(z,eFP,'class',15,e,s,gg)
var bGP=_oz(z,16,e,s,gg)
_(eFP,bGP)
_(lCP,eFP)
_(f7O,lCP)
}
o6O.wxXCkey=1
f7O.wxXCkey=1
_(b3O,x5O)
}
var o4O=_v()
_(e2O,o4O)
if(_oz(z,17,e,s,gg)){o4O.wxVkey=1
var oHP=_n('div')
_rz(z,oHP,'class',18,e,s,gg)
var xIP=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(oHP,xIP)
_(o4O,oHP)
}
var oJP=_n('view')
_rz(z,oJP,'class',21,e,s,gg)
var fKP=_oz(z,22,e,s,gg)
_(oJP,fKP)
_(e2O,oJP)
var cLP=_n('view')
_rz(z,cLP,'class',23,e,s,gg)
var hMP=_oz(z,24,e,s,gg)
_(cLP,hMP)
_(e2O,cLP)
b3O.wxXCkey=1
o4O.wxXCkey=1
_(t1O,e2O)
var oNP=_n('view')
_rz(z,oNP,'class',25,e,s,gg)
var oPP=_n('view')
_rz(z,oPP,'class',26,e,s,gg)
var lQP=_v()
_(oPP,lQP)
if(_oz(z,27,e,s,gg)){lQP.wxVkey=1
var aRP=_n('view')
_rz(z,aRP,'class',28,e,s,gg)
var tSP=_oz(z,29,e,s,gg)
_(aRP,tSP)
_(lQP,aRP)
}
var eTP=_n('view')
_rz(z,eTP,'class',30,e,s,gg)
var bUP=_oz(z,31,e,s,gg)
_(eTP,bUP)
_(oPP,eTP)
lQP.wxXCkey=1
_(oNP,oPP)
var oVP=_n('view')
_rz(z,oVP,'class',32,e,s,gg)
var xWP=_v()
_(oVP,xWP)
if(_oz(z,33,e,s,gg)){xWP.wxVkey=1
var oXP=_n('view')
var fYP=_n('view')
_rz(z,fYP,'class',34,e,s,gg)
var cZP=_oz(z,35,e,s,gg)
_(fYP,cZP)
_(oXP,fYP)
_(xWP,oXP)
}
else{xWP.wxVkey=2
var h1P=_n('view')
_rz(z,h1P,'class',36,e,s,gg)
var o2P=_oz(z,37,e,s,gg)
_(h1P,o2P)
_(xWP,h1P)
}
xWP.wxXCkey=1
_(oNP,oVP)
var c3P=_mz(z,'view',['catchtap',38,'class',1],[],e,s,gg)
var o4P=_n('view')
_rz(z,o4P,'class',40,e,s,gg)
var l5P=_oz(z,41,e,s,gg)
_(o4P,l5P)
_(c3P,o4P)
var a6P=_n('span')
_rz(z,a6P,'class',42,e,s,gg)
_(c3P,a6P)
_(oNP,c3P)
var cOP=_v()
_(oNP,cOP)
if(_oz(z,43,e,s,gg)){cOP.wxVkey=1
var t7P=_mz(z,'view',['catchtap',44,'class',1],[],e,s,gg)
var e8P=_oz(z,46,e,s,gg)
_(t7P,e8P)
_(cOP,t7P)
}
cOP.wxXCkey=1
_(t1O,oNP)
_(aZO,t1O)
var b9P=_n('view')
_rz(z,b9P,'class',47,e,s,gg)
var o0P=_n('view')
_rz(z,o0P,'class',48,e,s,gg)
_(b9P,o0P)
var xAQ=_n('view')
_rz(z,xAQ,'class',49,e,s,gg)
var oBQ=_v()
_(xAQ,oBQ)
var fCQ=function(hEQ,cDQ,oFQ,gg){
var oHQ=_n('view')
_rz(z,oHQ,'class',52,hEQ,cDQ,gg)
var lIQ=_v()
_(oHQ,lIQ)
if(_oz(z,53,hEQ,cDQ,gg)){lIQ.wxVkey=1
var aJQ=_n('view')
_rz(z,aJQ,'class',54,hEQ,cDQ,gg)
var tKQ=_oz(z,55,hEQ,cDQ,gg)
_(aJQ,tKQ)
_(lIQ,aJQ)
}
var eLQ=_n('view')
_rz(z,eLQ,'class',56,hEQ,cDQ,gg)
var bMQ=_oz(z,57,hEQ,cDQ,gg)
_(eLQ,bMQ)
_(oHQ,eLQ)
lIQ.wxXCkey=1
_(oFQ,oHQ)
return oFQ
}
oBQ.wxXCkey=2
_2z(z,50,fCQ,e,s,gg,oBQ,'item','index','index')
_(b9P,xAQ)
_(aZO,b9P)
_(r,aZO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/coupon-item/index.wxml'] = [$gwx16_XC_17, './pages/show/detail/components/coupon-item/index.wxml'];else __wxAppCode__['pages/show/detail/components/coupon-item/index.wxml'] = $gwx16_XC_17( './pages/show/detail/components/coupon-item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/coupon-item/index.wxss'] = setCssToHead([".",[1],"coupon-item{margin-bottom:",[0,20],"}\n.",[1],"coupon-item,.",[1],"coupon-item .",[1],"coupon{min-height:",[0,188],";position:relative}\n.",[1],"coupon-item .",[1],"coupon{background-color:#fff;border-radius:",[0,20],";display:-webkit-flex;display:flex;left:0;overflow:hidden;top:0;z-index:3}\n.",[1],"coupon-item .",[1],"coupon .",[1],"left{-webkit-align-items:center;align-items:center;color:#f03d37;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding-left:2%;width:",[0,180],"}\n.",[1],"coupon-item .",[1],"coupon .",[1],"left .",[1],"left__discount{font-family:MaoYanHeiTi-DemiBold;font-weight:700}\n.",[1],"coupon-item .",[1],"coupon .",[1],"left .",[1],"left__discount.",[1],"show-icon .",[1],"image{height:",[0,64],";width:",[0,64],"}\n.",[1],"coupon-item .",[1],"coupon .",[1],"left .",[1],"left__discount .",[1],"content{-webkit-align-items:baseline;align-items:baseline;display:-webkit-flex;display:flex}\n.",[1],"coupon-item .",[1],"coupon .",[1],"left .",[1],"left__discount .",[1],"left__discount-label{font-size:",[0,40],"}\n.",[1],"coupon-item .",[1],"coupon .",[1],"left .",[1],"left__discount .",[1],"left__discount-right-label{font-size:",[0,22],"}\n.",[1],"coupon-item .",[1],"coupon .",[1],"left .",[1],"left__discount .",[1],"left__discount-content{font-size:",[0,56],"}\n.",[1],"coupon-item .",[1],"coupon .",[1],"left .",[1],"left__discount .",[1],"left__discount-max{font-size:",[0,60],"}\n.",[1],"coupon-item .",[1],"coupon .",[1],"left .",[1],"left__desc{color:#666;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;margin:",[0,2]," ",[0,6]," ",[0,4],";text-align:center}\n.",[1],"coupon-item .",[1],"coupon .",[1],"left .",[1],"left__coupon-desc{color:#ff6b46;font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:500}\n.",[1],"coupon-item .",[1],"coupon .",[1],"left .",[1],"cash-coupon{color:#ff6b46}\n.",[1],"coupon-item .",[1],"coupon .",[1],"left .",[1],"discount-coupon{color:#a454de}\n.",[1],"coupon-item .",[1],"coupon .",[1],"right{-webkit-flex:1;flex:1;overflow:hidden;padding:0 ",[0,20],";position:relative}\n.",[1],"coupon-item .",[1],"coupon .",[1],"right .",[1],"right__content-top{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-wrap:nowrap;flex-wrap:nowrap;-webkit-justify-content:flex-start;justify-content:flex-start;margin-top:",[0,28],"}\n.",[1],"coupon-item .",[1],"coupon .",[1],"right .",[1],"right__content-top .",[1],"right__tag{border:",[0,1]," solid #ccc;border-radius:",[0,4],";color:#666;display:block;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;margin-right:",[0,8],";padding:0 ",[0,4],";vertical-align:middle;white-space:nowrap}\n.",[1],"coupon-item .",[1],"coupon .",[1],"right .",[1],"right__content-top .",[1],"right__title{color:#333;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"coupon-item .",[1],"coupon .",[1],"right .",[1],"right__content-middle{color:#666;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;margin-top:",[0,28],"}\n.",[1],"coupon-item .",[1],"coupon .",[1],"right .",[1],"time-desc{color:#666}\n.",[1],"coupon-item .",[1],"coupon .",[1],"right .",[1],"time-desc-red{color:#f03d37}\n.",[1],"coupon-item .",[1],"coupon .",[1],"right .",[1],"limitDesc{-webkit-align-items:center;align-items:center;bottom:0;color:#666;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;-webkit-justify-content:center;justify-content:center;left:",[0,24],";padding:",[0,10]," 0 ",[0,24],";position:absolute}\n.",[1],"coupon-item .",[1],"coupon .",[1],"right .",[1],"limitDesc .",[1],"coupon-img-down{background-image:url(https://obj.pipi.cn/festatic/common/image/60be1c6c21617d318f4fd57e46de2c22.png);background-size:",[0,20]," ",[0,12],";height:",[0,12],";margin-left:",[0,2],";width:",[0,20],"}\n.",[1],"coupon-item .",[1],"coupon .",[1],"right .",[1],"limitDesc .",[1],"coupon-img-up{-webkit-transform:rotateX(180deg);transform:rotateX(180deg)}\n.",[1],"coupon-item .",[1],"coupon .",[1],"right .",[1],"right__btn{background-color:#f03d37;border:",[0,2]," solid #f03d37;border-radius:",[0,24],";bottom:",[0,24],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:500;height:",[0,48],";line-height:",[0,48],";position:absolute;right:",[0,24],";text-align:center;width:",[0,128],"}\n.",[1],"coupon-item .",[1],"rules-detail{background-color:#fff;border-radius:0 0 ",[0,16]," ",[0,16],";margin-top:",[0,-16],";padding-top:",[0,40],";position:relative;z-index:0}\n.",[1],"coupon-item .",[1],"rules-detail .",[1],"rules-ul{border-radius:0 0 ",[0,16]," ",[0,16],";padding:0 ",[0,30]," ",[0,20],"}\n.",[1],"coupon-item .",[1],"rules-detail .",[1],"rules-ul .",[1],"rules-item{-webkit-align-items:center;align-items:center;color:#666;display:-webkit-flex;display:flex;-webkit-flex-wrap:nowrap;flex-wrap:nowrap;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;line-height:",[0,36],"}\n.",[1],"coupon-item .",[1],"rules-detail .",[1],"rules-ul .",[1],"rules-item .",[1],"point{margin-right:",[0,8],"}\n.",[1],"coupon-item .",[1],"rules-detail .",[1],"line-ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"coupon-item .",[1],"rules-detail-none{display:none}\n.",[1],"coupon-item .",[1],"rules-background{height:",[0,44],";left:0;position:absolute;top:0;width:100%;z-index:1}\n.",[1],"coupon-item .",[1],"rules-background::after{background-image:url(https://obj.pipi.cn/festatic/common/image/1211221924e68e5b86f32eb6f4108f08.png);background-size:100% ",[0,44],";content:\x22\x22;display:inline-block;height:",[0,44],";width:100%}\n.",[1],"coupon-item .",[1],"rules-background-none{height:",[0,44],";left:0;margin-top:",[0,-16],";position:absolute;top:0;width:100%;z-index:1}\n.",[1],"coupon-item .",[1],"rules-background-none::after{background-image:url(https://obj.pipi.cn/festatic/common/image/1211221924e68e5b86f32eb6f4108f08.png);background-size:100% ",[0,44],";content:\x22\x22;display:none;height:",[0,44],";width:100%}\n.",[1],"coupon-item .",[1],"normal__bg-left{background-image:linear-gradient(270deg,#f8f8f8,#fff 69%)}\n.",[1],"coupon-item .",[1],"normal__bg-right{background-color:#fff}\n.",[1],"coupon-item .",[1],"disabled__left{background-image:linear-gradient(270deg,#f7f8f9,#fff 91%);color:#9a9c9d!important}\n.",[1],"coupon-item .",[1],"disabled__left .",[1],"left__coupon-desc{color:#9a9c9d!important}\n.",[1],"coupon-item .",[1],"received__bg{background:url(https://obj.pipi.cn/festatic/common/image/fee0669724a90b439eecd26acbda4cc9.png)no-repeat;background-position:100% 100%;background-size:",[0,120]," ",[0,120],";padding-right:",[0,60],"}\n.",[1],"coupon-item .",[1],"received__bg2{background:url(https://obj.pipi.cn/festatic/common/media/1716544133086-%E5%B7%B2%E8%B4%AD%E4%B9%B0%403x.png)no-repeat;background-position:100% 100%;background-size:",[0,120]," ",[0,120],";padding-right:",[0,60],"}\n.",[1],"coupon-item .",[1],"disabled__bg{background:url(https://obj.pipi.cn/festatic/common/image/09a542fb0f77bcf2429353815862c505.png)no-repeat;background-position:100% 100%;background-size:",[0,120]," ",[0,120],";padding-right:",[0,60],"}\n.",[1],"coupon-item .",[1],"disabled__bg .",[1],"limitDesc,.",[1],"coupon-item .",[1],"disabled__bg .",[1],"right__title,.",[1],"coupon-item .",[1],"disabled__bg .",[1],"time-desc,.",[1],"coupon-item .",[1],"disabled__bg .",[1],"time-desc-red{color:#9a9c9d!important}\n",],undefined,{path:"./pages/show/detail/components/coupon-item/index.wxss"});
}$gwx16_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_18 || [];
function gz$gwx16_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'date-card'])
Z([3,'date-card-header'])
Z([3,'date-card-header-title'])
Z([3,'选择日期'])
Z([3,'date-card-header-date'])
Z([[7],[3,'hasMore']])
Z([3,'handleClickAllDate'])
Z([3,'date-card-text'])
Z([3,'全部日期'])
Z([3,''])
Z([3,'date-card-header-right'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/4f6645da8bd6be2523bbc1a479d1fac9.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([3,'date-card-list'])
Z([a,[3,'cardContainer '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'myDateCardList']],[3,'length']],[1,2]],[1,'only-two'],[1,'']]])
Z([3,'true'])
Z([[7],[3,'scrollLeft']])
Z(z[14])
Z([[7],[3,'myDateCardList']])
Z([3,'day'])
Z([3,'handleClickDate'])
Z([a,[3,'list-item '],[[6],[[7],[3,'item']],[3,'customClass']]])
Z([[6],[[7],[3,'item']],[3,'dateStr']])
Z([[6],[[7],[3,'item']],[3,'dateStatusTag']])
Z([[6],[[7],[3,'item']],[3,'customId']])
Z([3,'date__wrapper'])
Z([3,'date'])
Z([a,[[6],[[7],[3,'item']],[3,'date']]])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'isToday']],[1,'week today'],[1,'week']])
Z([a,[[6],[[7],[3,'item']],[3,'week']]])
Z([3,'shows'])
Z([[6],[[7],[3,'item']],[3,'showsList']])
Z([3,'showId'])
Z([3,'show-item'])
Z([a,[[6],[[7],[3,'item']],[3,'showTime']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'price']],[1,'']])
Z([3,'button-info'])
Z([a,[[6],[[7],[3,'item']],[3,'statusText']]])
Z([a,[3,'price '],[[6],[[7],[3,'item']],[3,'priceClass']]])
Z([3,'price-text'])
Z([3,'price-text-icon'])
Z([3,'¥'])
Z([a,[[6],[[7],[3,'item']],[3,'price']]])
Z([3,'price-text-qi'])
Z([3,'起'])
Z([[6],[[7],[3,'item']],[3,'promotionTag']])
Z([3,'price-img'])
Z([[6],[[7],[3,'item']],[3,'priceUrl']])
Z(z[5])
Z(z[6])
Z([3,'checkAllContainer'])
Z([3,'查看更多'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_18=true;
var x=['./pages/show/detail/components/date-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_18_1()
var xOQ=_n('view')
_rz(z,xOQ,'class',0,e,s,gg)
var oPQ=_n('view')
_rz(z,oPQ,'class',1,e,s,gg)
var fQQ=_n('view')
_rz(z,fQQ,'class',2,e,s,gg)
var cRQ=_oz(z,3,e,s,gg)
_(fQQ,cRQ)
_(oPQ,fQQ)
var hSQ=_n('view')
_rz(z,hSQ,'class',4,e,s,gg)
var oTQ=_v()
_(hSQ,oTQ)
if(_oz(z,5,e,s,gg)){oTQ.wxVkey=1
var cUQ=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var oVQ=_oz(z,8,e,s,gg)
_(cUQ,oVQ)
var lWQ=_mz(z,'image',['alt',9,'class',1,'src',2],[],e,s,gg)
_(cUQ,lWQ)
_(oTQ,cUQ)
}
oTQ.wxXCkey=1
_(oPQ,hSQ)
_(xOQ,oPQ)
var aXQ=_n('view')
_rz(z,aXQ,'class',12,e,s,gg)
var tYQ=_mz(z,'scroll-view',['class',13,'enableFlex',1,'scrollLeft',2,'scrollX',3],[],e,s,gg)
var b1Q=_v()
_(tYQ,b1Q)
var o2Q=function(o4Q,x3Q,f5Q,gg){
var h7Q=_mz(z,'view',['bindtap',19,'class',1,'data-date',2,'data-status',3,'id',4],[],o4Q,x3Q,gg)
var c9Q=_n('view')
_rz(z,c9Q,'class',24,o4Q,x3Q,gg)
var o0Q=_n('view')
_rz(z,o0Q,'class',25,o4Q,x3Q,gg)
var lAR=_oz(z,26,o4Q,x3Q,gg)
_(o0Q,lAR)
_(c9Q,o0Q)
var aBR=_n('view')
_rz(z,aBR,'class',27,o4Q,x3Q,gg)
var tCR=_oz(z,28,o4Q,x3Q,gg)
_(aBR,tCR)
_(c9Q,aBR)
_(h7Q,c9Q)
var eDR=_n('view')
_rz(z,eDR,'class',29,o4Q,x3Q,gg)
var bER=_v()
_(eDR,bER)
var oFR=function(oHR,xGR,fIR,gg){
var hKR=_n('view')
_rz(z,hKR,'class',32,oHR,xGR,gg)
var oLR=_oz(z,33,oHR,xGR,gg)
_(hKR,oLR)
_(fIR,hKR)
return fIR
}
bER.wxXCkey=2
_2z(z,30,oFR,o4Q,x3Q,gg,bER,'item','index','showId')
_(h7Q,eDR)
var o8Q=_v()
_(h7Q,o8Q)
if(_oz(z,34,o4Q,x3Q,gg)){o8Q.wxVkey=1
var cMR=_n('view')
_rz(z,cMR,'class',35,o4Q,x3Q,gg)
var oNR=_oz(z,36,o4Q,x3Q,gg)
_(cMR,oNR)
_(o8Q,cMR)
}
else{o8Q.wxVkey=2
var lOR=_n('view')
_rz(z,lOR,'class',37,o4Q,x3Q,gg)
var tQR=_n('view')
_rz(z,tQR,'class',38,o4Q,x3Q,gg)
var eRR=_n('view')
_rz(z,eRR,'class',39,o4Q,x3Q,gg)
var bSR=_oz(z,40,o4Q,x3Q,gg)
_(eRR,bSR)
_(tQR,eRR)
var oTR=_n('view')
var xUR=_oz(z,41,o4Q,x3Q,gg)
_(oTR,xUR)
_(tQR,oTR)
var oVR=_n('view')
_rz(z,oVR,'class',42,o4Q,x3Q,gg)
var fWR=_oz(z,43,o4Q,x3Q,gg)
_(oVR,fWR)
_(tQR,oVR)
_(lOR,tQR)
var aPR=_v()
_(lOR,aPR)
if(_oz(z,44,o4Q,x3Q,gg)){aPR.wxVkey=1
var cXR=_mz(z,'image',['class',45,'src',1],[],o4Q,x3Q,gg)
_(aPR,cXR)
}
aPR.wxXCkey=1
_(o8Q,lOR)
}
o8Q.wxXCkey=1
_(f5Q,h7Q)
return f5Q
}
b1Q.wxXCkey=2
_2z(z,17,o2Q,e,s,gg,b1Q,'item','index','day')
var eZQ=_v()
_(tYQ,eZQ)
if(_oz(z,47,e,s,gg)){eZQ.wxVkey=1
var hYR=_mz(z,'view',['bindtap',48,'class',1],[],e,s,gg)
var oZR=_n('text')
var c1R=_oz(z,50,e,s,gg)
_(oZR,c1R)
_(hYR,oZR)
_(eZQ,hYR)
}
eZQ.wxXCkey=1
_(aXQ,tYQ)
_(xOQ,aXQ)
_(r,xOQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/date-card/index.wxml'] = [$gwx16_XC_18, './pages/show/detail/components/date-card/index.wxml'];else __wxAppCode__['pages/show/detail/components/date-card/index.wxml'] = $gwx16_XC_18( './pages/show/detail/components/date-card/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/date-card/index.wxss'] = setCssToHead([".",[1],"date-card{background:#fff;margin-bottom:",[0,16],";padding:",[0,16]," 0 ",[0,20],"}\n.",[1],"price-text{color:#f03d37;display:-webkit-flex;display:flex;font-family:HelveticaNeue-Medium;font-size:",[0,26],";font-weight:500;letter-spacing:0;line-height:",[0,32],"}\n.",[1],"price-text-icon{font-size:",[0,22],";margin-right:",[0,2],";margin-top:",[0,1],"}\n.",[1],"price-text-qi{color:#999;font-family:PingFangSC-Regular;font-size:",[0,20],";margin-left:",[0,4],";margin-right:",[0,4],";padding-top:",[0,2],";text-align:center}\n.",[1],"disabled .",[1],"button-info,.",[1],"disabled .",[1],"date,.",[1],"disabled .",[1],"price-text,.",[1],"disabled .",[1],"today,.",[1],"disabled .",[1],"week{color:#999!important}\n.",[1],"price-img{height:",[0,24],";margin-left:",[0,4],";width:",[0,24],"}\n.",[1],"today{color:#748daf!important}\n.",[1],"priceClass2 .",[1],"price-img{height:",[0,24],";margin-left:",[0,4],";width:",[0,40],"}\n.",[1],"priceClass1 .",[1],"price-img{height:12px;margin-left:2px;width:12px}\n.",[1],"only-two{overflow:hidden;width:calc(100% - ",[0,20],")}\n.",[1],"only-two .",[1],"list-item{max-width:",[0,336],";width:49.5%}\n.",[1],"only-two .",[1],"list-item:last-child{margin-right:0}\n.",[1],"only-two .",[1],"list-item:first-child{margin-right:",[0,18],"}\n.",[1],"willSale .",[1],"button-info{color:#9188c4!important}\n.",[1],"outOfStock .",[1],"button-info{color:#748daf!important}\n.",[1],"canPre .",[1],"button-info{color:#f03d37!important}\n.",[1],"date-card-header{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,40],";-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:",[0,20],";padding:0 ",[0,20]," 0 ",[0,30],"}\n.",[1],"date-card-header-title{color:#222;font-family:PingFang SC;font-size:",[0,28],";font-weight:600;line-height:",[0,36.4],";text-align:left}\n.",[1],"date-card-header-right{height:",[0,32],";width:",[0,32],"}\n.",[1],"date-card-list{box-sizing:border-box;overflow-x:auto;width:100%}\n.",[1],"cardContainer,.",[1],"date-card-list{display:-webkit-flex;display:flex}\n.",[1],"cardContainer{-webkit-flex-direction:row;flex-direction:row;overflow-x:scroll;white-space:nowrap}\n.",[1],"checkAllContainer{-webkit-align-items:center;align-items:center;color:#ccc;display:-webkit-inline-flex;display:inline-flex;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;height:",[0,116],";-webkit-justify-content:space-around;justify-content:space-around;letter-spacing:",[0,4],";line-height:",[0,22],";margin-right:",[0,12],";text-align:left;vertical-align:top;width:",[0,40],";-webkit-writing-mode:tb;writing-mode:tb}\n.",[1],"date-card-list::-webkit-scrollbar{height:0}\n.",[1],"list-item{background:#f9f9f9;border:",[0,1]," solid #f1f1f1;border-radius:",[0,12],";box-sizing:border-box;display:inline-block;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,116],";margin-bottom:",[0,4],";margin-right:",[0,12],";min-width:",[0,184],";padding:",[0,8]," ",[0,16],"}\n.",[1],"list-item:first-child{margin-left:",[0,30],"}\n.",[1],"date__wrapper{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"date{font-family:HelveticaNeue-Medium;font-size:",[0,28],";font-weight:500;margin-right:",[0,10],"}\n.",[1],"date,.",[1],"week{color:#222;letter-spacing:0}\n.",[1],"week{font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,32],"}\n.",[1],"shows{display:-webkit-flex;display:flex;height:",[0,24],";margin-bottom:",[0,4],";margin-top:",[0,6],"}\n.",[1],"show-item{font-family:HelveticaNeue;line-height:",[0,24],";margin-right:",[0,8],";text-align:left}\n.",[1],"button-info,.",[1],"show-item{color:#999;font-size:",[0,22],";font-weight:400;letter-spacing:0}\n.",[1],"button-info{display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;line-height:",[0,32],"}\n.",[1],"price{color:#222;font-family:HelveticaNeue-Medium;font-size:",[0,26],";font-weight:500;letter-spacing:0;line-height:",[0,32],";text-align:left}\n.",[1],"date-card-text,.",[1],"price{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"date-card-text{color:#666;font-size:",[0,22],";-webkit-justify-content:center;justify-content:center}\n.",[1],"cardContainer::-webkit-scrollbar{height:0;width:0}\nwx-scroll-view ::-webkit-scrollbar{color:transparent;display:none;height:0;width:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/date-card/index.wxss:1:3530)",{path:"./pages/show/detail/components/date-card/index.wxss"});
}$gwx16_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_19 || [];
function gz$gwx16_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noop'])
Z([3,'discount-detail'])
Z([3,'shutDown'])
Z([3,'detail-mask'])
Z([3,'detail'])
Z([3,'detail-title'])
Z([3,'detail-title-text'])
Z([3,'全部优惠'])
Z(z[2])
Z([3,'https://s0.pipi.cn/wxapp/images/close-dark.png'])
Z([3,'detail-main'])
Z([[7],[3,'supportWenhui']])
Z([3,'discount-single'])
Z([3,'discount-type wenhui'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/dwenhui@2x.png'])
Z([3,'discount-text'])
Z([3,'single-text'])
Z([3,'discount-span'])
Z([3,'支持北京文惠劵，最高可减100元'])
Z([[7],[3,'wenhuiActivityUrl']])
Z([3,'lookActivity'])
Z([3,'discount-view'])
Z(z[19])
Z([3,'navigate'])
Z([3,'查看活动'])
Z([[7],[3,'promotionDetails']])
Z(z[12])
Z([3,'discount-type'])
Z([a,[[6],[[7],[3,'typeMapToText']],[[6],[[7],[3,'item']],[3,'type']]]])
Z(z[15])
Z([3,'detailItem'])
Z([[6],[[7],[3,'item']],[3,'details']])
Z([3,'text'])
Z(z[16])
Z([a,[[6],[[7],[3,'detailItem']],[3,'text']]])
Z([[6],[[7],[3,'detailItem']],[3,'remain']])
Z([3,'remain'])
Z([a,[3,'仅剩'],[[6],[[7],[3,'detailItem']],[3,'remain']],[3,'份']])
Z([3,'triangle'])
Z([[7],[3,'showDiscountTips']])
Z([3,'discount-tip'])
Z([3,'不同时间可能有价格浮动，请以下单时的价格为准'])
Z([[2,'&&'],[[7],[3,'preferenceList']],[[2,'>'],[[6],[[7],[3,'preferenceList']],[3,'length']],[1,0]]])
Z(z[12])
Z(z[27])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/reduce@3x.png'])
Z(z[15])
Z([[7],[3,'preferenceList']])
Z([3,'index'])
Z(z[16])
Z([a,[[6],[[7],[3,'item']],[3,'discountShow']],[3,' ']])
Z(z[40])
Z([3,'不满足条件的情况下无法参与活动，请以下单时的价格为准'])
Z([[2,'&&'],[[7],[3,'businessBatchList']],[[2,'>'],[[6],[[7],[3,'businessBatchList']],[3,'length']],[1,0]]])
Z([3,'discount-coupon pd15'])
Z([3,'coupon-title'])
Z([3,'优惠券'])
Z([[7],[3,'businessBatchList']])
Z(z[48])
Z([3,'coupon__content'])
Z([[7],[3,'item']])
Z([3,'changeCouponState'])
Z([3,'receiveCoupon'])
Z([3,'coupon-bottom'])
Z([3,'没有更多了～'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_19=true;
var x=['./pages/show/detail/components/discount-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_19_1()
var l3R=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var a4R=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var t5R=_n('view')
_rz(z,t5R,'class',4,e,s,gg)
var e6R=_n('view')
_rz(z,e6R,'class',5,e,s,gg)
var b7R=_n('span')
_rz(z,b7R,'class',6,e,s,gg)
var o8R=_oz(z,7,e,s,gg)
_(b7R,o8R)
_(e6R,b7R)
var x9R=_mz(z,'image',['bindtap',8,'src',1],[],e,s,gg)
_(e6R,x9R)
_(t5R,e6R)
var o0R=_mz(z,'scroll-view',['scrollY',-1,'class',10],[],e,s,gg)
var fAS=_v()
_(o0R,fAS)
if(_oz(z,11,e,s,gg)){fAS.wxVkey=1
var cES=_n('view')
_rz(z,cES,'class',12,e,s,gg)
var oFS=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(cES,oFS)
var lGS=_n('span')
_rz(z,lGS,'class',15,e,s,gg)
var aHS=_n('span')
_rz(z,aHS,'class',16,e,s,gg)
var eJS=_n('span')
_rz(z,eJS,'class',17,e,s,gg)
var bKS=_oz(z,18,e,s,gg)
_(eJS,bKS)
_(aHS,eJS)
var tIS=_v()
_(aHS,tIS)
if(_oz(z,19,e,s,gg)){tIS.wxVkey=1
var oLS=_mz(z,'navigator',['catchtap',20,'class',1,'data-url',2,'openType',3],[],e,s,gg)
var xMS=_oz(z,24,e,s,gg)
_(oLS,xMS)
_(tIS,oLS)
}
tIS.wxXCkey=1
_(lGS,aHS)
_(cES,lGS)
_(fAS,cES)
}
var oNS=_v()
_(o0R,oNS)
var fOS=function(hQS,cPS,oRS,gg){
var oTS=_n('view')
_rz(z,oTS,'class',26,hQS,cPS,gg)
var lUS=_n('view')
_rz(z,lUS,'class',27,hQS,cPS,gg)
var aVS=_oz(z,28,hQS,cPS,gg)
_(lUS,aVS)
_(oTS,lUS)
var tWS=_n('view')
_rz(z,tWS,'class',29,hQS,cPS,gg)
var eXS=_v()
_(tWS,eXS)
var bYS=function(x1S,oZS,o2S,gg){
var c4S=_n('view')
_rz(z,c4S,'class',33,x1S,oZS,gg)
var o6S=_oz(z,34,x1S,oZS,gg)
_(c4S,o6S)
var h5S=_v()
_(c4S,h5S)
if(_oz(z,35,x1S,oZS,gg)){h5S.wxVkey=1
var c7S=_n('view')
_rz(z,c7S,'class',36,x1S,oZS,gg)
var o8S=_oz(z,37,x1S,oZS,gg)
_(c7S,o8S)
var l9S=_n('view')
_rz(z,l9S,'class',38,x1S,oZS,gg)
_(c7S,l9S)
_(h5S,c7S)
}
h5S.wxXCkey=1
_(o2S,c4S)
return o2S
}
eXS.wxXCkey=2
_2z(z,31,bYS,hQS,cPS,gg,eXS,'detailItem','index','text')
_(oTS,tWS)
_(oRS,oTS)
return oRS
}
oNS.wxXCkey=2
_2z(z,25,fOS,e,s,gg,oNS,'item','index','')
var cBS=_v()
_(o0R,cBS)
if(_oz(z,39,e,s,gg)){cBS.wxVkey=1
var a0S=_n('view')
_rz(z,a0S,'class',40,e,s,gg)
var tAT=_oz(z,41,e,s,gg)
_(a0S,tAT)
_(cBS,a0S)
}
var hCS=_v()
_(o0R,hCS)
if(_oz(z,42,e,s,gg)){hCS.wxVkey=1
var eBT=_n('view')
_rz(z,eBT,'class',43,e,s,gg)
var bCT=_mz(z,'image',['class',44,'src',1],[],e,s,gg)
_(eBT,bCT)
var oDT=_n('span')
_rz(z,oDT,'class',46,e,s,gg)
var xET=_v()
_(oDT,xET)
var oFT=function(cHT,fGT,hIT,gg){
var cKT=_n('span')
_rz(z,cKT,'class',49,cHT,fGT,gg)
var oLT=_oz(z,50,cHT,fGT,gg)
_(cKT,oLT)
_(hIT,cKT)
return hIT
}
xET.wxXCkey=2
_2z(z,47,oFT,e,s,gg,xET,'item','index','index')
var lMT=_n('span')
_rz(z,lMT,'class',51,e,s,gg)
var aNT=_oz(z,52,e,s,gg)
_(lMT,aNT)
_(oDT,lMT)
_(eBT,oDT)
_(hCS,eBT)
}
var oDS=_v()
_(o0R,oDS)
if(_oz(z,53,e,s,gg)){oDS.wxVkey=1
var tOT=_n('view')
_rz(z,tOT,'class',54,e,s,gg)
var ePT=_n('view')
_rz(z,ePT,'class',55,e,s,gg)
var bQT=_oz(z,56,e,s,gg)
_(ePT,bQT)
_(tOT,ePT)
var oRT=_v()
_(tOT,oRT)
var xST=function(fUT,oTT,cVT,gg){
var oXT=_n('view')
_rz(z,oXT,'class',59,fUT,oTT,gg)
var cYT=_mz(z,'coupon-item',['batchInfo',60,'bind:changeCouponState',1,'bind:receiveCoupon',2],[],fUT,oTT,gg)
_(oXT,cYT)
_(cVT,oXT)
return cVT
}
oRT.wxXCkey=4
_2z(z,57,xST,e,s,gg,oRT,'item','index','index')
var oZT=_n('view')
_rz(z,oZT,'class',63,e,s,gg)
var l1T=_oz(z,64,e,s,gg)
_(oZT,l1T)
_(tOT,oZT)
_(oDS,tOT)
}
fAS.wxXCkey=1
cBS.wxXCkey=1
hCS.wxXCkey=1
oDS.wxXCkey=1
oDS.wxXCkey=3
_(t5R,o0R)
_(a4R,t5R)
_(l3R,a4R)
_(r,l3R)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/discount-detail/index.wxml'] = [$gwx16_XC_19, './pages/show/detail/components/discount-detail/index.wxml'];else __wxAppCode__['pages/show/detail/components/discount-detail/index.wxml'] = $gwx16_XC_19( './pages/show/detail/components/discount-detail/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/discount-detail/index.wxss'] = setCssToHead([".",[1],"discount-detail .",[1],"detail-mask{background-color:rgba(1,1,1,.4);bottom:0;left:0;position:fixed;right:0;top:0;z-index:50}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"discount-tip{background:0 44% url(https://s0.pipi.cn/wxapp/images/show/newDetail/tips@2x.png)no-repeat;background-size:",[0,10],";color:#999;display:block;font-size:",[0,20],";padding-left:",[0,14],"}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail{background-color:#fff;border-radius:",[0,24]," ",[0,24]," 0 0;bottom:0;left:0;position:absolute;right:0}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-title{border-bottom:",[0,2]," solid rgba(0,0,0,.06);padding:",[0,10]," ",[0,10]," ",[0,30],";text-align:center}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-title wx-span{display:inline-block;font-size:",[0,36],";font-weight:700;line-height:",[0,44],";padding-top:",[0,20],"}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-title wx-image{float:right;height:",[0,20],";padding:",[0,30]," ",[0,20]," ",[0,20],";width:",[0,20],"}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-title .",[1],"detail-title-text{left:",[0,30],";position:relative}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"top-style{border-bottom:",[0,2]," solid #f5f5f5}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main{background-color:#f5f5f5;box-sizing:border-box;color:#666;height:60vh;overflow:auto;padding:0 ",[0,26],";position:relative}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"pd15{padding-right:",[0,30],"}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-coupon{padding-top:",[0,26],"}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-coupon .",[1],"coupon-title{color:#666;font-family:PingFangSC-Regular;font-size:",[0,24],";margin-bottom:",[0,20],"}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-coupon .",[1],"coupon__content{padding-right:",[0,26],"}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-coupon .",[1],"coupon-bottom{color:#666;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;padding:",[0,30]," 0 ",[0,60],";text-align:center}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-single{border-bottom:1px solid #f5f5f5;display:-webkit-flex;display:flex;margin:",[0,40]," 0}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-single:last-child{border:none;margin-bottom:",[0,28],";position:relative}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-single .",[1],"discount-type{background-image:linear-gradient(-60deg,#ff5a5a,#ff766d 94%);border-radius:",[0,4],";color:#fff;display:inline-block;-webkit-flex-shrink:0;flex-shrink:0;font-family:PingFangSC-Medium;font-size:",[0,20],";font-weight:500;height:",[0,28],";line-height:",[0,28],";margin:",[0,2]," ",[0,16]," 0 0;padding-top:.5px;text-align:center;vertical-align:top;width:",[0,52],"}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-single .",[1],"wenhui{width:",[0,110],"}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-single .",[1],"discount-text{display:inline-block;font-size:",[0,26],";line-height:",[0,34],"}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-single .",[1],"discount-text .",[1],"single-text{color:#111;margin-bottom:",[0,14],"}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-single .",[1],"discount-text .",[1],"single-text .",[1],"remain{background-image:linear-gradient(90deg,#ff9340 5%,#ff7d40 95%);border-radius:",[0,4],";color:#fff;display:inline;-webkit-flex-shrink:0;flex-shrink:0;font-family:PingFangSC-Medium;font-size:",[0,20],";font-weight:500;height:",[0,28],";line-height:",[0,28],";margin-left:",[0,12],";padding:0 ",[0,6],";position:relative;text-align:center;top:",[0,-2],";white-space:nowrap;width:",[0,82],"}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-single .",[1],"discount-text .",[1],"single-text .",[1],"remain .",[1],"triangle{border:",[0,4]," solid transparent;border-right-color:#ff9340;height:0;left:",[0,-8],";position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:0}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-single .",[1],"discount-text .",[1],"single-text .",[1],"text-desc{display:inline-block;vertical-align:top;width:",[0,300],"}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-single .",[1],"discount-text .",[1],"single-text:last-child{margin-bottom:0}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-single .",[1],"discount-text .",[1],"discount-span{float:left}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-single .",[1],"discount-text .",[1],"discount-view{color:#405193;float:left;margin-left:",[0,8],"}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-single .",[1],"discount-text .",[1],"discount-delete{left:",[0,8],";position:relative;text-decoration:line-through}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"detail-main .",[1],"discount-single .",[1],"discount-text .",[1],"discount-discount{padding-right:",[0,10],";position:relative}\n.",[1],"discount-detail .",[1],"detail-mask .",[1],"detail .",[1],"scroll-bottom{background:url(https://s0.pipi.cn/wxapp/images/show/newDetail/mask@2x.png)repeat-x;background-size:100% 100%;bottom:0;height:",[0,80],";left:0;position:fixed;width:100%;z-index:",[0,51],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/discount-detail/index.wxss:1:802)",{path:"./pages/show/detail/components/discount-detail/index.wxss"});
}$gwx16_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_20 || [];
function gz$gwx16_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'lookMore'])
Z([a,[3,'discount-information '],[[2,'?:'],[[6],[[7],[3,'performanceInfo']],[3,'isGameProject']],[1,'game-discount-information'],[1,'']]])
Z([3,'discount-information-title'])
Z([3,'限时优惠'])
Z([3,'content'])
Z([[7],[3,'supportWenhui']])
Z([3,'count'])
Z([a,[3,'共'],[[2,'+'],[[7],[3,'total']],[1,1]],[3,'个']])
Z(z[7])
Z([a,z[8][1],[[7],[3,'total']],z[8][3]])
Z([3,'more-arrow'])
Z([3,'https://s0.pipi.cn/wxapp/images/arrow-right.png'])
Z([3,'discount-information-container'])
Z([3,'discount-main'])
Z(z[6])
Z([3,'discount-single'])
Z([3,'discount-type wenhui'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/dwenhui@2x.png'])
Z([3,'discount-text'])
Z([3,'single-text'])
Z([3,'discount-span'])
Z([3,'支持北京文惠劵，最高可减100元'])
Z([[7],[3,'wenhuiActivityUrl']])
Z([3,'lookActivity'])
Z([3,'discount-view'])
Z(z[23])
Z([3,'navigate'])
Z([3,'查看活动'])
Z([[2,'&&'],[[7],[3,'setTicketList']],[[2,'>'],[[6],[[7],[3,'setTicketList']],[3,'length']],[1,0]]])
Z(z[16])
Z([3,'discount-type'])
Z([3,'https://obj.pipi.cn/festatic/common/image/44db6cfb99f50b044642b6dd4e1440e2.png'])
Z(z[19])
Z([[7],[3,'setTicketList']])
Z([[7],[3,'index']])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z(z[20])
Z([a,[[6],[[7],[3,'item']],[3,'discountShow']]])
Z([[2,'&&'],[[7],[3,'discountList']],[[2,'>'],[[6],[[7],[3,'discountList']],[3,'length']],[1,0]]])
Z(z[16])
Z(z[31])
Z([3,'https://obj.pipi.cn/festatic/common/image/705fef7bd7b0f77a47ca35f6de2281d2.png'])
Z(z[19])
Z([[7],[3,'discountList']])
Z(z[35])
Z(z[36])
Z(z[20])
Z([a,z[38][1]])
Z([[2,'&&'],[[7],[3,'preferenceList']],[[2,'>'],[[6],[[7],[3,'preferenceList']],[3,'length']],[1,0]]])
Z(z[16])
Z(z[31])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/reduce@3x.png'])
Z(z[19])
Z([[7],[3,'preferenceList']])
Z(z[35])
Z(z[36])
Z(z[20])
Z([a,z[38][1]])
Z([[2,'&&'],[[7],[3,'businessBatchList']],[[2,'>'],[[6],[[7],[3,'businessBatchList']],[3,'length']],[1,0]]])
Z([3,'discount-coupon'])
Z(z[31])
Z([3,'https://obj.pipi.cn/festatic/common/image/11c6f0135a3a0b5cfaa4ced94b04439f.png'])
Z([3,'coupon'])
Z([[7],[3,'batchList']])
Z(z[35])
Z([3,'content-coupon'])
Z([3,'left-label'])
Z([3,'https://obj.pipi.cn/festatic/common/image/54efba69283dbde7f3222cdcc017813d.png'])
Z([3,'center-label'])
Z([a,[[6],[[7],[3,'item']],[3,'couponTagStr']]])
Z([3,'right-label'])
Z([3,'https://obj.pipi.cn/festatic/common/image/f379d814fa8f80f8d171587849145f7b.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_20=true;
var x=['./pages/show/detail/components/discount-information/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_20_1()
var t3T=_v()
_(r,t3T)
if(_oz(z,0,e,s,gg)){t3T.wxVkey=1
var e4T=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var b5T=_n('view')
_rz(z,b5T,'class',3,e,s,gg)
var o6T=_n('text')
var x7T=_oz(z,4,e,s,gg)
_(o6T,x7T)
_(b5T,o6T)
var o8T=_n('view')
_rz(z,o8T,'class',5,e,s,gg)
var f9T=_v()
_(o8T,f9T)
if(_oz(z,6,e,s,gg)){f9T.wxVkey=1
var c0T=_n('text')
_rz(z,c0T,'class',7,e,s,gg)
var hAU=_oz(z,8,e,s,gg)
_(c0T,hAU)
_(f9T,c0T)
}
else{f9T.wxVkey=2
var oBU=_n('text')
_rz(z,oBU,'class',9,e,s,gg)
var cCU=_oz(z,10,e,s,gg)
_(oBU,cCU)
_(f9T,oBU)
}
var oDU=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(o8T,oDU)
f9T.wxXCkey=1
_(b5T,o8T)
_(e4T,b5T)
var lEU=_n('view')
_rz(z,lEU,'class',13,e,s,gg)
var aFU=_n('view')
_rz(z,aFU,'class',14,e,s,gg)
var tGU=_v()
_(aFU,tGU)
if(_oz(z,15,e,s,gg)){tGU.wxVkey=1
var oLU=_n('view')
_rz(z,oLU,'class',16,e,s,gg)
var fMU=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(oLU,fMU)
var cNU=_n('span')
_rz(z,cNU,'class',19,e,s,gg)
var hOU=_n('span')
_rz(z,hOU,'class',20,e,s,gg)
var cQU=_n('span')
_rz(z,cQU,'class',21,e,s,gg)
var oRU=_oz(z,22,e,s,gg)
_(cQU,oRU)
_(hOU,cQU)
var oPU=_v()
_(hOU,oPU)
if(_oz(z,23,e,s,gg)){oPU.wxVkey=1
var lSU=_mz(z,'navigator',['catchtap',24,'class',1,'data-url',2,'openType',3],[],e,s,gg)
var aTU=_oz(z,28,e,s,gg)
_(lSU,aTU)
_(oPU,lSU)
}
oPU.wxXCkey=1
_(cNU,hOU)
_(oLU,cNU)
_(tGU,oLU)
}
var eHU=_v()
_(aFU,eHU)
if(_oz(z,29,e,s,gg)){eHU.wxVkey=1
var tUU=_n('view')
_rz(z,tUU,'class',30,e,s,gg)
var eVU=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(tUU,eVU)
var bWU=_n('span')
_rz(z,bWU,'class',33,e,s,gg)
var oXU=_v()
_(bWU,oXU)
var xYU=function(f1U,oZU,c2U,gg){
var o4U=_v()
_(c2U,o4U)
if(_oz(z,36,f1U,oZU,gg)){o4U.wxVkey=1
var c5U=_n('span')
_rz(z,c5U,'class',37,f1U,oZU,gg)
var o6U=_oz(z,38,f1U,oZU,gg)
_(c5U,o6U)
_(o4U,c5U)
}
o4U.wxXCkey=1
return c2U
}
oXU.wxXCkey=2
_2z(z,34,xYU,e,s,gg,oXU,'item','index','{{index}}')
_(tUU,bWU)
_(eHU,tUU)
}
var bIU=_v()
_(aFU,bIU)
if(_oz(z,39,e,s,gg)){bIU.wxVkey=1
var l7U=_n('view')
_rz(z,l7U,'class',40,e,s,gg)
var a8U=_mz(z,'image',['class',41,'src',1],[],e,s,gg)
_(l7U,a8U)
var t9U=_n('span')
_rz(z,t9U,'class',43,e,s,gg)
var e0U=_v()
_(t9U,e0U)
var bAV=function(xCV,oBV,oDV,gg){
var cFV=_v()
_(oDV,cFV)
if(_oz(z,46,xCV,oBV,gg)){cFV.wxVkey=1
var hGV=_n('span')
_rz(z,hGV,'class',47,xCV,oBV,gg)
var oHV=_oz(z,48,xCV,oBV,gg)
_(hGV,oHV)
_(cFV,hGV)
}
cFV.wxXCkey=1
return oDV
}
e0U.wxXCkey=2
_2z(z,44,bAV,e,s,gg,e0U,'item','index','{{index}}')
_(l7U,t9U)
_(bIU,l7U)
}
var oJU=_v()
_(aFU,oJU)
if(_oz(z,49,e,s,gg)){oJU.wxVkey=1
var cIV=_n('view')
_rz(z,cIV,'class',50,e,s,gg)
var oJV=_mz(z,'image',['class',51,'src',1],[],e,s,gg)
_(cIV,oJV)
var lKV=_n('span')
_rz(z,lKV,'class',53,e,s,gg)
var aLV=_v()
_(lKV,aLV)
var tMV=function(bOV,eNV,oPV,gg){
var oRV=_v()
_(oPV,oRV)
if(_oz(z,56,bOV,eNV,gg)){oRV.wxVkey=1
var fSV=_n('span')
_rz(z,fSV,'class',57,bOV,eNV,gg)
var cTV=_oz(z,58,bOV,eNV,gg)
_(fSV,cTV)
_(oRV,fSV)
}
oRV.wxXCkey=1
return oPV
}
aLV.wxXCkey=2
_2z(z,54,tMV,e,s,gg,aLV,'item','index','{{index}}')
_(cIV,lKV)
_(oJU,cIV)
}
var xKU=_v()
_(aFU,xKU)
if(_oz(z,59,e,s,gg)){xKU.wxVkey=1
var hUV=_n('view')
_rz(z,hUV,'class',60,e,s,gg)
var oVV=_mz(z,'image',['class',61,'src',1],[],e,s,gg)
_(hUV,oVV)
var cWV=_n('view')
_rz(z,cWV,'class',63,e,s,gg)
var oXV=_v()
_(cWV,oXV)
var lYV=function(t1V,aZV,e2V,gg){
var o4V=_n('view')
_rz(z,o4V,'class',66,t1V,aZV,gg)
var x5V=_mz(z,'image',['class',67,'src',1],[],t1V,aZV,gg)
_(o4V,x5V)
var o6V=_n('view')
_rz(z,o6V,'class',69,t1V,aZV,gg)
var f7V=_oz(z,70,t1V,aZV,gg)
_(o6V,f7V)
_(o4V,o6V)
var c8V=_mz(z,'image',['class',71,'src',1],[],t1V,aZV,gg)
_(o4V,c8V)
_(e2V,o4V)
return e2V
}
oXV.wxXCkey=2
_2z(z,64,lYV,e,s,gg,oXV,'item','index','{{index}}')
_(hUV,cWV)
_(xKU,hUV)
}
tGU.wxXCkey=1
eHU.wxXCkey=1
bIU.wxXCkey=1
oJU.wxXCkey=1
xKU.wxXCkey=1
_(lEU,aFU)
_(e4T,lEU)
_(t3T,e4T)
}
t3T.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/discount-information/index.wxml'] = [$gwx16_XC_20, './pages/show/detail/components/discount-information/index.wxml'];else __wxAppCode__['pages/show/detail/components/discount-information/index.wxml'] = $gwx16_XC_20( './pages/show/detail/components/discount-information/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/discount-information/index.wxss'] = setCssToHead([".",[1],"discount-information{background-color:#fff;padding:",[0,8]," ",[0,30],"}\n.",[1],"discount-information.",[1],"game-discount-information{margin-bottom:",[0,16],";padding:",[0,20]," ",[0,30],"}\n.",[1],"discount-information .",[1],"title-tips{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;margin-left:",[0,24],";opacity:.5}\n.",[1],"discount-information-title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,48],";-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,20]," 0}\n.",[1],"discount-information-title wx-text{font-size:",[0,34],";font-weight:700}\n.",[1],"discount-information-title .",[1],"content{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"discount-information-title .",[1],"content .",[1],"count{color:#4d5578;font-size:",[0,24],";font-weight:400;opacity:.7}\n.",[1],"discount-information-title .",[1],"content .",[1],"more-arrow{height:",[0,20],";margin-left:",[0,8],";width:",[0,12],"}\n.",[1],"discount-information-container{display:-webkit-flex;display:flex}\n.",[1],"discount-information-container .",[1],"discount-main{color:#666;-webkit-flex:.9;flex:.9;overflow:hidden;padding-top:",[0,4],";width:80%}\n.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-coupon{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;height:auto}\n.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-coupon .",[1],"discount-type{height:",[0,28],";margin-right:",[0,6],";width:",[0,76],"}\n.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-coupon .",[1],"coupon{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;height:auto}\n.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-coupon .",[1],"content-coupon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,28],";margin-right:",[0,8],"}\n.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-coupon .",[1],"content-coupon .",[1],"center-label{background:url(https://obj.pipi.cn/festatic/common/image/8f16e37f952723d5d05ad26d3dd2ee9c.png)no-repeat;background-size:100% 100%;color:#f84030;font-family:PingFangSC-Medium;font-size:",[0,18],";font-weight:500;height:",[0,26],";line-height:",[0,26],"}\n.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-coupon .",[1],"content-coupon .",[1],"left-label,.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-coupon .",[1],"content-coupon .",[1],"right-label{height:",[0,26],";width:",[0,8],"}\n.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-single{height:",[0,34],";padding-bottom:",[0,12],"}\n.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-single .",[1],"discount-type{display:inline-block;height:",[0,26],";margin:",[0,-4]," ",[0,8]," ",[0,7]," 0;vertical-align:middle;width:",[0,48],"}\n.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-single wx-image.",[1],"wenhui{width:",[0,110],"}\n.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-single .",[1],"discount-text{color:#333;display:inline-block;font-size:",[0,25],";margin-bottom:",[0,14],";vertical-align:top;width:80%}\n.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-single .",[1],"discount-text .",[1],"single-text{display:block;margin-bottom:",[0,28],"}\n.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-single .",[1],"discount-text .",[1],"single-text .",[1],"discount-delete{left:",[0,8],";position:relative;text-decoration:line-through}\n.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-single .",[1],"discount-text .",[1],"single-text .",[1],"discount-gray{left:",[0,8],";position:relative}\n.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-single .",[1],"discount-text .",[1],"single-text .",[1],"discount-discount{padding-right:",[0,10],";position:relative}\n.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-single .",[1],"discount-text .",[1],"discount-span{float:left}\n.",[1],"discount-information-container .",[1],"discount-main .",[1],"discount-single .",[1],"discount-text .",[1],"discount-view{color:#405193;float:left;margin-left:",[0,8],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/discount-information/index.wxss:1:2565)",{path:"./pages/show/detail/components/discount-information/index.wxss"});
}$gwx16_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_21 || [];
function gz$gwx16_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fansWrap'])
Z([3,'goSign'])
Z([3,'item early'])
Z([3,'b_movie_hgsz1xj6_mv'])
Z([[8],'custom',[[9],[[8],'performance_id',[[7],[3,'performanceId']]],[[8],'activityId',[[6],[[7],[3,'privilegeActivityVo']],[3,'activityId']]]]])
Z([3,'row t3'])
Z([3,'w50'])
Z([[2,'&&'],[[7],[3,'showEarlyTime']],[[7],[3,'earlyTimeLimit']]])
Z([3,'#FFEAD8'])
Z([[7],[3,'mistiming']])
Z([[7],[3,'now']])
Z([[7],[3,'earlySaleTime']])
Z([3,'row t3 sp'])
Z([[2,'!'],[[7],[3,'showEarlyTime']]])
Z([3,'onsale'])
Z([3,''])
Z([3,'img'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/f2c78b1a89dd5702b217b8a1ac014a93.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([3,'会员正在优先抢票中…'])
Z([[7],[3,'showEarlyTime']])
Z([a,[[7],[3,'earlyTimeStr']]])
Z([3,'btns'])
Z(z[19])
Z([3,'handleRemind'])
Z([a,[3,'remind '],[[2,'?:'],[[6],[[7],[3,'privilegeActivityVo']],[3,'reminderActivity']],[1,'dis'],[1,'']]])
Z([[6],[[7],[3,'privilegeActivityVo']],[3,'reminderActivity']])
Z([3,'0'])
Z([3,'b_movie_q7kprp9c_mv'])
Z(z[4])
Z([a,[[2,'?:'],[[6],[[7],[3,'privilegeActivityVo']],[3,'reminderActivity']],[1,'已设提醒'],[1,'添加提醒']]])
Z([3,'sign'])
Z([3,'b_movie_nnjw5e28_mv'])
Z(z[4])
Z([a,[[2,'?:'],[[6],[[7],[3,'privilegeActivityVo']],[3,'registered']],[1,'已有特权'],[1,'验证资格']]])
Z([3,'item normal'])
Z([3,'b_movie_mzrl1uns_mv'])
Z([[8],'custom',[[8],'performance_id',[[7],[3,'performanceId']]]])
Z(z[5])
Z([3,'t1'])
Z([3,'正式开售'])
Z([[7],[3,'showNormalTime']])
Z([3,'#ffe0dc'])
Z(z[9])
Z(z[10])
Z([[7],[3,'onSaleTime']])
Z(z[12])
Z([a,[[7],[3,'normalTimeStr']]])
Z([[7],[3,'isNeedOnSaleRemind']])
Z(z[23])
Z([a,[3,'btn '],[[2,'?:'],[[6],[[7],[3,'privilegeActivityVo']],[3,'reminderProject']],[1,'dis'],[1,'']]])
Z([[6],[[7],[3,'privilegeActivityVo']],[3,'reminderProject']])
Z([3,'1'])
Z([3,'b_movie_ppfx82b3_mv'])
Z(z[36])
Z([a,[[2,'?:'],[[6],[[7],[3,'privilegeActivityVo']],[3,'reminderProject']],[1,'已设提醒'],[1,'添加提醒']]])
Z([3,'closeOnSaleRemindModal'])
Z([[7],[3,'mobile']])
Z([[7],[3,'showSalRemindModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_21=true;
var x=['./pages/show/detail/components/fans-bomb/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_21_1()
var o0V=_n('view')
_rz(z,o0V,'class',0,e,s,gg)
var cAW=_mz(z,'view',['bindtap',1,'class',1,'data-view_bid',2,'data-view_lab',3],[],e,s,gg)
var oBW=_n('view')
_rz(z,oBW,'class',5,e,s,gg)
var aDW=_n('view')
_rz(z,aDW,'class',6,e,s,gg)
_(oBW,aDW)
var lCW=_v()
_(oBW,lCW)
if(_oz(z,7,e,s,gg)){lCW.wxVkey=1
var tEW=_mz(z,'timer',['bg',8,'mistiming',1,'now',2,'onSaleTime',3],[],e,s,gg)
_(lCW,tEW)
}
lCW.wxXCkey=1
lCW.wxXCkey=3
_(cAW,oBW)
var eFW=_n('view')
_rz(z,eFW,'class',12,e,s,gg)
var bGW=_v()
_(eFW,bGW)
if(_oz(z,13,e,s,gg)){bGW.wxVkey=1
var xIW=_n('view')
_rz(z,xIW,'class',14,e,s,gg)
var oJW=_mz(z,'image',['alt',15,'class',1,'src',2],[],e,s,gg)
_(xIW,oJW)
var fKW=_n('view')
var cLW=_oz(z,18,e,s,gg)
_(fKW,cLW)
_(xIW,fKW)
_(bGW,xIW)
}
var oHW=_v()
_(eFW,oHW)
if(_oz(z,19,e,s,gg)){oHW.wxVkey=1
var hMW=_n('view')
var oNW=_oz(z,20,e,s,gg)
_(hMW,oNW)
_(oHW,hMW)
}
var cOW=_n('view')
_rz(z,cOW,'class',21,e,s,gg)
var oPW=_v()
_(cOW,oPW)
if(_oz(z,22,e,s,gg)){oPW.wxVkey=1
var lQW=_mz(z,'view',['catchtap',23,'class',1,'data-dis',2,'data-type',3,'data-view_bid',4,'data-view_lab',5],[],e,s,gg)
var aRW=_oz(z,29,e,s,gg)
_(lQW,aRW)
_(oPW,lQW)
}
var tSW=_mz(z,'view',['class',30,'data-view_bid',1,'data-view_lab',2],[],e,s,gg)
var eTW=_oz(z,33,e,s,gg)
_(tSW,eTW)
_(cOW,tSW)
oPW.wxXCkey=1
_(eFW,cOW)
bGW.wxXCkey=1
oHW.wxXCkey=1
_(cAW,eFW)
_(o0V,cAW)
var bUW=_mz(z,'view',['class',34,'data-view_bid',1,'data-view_lab',2],[],e,s,gg)
var oVW=_n('view')
_rz(z,oVW,'class',37,e,s,gg)
var oXW=_n('view')
_rz(z,oXW,'class',38,e,s,gg)
var fYW=_oz(z,39,e,s,gg)
_(oXW,fYW)
_(oVW,oXW)
var xWW=_v()
_(oVW,xWW)
if(_oz(z,40,e,s,gg)){xWW.wxVkey=1
var cZW=_mz(z,'timer',['bg',41,'mistiming',1,'now',2,'onSaleTime',3],[],e,s,gg)
_(xWW,cZW)
}
xWW.wxXCkey=1
xWW.wxXCkey=3
_(bUW,oVW)
var h1W=_n('view')
_rz(z,h1W,'class',45,e,s,gg)
var c3W=_n('view')
var o4W=_oz(z,46,e,s,gg)
_(c3W,o4W)
_(h1W,c3W)
var o2W=_v()
_(h1W,o2W)
if(_oz(z,47,e,s,gg)){o2W.wxVkey=1
var l5W=_mz(z,'view',['catchtap',48,'class',1,'data-dis',2,'data-type',3,'data-view_bid',4,'data-view_lab',5],[],e,s,gg)
var a6W=_oz(z,54,e,s,gg)
_(l5W,a6W)
_(o2W,l5W)
}
o2W.wxXCkey=1
_(bUW,h1W)
_(o0V,bUW)
var t7W=_mz(z,'remind-modal',['bind:closeRemind',55,'mobile',1,'show',2],[],e,s,gg)
_(o0V,t7W)
_(r,o0V)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/fans-bomb/index.wxml'] = [$gwx16_XC_21, './pages/show/detail/components/fans-bomb/index.wxml'];else __wxAppCode__['pages/show/detail/components/fans-bomb/index.wxml'] = $gwx16_XC_21( './pages/show/detail/components/fans-bomb/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/fans-bomb/index.wxss'] = setCssToHead([".",[1],"fansWrap{box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,160],";left:0;overflow-x:scroll;padding:0 ",[0,30],";position:absolute;scrollbar-width:none;top:",[0,-140],";white-space:nowrap;width:100%}\n.",[1],"fansWrap::-webkit-scrollbar{background-color:initial;display:none}\n.",[1],"fansWrap .",[1],"item{background:#fff;border-radius:",[0,12],";box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,124],";-webkit-justify-content:space-between;justify-content:space-between;overflow:hidden;padding:",[0,16]," ",[0,16]," ",[0,16]," ",[0,20],";width:",[0,480],"}\n.",[1],"fansWrap .",[1],"early{background:url(https://p0.pipi.cn/rock/prod/common/image/14168f0a898ae922eddc79f80b61163f.png?imageMogr2/thumbnail/2500x2500%3E)no-repeat 50%/contain;box-shadow:0 ",[0,12]," ",[0,12]," 0 rgba(209,108,3,.3);margin-right:",[0,24],"}\n.",[1],"fansWrap .",[1],"early .",[1],"t1{color:#9b4b0a;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500}\n.",[1],"fansWrap .",[1],"early .",[1],"t2{color:#9b4b0a;font-family:DIN-Medium;font-size:",[0,24],";font-weight:500}\n.",[1],"fansWrap .",[1],"early .",[1],"t3{color:#9b4b0a;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400}\n.",[1],"fansWrap .",[1],"early .",[1],"onsale{-webkit-align-items:center;align-items:center;color:#9b4b0a;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:500}\n.",[1],"fansWrap .",[1],"early .",[1],"onsale .",[1],"img{height:",[0,28],";margin-right:",[0,4],";width:",[0,28],"}\n.",[1],"fansWrap .",[1],"early .",[1],"t4{color:#610303;margin:0 ",[0,4],"}\n.",[1],"fansWrap .",[1],"early .",[1],"bg{background:#ffead8;border-radius:",[0,2],";padding:",[0,4],"}\n.",[1],"fansWrap .",[1],"normal{background:url(https://p0.pipi.cn/rock/prod/common/image/237cf2bd85ea5cb847c4807f2b7ce2b3.png?imageMogr2/thumbnail/2500x2500%3E)no-repeat 50%/contain;box-shadow:0 ",[0,12]," ",[0,12]," 0 rgba(204,71,20,.3)}\n.",[1],"fansWrap .",[1],"normal .",[1],"t1{color:#9f0404;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500}\n.",[1],"fansWrap .",[1],"normal .",[1],"t2{color:#9f0404;font-family:DIN-Medium;font-size:",[0,24],";font-weight:500}\n.",[1],"fansWrap .",[1],"normal .",[1],"t3{color:#9f0404;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400}\n.",[1],"fansWrap .",[1],"normal .",[1],"t4{color:#610303;margin:0 ",[0,4],"}\n.",[1],"fansWrap .",[1],"normal .",[1],"bg{background:#ffe0dc;border-radius:",[0,2],";padding:",[0,4],"}\n.",[1],"fansWrap .",[1],"row,.",[1],"fansWrap .",[1],"row .",[1],"btn{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"fansWrap .",[1],"row .",[1],"btn{background:#ffd5d5;border-radius:",[0,24],";color:#9f0404;font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:500;height:",[0,44],";-webkit-justify-content:center;justify-content:center;width:",[0,130],"}\n.",[1],"fansWrap .",[1],"row .",[1],"btn.",[1],"dis{background:#ffd5d5;color:rgba(159,4,4,.5)}\n.",[1],"fansWrap .",[1],"row .",[1],"btns,.",[1],"fansWrap .",[1],"row .",[1],"btns .",[1],"remind{display:-webkit-flex;display:flex}\n.",[1],"fansWrap .",[1],"row .",[1],"btns .",[1],"remind{-webkit-align-items:center;align-items:center;background:#ffdcbc;border-radius:",[0,24],";color:#9b4b0a;font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:500;height:",[0,44],";-webkit-justify-content:center;justify-content:center;margin-right:",[0,8],";width:",[0,128],"}\n.",[1],"fansWrap .",[1],"row .",[1],"btns .",[1],"remind.",[1],"dis{background:#ffdcbc;color:rgba(155,75,10,.5)}\n.",[1],"fansWrap .",[1],"row .",[1],"btns .",[1],"sign{-webkit-align-items:center;align-items:center;background-image:linear-gradient(90deg,#ffb01d 2%,#ff8405 98%);border-radius:",[0,24],";color:#fff;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:500;height:",[0,44],";-webkit-justify-content:center;justify-content:center;width:",[0,128],"}\n.",[1],"fansWrap .",[1],"sp{-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"fansWrap .",[1],"ml6{margin-left:",[0,12],"}\n.",[1],"fansWrap .",[1],"w50{height:",[0,37],";width:",[0,100],"}\n",],undefined,{path:"./pages/show/detail/components/fans-bomb/index.wxss"});
}$gwx16_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_22 || [];
function gz$gwx16_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'timer'])
Z([[6],[[7],[3,'timeInfo']],[3,'days']])
Z([3,'t2 ml6'])
Z([a,[[6],[[7],[3,'timeInfo']],[3,'days']]])
Z([3,'天'])
Z([3,'t2 bg ml4'])
Z([a,[3,'background: '],[[7],[3,'bg']]])
Z([a,[[6],[[7],[3,'timeInfo']],[3,'hours']]])
Z([3,'t4'])
Z([3,':'])
Z([3,'t2 bg'])
Z([a,z[6][1],z[6][2]])
Z([a,[[6],[[7],[3,'timeInfo']],[3,'minutes']]])
Z(z[8])
Z(z[9])
Z(z[10])
Z([a,z[6][1],z[6][2]])
Z([a,[[6],[[7],[3,'timeInfo']],[3,'seconds']]])
Z([3,'ml4'])
Z([3,'后开抢'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_22=true;
var x=['./pages/show/detail/components/fans-timer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_22_1()
var b9W=_n('view')
_rz(z,b9W,'class',0,e,s,gg)
var o0W=_v()
_(b9W,o0W)
if(_oz(z,1,e,s,gg)){o0W.wxVkey=1
var xAX=_n('view')
_rz(z,xAX,'class',2,e,s,gg)
var oBX=_oz(z,3,e,s,gg)
_(xAX,oBX)
_(o0W,xAX)
var fCX=_n('text')
var cDX=_oz(z,4,e,s,gg)
_(fCX,cDX)
_(o0W,fCX)
}
var hEX=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oFX=_oz(z,7,e,s,gg)
_(hEX,oFX)
_(b9W,hEX)
var cGX=_n('view')
_rz(z,cGX,'class',8,e,s,gg)
var oHX=_oz(z,9,e,s,gg)
_(cGX,oHX)
_(b9W,cGX)
var lIX=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var aJX=_oz(z,12,e,s,gg)
_(lIX,aJX)
_(b9W,lIX)
var tKX=_n('view')
_rz(z,tKX,'class',13,e,s,gg)
var eLX=_oz(z,14,e,s,gg)
_(tKX,eLX)
_(b9W,tKX)
var bMX=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var oNX=_oz(z,17,e,s,gg)
_(bMX,oNX)
_(b9W,bMX)
var xOX=_n('text')
_rz(z,xOX,'class',18,e,s,gg)
var oPX=_oz(z,19,e,s,gg)
_(xOX,oPX)
_(b9W,xOX)
o0W.wxXCkey=1
_(r,b9W)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/fans-timer/index.wxml'] = [$gwx16_XC_22, './pages/show/detail/components/fans-timer/index.wxml'];else __wxAppCode__['pages/show/detail/components/fans-timer/index.wxml'] = $gwx16_XC_22( './pages/show/detail/components/fans-timer/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/fans-timer/index.wxss'] = setCssToHead([".",[1],"timer{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"timer .",[1],"t2{font-family:DIN-Medium;font-size:",[0,24],";font-weight:500}\n.",[1],"timer .",[1],"bg{border-radius:",[0,4],";padding:",[0,2]," ",[0,4],"}\n.",[1],"timer .",[1],"t4{color:#610303;margin:0 ",[0,4],"}\n.",[1],"timer .",[1],"ml6{margin-left:",[0,12],"}\n.",[1],"timer .",[1],"ml4{margin-left:",[0,8],"}\n",],undefined,{path:"./pages/show/detail/components/fans-timer/index.wxss"});
}$gwx16_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_23 || [];
function gz$gwx16_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'text'])
Z([3,'预填实名制及收货地址，抢票快人一步'])
Z([3,'openFillInfo'])
Z([3,'text-button'])
Z([3,'去填写'])
Z([3,'text-arrow'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/red-arrow@3x.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_23=true;
var x=['./pages/show/detail/components/fill-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_23_1()
var cRX=_n('view')
_rz(z,cRX,'class',0,e,s,gg)
var hSX=_n('text')
var oTX=_oz(z,1,e,s,gg)
_(hSX,oTX)
_(cRX,hSX)
var cUX=_mz(z,'text',['bindtap',2,'class',1],[],e,s,gg)
var oVX=_oz(z,4,e,s,gg)
_(cUX,oVX)
_(cRX,cUX)
var lWX=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(cRX,lWX)
_(r,cRX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/fill-info/index.wxml'] = [$gwx16_XC_23, './pages/show/detail/components/fill-info/index.wxml'];else __wxAppCode__['pages/show/detail/components/fill-info/index.wxml'] = $gwx16_XC_23( './pages/show/detail/components/fill-info/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/fill-info/index.wxss'] = setCssToHead([".",[1],"text{color:#666;display:inline-block;font-size:",[0,26],";font-weight:400;line-height:",[0,40],"}\n.",[1],"text-button{color:#f93a3c;font-weight:500;margin-left:",[0,10],";position:relative}\n.",[1],"text-arrow{display:inline-block;height:",[0,20],";margin-left:",[0,10],";width:",[0,12],"}\n",],undefined,{path:"./pages/show/detail/components/fill-info/index.wxss"});
}$gwx16_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_24 || [];
function gz$gwx16_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fold-card'])
Z([3,'flex-v-between'])
Z([3,'label'])
Z([a,[[7],[3,'label']]])
Z([[7],[3,'shouldShowFoldBtn']])
Z([3,'toggleFold'])
Z([3,'btn-txt'])
Z([3,'btn-txt-content'])
Z([a,[[2,'?:'],[[7],[3,'showAll']],[[7],[3,'foldTxt']],[[7],[3,'unFoldTxt']]]])
Z([a,[3,'arrow-icon '],[[2,'?:'],[[7],[3,'showAll']],[1,'down'],[1,'up']]])
Z([3,'https://obj.pipi.cn/festatic/common/media/1645433210025-arrow-right.png'])
Z([a,[3,'fold-content '],[[2,'?:'],[[7],[3,'showAll']],[1,''],[1,'fold']]])
Z([3,'content-wrapper'])
Z([a,[3,'-webkit-line-clamp: '],[[7],[3,'maxLines']]])
Z([a,[[7],[3,'contentTxt']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_24=true;
var x=['./pages/show/detail/components/fold-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_24_1()
var tYX=_n('view')
_rz(z,tYX,'class',0,e,s,gg)
var eZX=_n('view')
_rz(z,eZX,'class',1,e,s,gg)
var o2X=_n('view')
_rz(z,o2X,'class',2,e,s,gg)
var x3X=_oz(z,3,e,s,gg)
_(o2X,x3X)
_(eZX,o2X)
var b1X=_v()
_(eZX,b1X)
if(_oz(z,4,e,s,gg)){b1X.wxVkey=1
var o4X=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var f5X=_n('span')
_rz(z,f5X,'class',7,e,s,gg)
var c6X=_oz(z,8,e,s,gg)
_(f5X,c6X)
_(o4X,f5X)
var h7X=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(o4X,h7X)
_(b1X,o4X)
}
b1X.wxXCkey=1
_(tYX,eZX)
var o8X=_mz(z,'view',['class',11,'id',1,'style',2],[],e,s,gg)
var c9X=_oz(z,14,e,s,gg)
_(o8X,c9X)
_(tYX,o8X)
_(r,tYX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/fold-card/index.wxml'] = [$gwx16_XC_24, './pages/show/detail/components/fold-card/index.wxml'];else __wxAppCode__['pages/show/detail/components/fold-card/index.wxml'] = $gwx16_XC_24( './pages/show/detail/components/fold-card/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/fold-card/index.wxss'] = setCssToHead([".",[1],"fold-card{color:#fff;font-family:PingFangSC-Regular;margin-top:",[0,40],";text-align:left}\n.",[1],"flex-v-between{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,36],";-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"label{font-family:PingFangSC-Semibold;font-size:",[0,30],";font-weight:700}\n.",[1],"btn-txt{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-size:",[0,26],";opacity:.6}\n.",[1],"btn-txt .",[1],"btn-txt-content{margin-right:",[0,10],"}\n.",[1],"arrow-icon{height:",[0,24],";width:",[0,24],"}\n.",[1],"arrow-icon.",[1],"up{-webkit-transform:rotate(90deg);transform:rotate(90deg)}\n.",[1],"arrow-icon.",[1],"down{-webkit-transform:rotate(-90deg);transform:rotate(-90deg)}\n.",[1],"fold-content{font-family:PingFangSC-Regular;font-size:",[0,26],";line-height:",[0,40],";margin-top:",[0,20],";opacity:.8;overflow:hidden}\n.",[1],"fold-content.",[1],"fold{-webkit-box-orient:vertical;-webkit-line-clamp:3;display:-webkit-box;text-overflow:ellipsis}\n",],undefined,{path:"./pages/show/detail/components/fold-card/index.wxss"});
}$gwx16_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_25 || [];
function gz$gwx16_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fold-mask'])
Z([[7],[3,'foldStatus']])
Z([3,'fold-mask-box'])
Z([3,'fold-mask-button'])
Z([3,'container'])
Z([3,'toggleFoldMask'])
Z([3,'button'])
Z([a,[[2,'?:'],[[7],[3,'foldStatus']],[1,'展开更多'],[1,'收起']]])
Z(z[1])
Z([3,'https://obj.pipi.cn/festatic/common/media/1662379790905-down_more.png'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1662379828535-up_more.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_25=true;
var x=['./pages/show/detail/components/fold-mask/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_25_1()
var lAY=_n('view')
_rz(z,lAY,'class',0,e,s,gg)
var aBY=_v()
_(lAY,aBY)
if(_oz(z,1,e,s,gg)){aBY.wxVkey=1
var tCY=_n('view')
_rz(z,tCY,'class',2,e,s,gg)
_(aBY,tCY)
}
var eDY=_n('view')
_rz(z,eDY,'class',3,e,s,gg)
var bEY=_n('view')
_rz(z,bEY,'class',4,e,s,gg)
var oFY=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var oHY=_oz(z,7,e,s,gg)
_(oFY,oHY)
var xGY=_v()
_(oFY,xGY)
if(_oz(z,8,e,s,gg)){xGY.wxVkey=1
var fIY=_n('image')
_rz(z,fIY,'src',9,e,s,gg)
_(xGY,fIY)
}
else{xGY.wxVkey=2
var cJY=_n('image')
_rz(z,cJY,'src',10,e,s,gg)
_(xGY,cJY)
}
xGY.wxXCkey=1
_(bEY,oFY)
_(eDY,bEY)
_(lAY,eDY)
aBY.wxXCkey=1
_(r,lAY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/fold-mask/index.wxml'] = [$gwx16_XC_25, './pages/show/detail/components/fold-mask/index.wxml'];else __wxAppCode__['pages/show/detail/components/fold-mask/index.wxml'] = $gwx16_XC_25( './pages/show/detail/components/fold-mask/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/fold-mask/index.wxss'] = setCssToHead([".",[1],"fold-mask{bottom:0;left:0;min-height:",[0,88],";position:absolute;width:100%}\n.",[1],"fold-mask-button{background:#fff;height:",[0,88],";position:relative;width:100%}\n.",[1],"fold-mask-button .",[1],"container{bottom:",[0,14],";height:",[0,60],";position:absolute;width:100%}\n.",[1],"fold-mask-button .",[1],"container .",[1],"button{-webkit-align-items:center;align-items:center;color:#f03d37;display:-webkit-flex;display:flex;font-size:",[0,26],";height:",[0,60],";-webkit-justify-content:center;justify-content:center;line-height:",[0,60],";margin:0 auto;width:",[0,220],"}\n.",[1],"fold-mask-button .",[1],"container .",[1],"button wx-image{height:",[0,12],";width:",[0,24],"}\n.",[1],"fold-mask-box{background:linear-gradient(hsla(0,0%,100%,0),hsla(0,0%,100%,.8) 55%,#fff);height:",[0,80],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/fold-mask/index.wxss:1:530)",{path:"./pages/show/detail/components/fold-mask/index.wxss"});
}$gwx16_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_26 || [];
function gz$gwx16_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'group-buying'])
Z([3,'header'])
Z([3,'header-title'])
Z([3,'image'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/2c0d5a74e41355b26fabfd7be7eb8db6.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([3,'header-sub-title'])
Z([3,'list'])
Z([3,'list-item'])
Z([3,''])
Z(z[3])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/0ac7488abeb6de0298e9e781afa8fec6.png?imageMogr2/thumbnail/2500x2500%3E'])
Z(z[8])
Z([3,'先囤券再兑换'])
Z(z[7])
Z(z[8])
Z(z[3])
Z(z[10])
Z(z[8])
Z([3,'不用可退'])
Z([a,[3,'content '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'originList']],[3,'length']],[1,1]],[1,'only-one-item'],[1,'']]])
Z([3,'show-list'])
Z([3,'item'])
Z([[7],[3,'showList']])
Z([3,'productId'])
Z([3,'onCountDownFinish'])
Z([[7],[3,'cityId']])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'showList']],[3,'length']],[1,1]]])
Z([[7],[3,'item']])
Z([[7],[3,'performanceId']])
Z([[2,'&&'],[[2,'<'],[[6],[[7],[3,'originList']],[3,'length']],[1,5]],[[7],[3,'showUpDown']]])
Z([3,'handleClickUpDown'])
Z([3,'show-up-down'])
Z([[7],[3,'isUp']])
Z([3,'收起'])
Z([3,'up'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/1214feb7dea6ede0fbcb1d52dc11ed95.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([[2,'!'],[[7],[3,'isUp']]])
Z([3,'查看全部'])
Z([3,'number'])
Z([a,[[6],[[7],[3,'originList']],[3,'length']]])
Z([3,'个团购'])
Z([3,'down'])
Z(z[35])
Z([[2,'>='],[[6],[[7],[3,'originList']],[3,'length']],[1,5]])
Z([3,'handleOpenPopup'])
Z([3,'show-all-group-buying'])
Z(z[37])
Z(z[38])
Z([a,z[39][1]])
Z(z[40])
Z([3,'right'])
Z(z[35])
Z([[7],[3,'show']])
Z([3,'handleClose'])
Z([1,true])
Z([[7],[3,'popupInfo']])
Z([3,'all-group-buying'])
Z(z[20])
Z([3,'index'])
Z(z[21])
Z([[7],[3,'originList']])
Z(z[23])
Z(z[24])
Z(z[25])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'originList']],[3,'length']],[1,1]]])
Z(z[27])
Z(z[28])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_26=true;
var x=['./pages/show/detail/components/group-buying/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_26_1()
var oLY=_n('view')
_rz(z,oLY,'class',0,e,s,gg)
var oNY=_n('view')
_rz(z,oNY,'class',1,e,s,gg)
var lOY=_n('view')
_rz(z,lOY,'class',2,e,s,gg)
var aPY=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(lOY,aPY)
_(oNY,lOY)
var tQY=_n('view')
_rz(z,tQY,'class',5,e,s,gg)
var eRY=_n('view')
_rz(z,eRY,'class',6,e,s,gg)
var bSY=_n('view')
_rz(z,bSY,'class',7,e,s,gg)
var oTY=_mz(z,'image',['alt',8,'class',1,'src',2,'srcset',3],[],e,s,gg)
_(bSY,oTY)
var xUY=_n('text')
var oVY=_oz(z,12,e,s,gg)
_(xUY,oVY)
_(bSY,xUY)
_(eRY,bSY)
var fWY=_n('view')
_rz(z,fWY,'class',13,e,s,gg)
var cXY=_mz(z,'image',['alt',14,'class',1,'src',2,'srcset',3],[],e,s,gg)
_(fWY,cXY)
var hYY=_n('text')
var oZY=_oz(z,18,e,s,gg)
_(hYY,oZY)
_(fWY,hYY)
_(eRY,fWY)
_(tQY,eRY)
_(oNY,tQY)
_(oLY,oNY)
var c1Y=_n('view')
_rz(z,c1Y,'class',19,e,s,gg)
var a4Y=_n('view')
_rz(z,a4Y,'class',20,e,s,gg)
var t5Y=_v()
_(a4Y,t5Y)
var e6Y=function(o8Y,b7Y,x9Y,gg){
var fAZ=_mz(z,'item',['bind:onCountDownFinish',24,'cityId',1,'isLastChild',2,'item',3,'performanceId',4],[],o8Y,b7Y,gg)
_(x9Y,fAZ)
return x9Y
}
t5Y.wxXCkey=4
_2z(z,22,e6Y,e,s,gg,t5Y,'item','index','productId')
_(c1Y,a4Y)
var o2Y=_v()
_(c1Y,o2Y)
if(_oz(z,29,e,s,gg)){o2Y.wxVkey=1
var cBZ=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
var hCZ=_v()
_(cBZ,hCZ)
if(_oz(z,32,e,s,gg)){hCZ.wxVkey=1
var cEZ=_n('view')
var oFZ=_n('view')
var lGZ=_oz(z,33,e,s,gg)
_(oFZ,lGZ)
_(cEZ,oFZ)
var aHZ=_mz(z,'image',['class',34,'src',1],[],e,s,gg)
_(cEZ,aHZ)
_(hCZ,cEZ)
}
var oDZ=_v()
_(cBZ,oDZ)
if(_oz(z,36,e,s,gg)){oDZ.wxVkey=1
var tIZ=_n('view')
var eJZ=_n('view')
var bKZ=_oz(z,37,e,s,gg)
_(eJZ,bKZ)
var oLZ=_n('text')
_rz(z,oLZ,'class',38,e,s,gg)
var xMZ=_oz(z,39,e,s,gg)
_(oLZ,xMZ)
_(eJZ,oLZ)
var oNZ=_oz(z,40,e,s,gg)
_(eJZ,oNZ)
_(tIZ,eJZ)
var fOZ=_mz(z,'image',['class',41,'src',1],[],e,s,gg)
_(tIZ,fOZ)
_(oDZ,tIZ)
}
hCZ.wxXCkey=1
oDZ.wxXCkey=1
_(o2Y,cBZ)
}
var l3Y=_v()
_(c1Y,l3Y)
if(_oz(z,43,e,s,gg)){l3Y.wxVkey=1
var cPZ=_mz(z,'view',['bindtap',44,'class',1],[],e,s,gg)
var hQZ=_n('view')
var oRZ=_oz(z,46,e,s,gg)
_(hQZ,oRZ)
var cSZ=_n('text')
_rz(z,cSZ,'class',47,e,s,gg)
var oTZ=_oz(z,48,e,s,gg)
_(cSZ,oTZ)
_(hQZ,cSZ)
var lUZ=_oz(z,49,e,s,gg)
_(hQZ,lUZ)
_(cPZ,hQZ)
var aVZ=_mz(z,'image',['class',50,'src',1],[],e,s,gg)
_(cPZ,aVZ)
_(l3Y,cPZ)
}
o2Y.wxXCkey=1
l3Y.wxXCkey=1
_(oLY,c1Y)
var cMY=_v()
_(oLY,cMY)
if(_oz(z,52,e,s,gg)){cMY.wxVkey=1
var tWZ=_mz(z,'popup',['bind:tapclose',53,'hasMask',1,'info',2],[],e,s,gg)
var eXZ=_n('view')
_rz(z,eXZ,'class',56,e,s,gg)
var bYZ=_n('view')
_rz(z,bYZ,'class',57,e,s,gg)
var oZZ=_v()
_(bYZ,oZZ)
var x1Z=function(f3Z,o2Z,c4Z,gg){
var o6Z=_mz(z,'item',['bind:onCountDownFinish',62,'cityId',1,'isLastChild',2,'item',3,'performanceId',4],[],f3Z,o2Z,gg)
_(c4Z,o6Z)
return c4Z
}
oZZ.wxXCkey=4
_2z(z,60,x1Z,e,s,gg,oZZ,'item','index','productId')
_(eXZ,bYZ)
_(tWZ,eXZ)
_(cMY,tWZ)
}
cMY.wxXCkey=1
cMY.wxXCkey=3
_(r,oLY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/group-buying/index.wxml'] = [$gwx16_XC_26, './pages/show/detail/components/group-buying/index.wxml'];else __wxAppCode__['pages/show/detail/components/group-buying/index.wxml'] = $gwx16_XC_26( './pages/show/detail/components/group-buying/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/group-buying/index.wxss'] = setCssToHead([".",[1],"group-buying{background-image:linear-gradient(134deg,#ffeded,#ffeaea);border-radius:",[0,24],";border-top:",[0,1]," solid #fff;margin-bottom:",[0,16],";padding:0 ",[0,8]," ",[0,8],"}\n.",[1],"group-buying .",[1],"header{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,34],";-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,16]," ",[0,24],"}\n.",[1],"group-buying .",[1],"header .",[1],"header-title{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"group-buying .",[1],"header .",[1],"header-title .",[1],"image{height:",[0,30],";width:",[0,146],"}\n.",[1],"group-buying .",[1],"header .",[1],"header-sub-title .",[1],"list{display:-webkit-flex;display:flex}\n.",[1],"group-buying .",[1],"header .",[1],"header-sub-title .",[1],"list .",[1],"list-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-right:",[0,16],"}\n.",[1],"group-buying .",[1],"header .",[1],"header-sub-title .",[1],"list .",[1],"list-item:last-child{margin-right:0}\n.",[1],"group-buying .",[1],"header .",[1],"header-sub-title .",[1],"list .",[1],"list-item .",[1],"image{height:",[0,22],";margin-right:",[0,8],";width:",[0,22],"}\n.",[1],"group-buying .",[1],"header .",[1],"header-sub-title .",[1],"list .",[1],"list-item wx-text{color:#f03d37;font-size:",[0,22],"}\n.",[1],"group-buying .",[1],"content{background:#fff;border-radius:",[0,20],"}\n.",[1],"group-buying .",[1],"content .",[1],"show-all-group-buying,.",[1],"group-buying .",[1],"content .",[1],"show-up-down{color:#f03d37;display:-webkit-flex;display:flex;font-size:",[0,22],";-webkit-justify-content:center;justify-content:center;line-height:",[0,22],";padding:",[0,24]," 0}\n.",[1],"group-buying .",[1],"content .",[1],"show-all-group-buying .",[1],"number,.",[1],"group-buying .",[1],"content .",[1],"show-up-down .",[1],"number{display:inline-block;margin:0 ",[0,6],"}\n.",[1],"group-buying .",[1],"content .",[1],"show-all-group-buying wx-image,.",[1],"group-buying .",[1],"content .",[1],"show-up-down wx-image{height:",[0,24],";margin-left:",[0,4],";width:",[0,24],"}\n.",[1],"group-buying .",[1],"content .",[1],"show-all-group-buying wx-image.",[1],"down,.",[1],"group-buying .",[1],"content .",[1],"show-up-down wx-image.",[1],"down{-webkit-transform:rotate(180deg);transform:rotate(180deg)}\n.",[1],"group-buying .",[1],"content .",[1],"show-all-group-buying wx-image.",[1],"right,.",[1],"group-buying .",[1],"content .",[1],"show-up-down wx-image.",[1],"right{-webkit-transform:rotate(90deg);transform:rotate(90deg)}\n.",[1],"group-buying .",[1],"content .",[1],"show-up-down wx-view{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"group-buying .",[1],"content.",[1],"only-one-item{padding-bottom:",[0,20],"}\n.",[1],"group-buying .",[1],"all-group-buying{padding-bottom:",[0,24],"}\n.",[1],"group-buying .",[1],"group-buy-popup .",[1],"all-group-buying{padding-bottom:",[0,44],"}\n.",[1],"group-buying .",[1],"group-buy-popup .",[1],"all-group-buying .",[1],"group-buying-item{margin-left:",[0,32],";margin-right:",[0,32],"}\n.",[1],"group-buying .",[1],"group-buy-popup .",[1],"all-group-buying .",[1],"group-buying-item:first-child{padding-top:",[0,32],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/group-buying/index.wxss:1:2001)",{path:"./pages/show/detail/components/group-buying/index.wxss"});
}$gwx16_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_27 || [];
function gz$gwx16_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([a,[3,'group-buying-item '],[[2,'?:'],[[7],[3,'isLastChild']],[1,'last-child'],[1,'']]])
Z([3,'left-info'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'item']],[3,'productName']]])
Z([3,'labels'])
Z([3,'lIndex'])
Z([3,'lItem'])
Z([[6],[[7],[3,'item']],[3,'labels']])
Z([3,'productId'])
Z([3,'label-item'])
Z([3,'item-text'])
Z([a,[[6],[[7],[3,'lItem']],[3,'title']]])
Z([[2,'!=='],[[7],[3,'lIndex']],[[2,'-'],[[6],[[6],[[7],[3,'item']],[3,'labels']],[3,'length']],[1,1]]])
Z([3,'divider'])
Z([3,'price-group'])
Z([3,'price'])
Z([3,'currency'])
Z([3,'¥'])
Z([a,[[6],[[7],[3,'item']],[3,'sellPrice']]])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'sellPrice']],[[6],[[7],[3,'item']],[3,'storePrice']]])
Z([3,'delete-price'])
Z([a,z[18],[[6],[[7],[3,'item']],[3,'storePrice']]])
Z(z[20])
Z([3,'discount'])
Z([3,'image'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/e8b16cbb06e2bd3a7045a3ec82031592.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([3,'text'])
Z([a,[[6],[[7],[3,'item']],[3,'priceDiscount']],[3,'折']])
Z([[2,'!'],[[7],[3,'timeIsEnd']]])
Z([3,'right-btn time-not-end'])
Z([3,'show'])
Z([a,[[7],[3,'sellTime']]])
Z([3,'buy'])
Z([3,'即将开抢'])
Z([[7],[3,'timeIsEnd']])
Z([3,'right-btn time-end'])
Z([[6],[[7],[3,'item']],[3,'sellNumDesc']])
Z(z[31])
Z([a,[3,'已售'],[[6],[[7],[3,'item']],[3,'sellNumDesc']]])
Z(z[33])
Z([3,'立即抢'])
Z([3,'count-down-text'])
Z([[7],[3,'item']])
Z([3,'onCountDownFinish'])
Z([[6],[[7],[3,'item']],[3,'currentTime']])
Z([[6],[[7],[3,'item']],[3,'endTime']])
Z(z[14])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_27=true;
var x=['./pages/show/detail/components/group-buying/item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_27_1()
var o8Z=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var tA1=_n('view')
_rz(z,tA1,'class',2,e,s,gg)
var eB1=_n('view')
_rz(z,eB1,'class',3,e,s,gg)
var bC1=_oz(z,4,e,s,gg)
_(eB1,bC1)
_(tA1,eB1)
var oD1=_n('view')
_rz(z,oD1,'class',5,e,s,gg)
var xE1=_v()
_(oD1,xE1)
var oF1=function(cH1,fG1,hI1,gg){
var cK1=_n('view')
_rz(z,cK1,'class',10,cH1,fG1,gg)
var lM1=_n('text')
_rz(z,lM1,'class',11,cH1,fG1,gg)
var aN1=_oz(z,12,cH1,fG1,gg)
_(lM1,aN1)
_(cK1,lM1)
var oL1=_v()
_(cK1,oL1)
if(_oz(z,13,cH1,fG1,gg)){oL1.wxVkey=1
var tO1=_n('text')
_rz(z,tO1,'class',14,cH1,fG1,gg)
_(oL1,tO1)
}
oL1.wxXCkey=1
_(hI1,cK1)
return hI1
}
xE1.wxXCkey=2
_2z(z,8,oF1,e,s,gg,xE1,'lItem','lIndex','productId')
_(tA1,oD1)
var eP1=_n('view')
_rz(z,eP1,'class',15,e,s,gg)
var xS1=_n('view')
_rz(z,xS1,'class',16,e,s,gg)
var oT1=_n('text')
_rz(z,oT1,'class',17,e,s,gg)
var fU1=_oz(z,18,e,s,gg)
_(oT1,fU1)
_(xS1,oT1)
var cV1=_oz(z,19,e,s,gg)
_(xS1,cV1)
_(eP1,xS1)
var bQ1=_v()
_(eP1,bQ1)
if(_oz(z,20,e,s,gg)){bQ1.wxVkey=1
var hW1=_n('view')
_rz(z,hW1,'class',21,e,s,gg)
var oX1=_oz(z,22,e,s,gg)
_(hW1,oX1)
_(bQ1,hW1)
}
var oR1=_v()
_(eP1,oR1)
if(_oz(z,23,e,s,gg)){oR1.wxVkey=1
var cY1=_n('view')
_rz(z,cY1,'class',24,e,s,gg)
var oZ1=_mz(z,'image',['class',25,'src',1],[],e,s,gg)
_(cY1,oZ1)
var l11=_n('view')
_rz(z,l11,'class',27,e,s,gg)
var a21=_oz(z,28,e,s,gg)
_(l11,a21)
_(cY1,l11)
_(oR1,cY1)
}
bQ1.wxXCkey=1
oR1.wxXCkey=1
_(tA1,eP1)
_(o8Z,tA1)
var l9Z=_v()
_(o8Z,l9Z)
if(_oz(z,29,e,s,gg)){l9Z.wxVkey=1
var t31=_n('view')
_rz(z,t31,'class',30,e,s,gg)
var e41=_n('view')
_rz(z,e41,'class',31,e,s,gg)
var b51=_oz(z,32,e,s,gg)
_(e41,b51)
_(t31,e41)
var o61=_n('view')
_rz(z,o61,'class',33,e,s,gg)
var x71=_oz(z,34,e,s,gg)
_(o61,x71)
_(t31,o61)
_(l9Z,t31)
}
var a0Z=_v()
_(o8Z,a0Z)
if(_oz(z,35,e,s,gg)){a0Z.wxVkey=1
var o81=_n('view')
_rz(z,o81,'class',36,e,s,gg)
var f91=_v()
_(o81,f91)
if(_oz(z,37,e,s,gg)){f91.wxVkey=1
var c01=_n('view')
_rz(z,c01,'class',38,e,s,gg)
var hA2=_oz(z,39,e,s,gg)
_(c01,hA2)
_(f91,c01)
}
var oB2=_n('view')
_rz(z,oB2,'class',40,e,s,gg)
var cC2=_oz(z,41,e,s,gg)
_(oB2,cC2)
_(o81,oB2)
var oD2=_n('view')
_rz(z,oD2,'class',42,e,s,gg)
var lE2=_v()
_(oD2,lE2)
if(_oz(z,43,e,s,gg)){lE2.wxVkey=1
var aF2=_mz(z,'group-purchase-count-down',['bind:onCountDownFinish',44,'currentTime',1,'endTime',2],[],e,s,gg)
_(lE2,aF2)
}
lE2.wxXCkey=1
lE2.wxXCkey=3
_(o81,oD2)
f91.wxXCkey=1
_(a0Z,o81)
}
var tG2=_n('view')
_rz(z,tG2,'class',47,e,s,gg)
_(o8Z,tG2)
l9Z.wxXCkey=1
a0Z.wxXCkey=1
a0Z.wxXCkey=3
_(r,o8Z)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/group-buying/item/index.wxml'] = [$gwx16_XC_27, './pages/show/detail/components/group-buying/item/index.wxml'];else __wxAppCode__['pages/show/detail/components/group-buying/item/index.wxml'] = $gwx16_XC_27( './pages/show/detail/components/group-buying/item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/group-buying/item/index.wxss'] = setCssToHead(["@font-face{font-family:DINPro-Bold;src:url(https://obj.pipi.cn/festatic/common/media/1653900797816-DINPro-Bold.OTF)}\n.",[1],"center__v{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"center__h{left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"group-buying-item{border-bottom:",[0,1]," solid #efefef;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-left:",[0,24],";margin-right:",[0,24],";padding-bottom:",[0,20],";padding-top:",[0,20],"}\n.",[1],"group-buying-item .",[1],"count-down-text{color:#fb3e26;font-family:DIN-Bold;font-size:",[0,20],";line-height:",[0,20],";margin-bottom:",[0,4],";margin-top:",[0,8],";text-align:left}\n.",[1],"group-buying-item.",[1],"last-child{border-bottom:0;padding-bottom:0}\n.",[1],"group-buying-item .",[1],"left-info{-webkit-flex:1;flex:1;overflow:hidden}\n.",[1],"group-buying-item .",[1],"title{-webkit-line-clamp:2;-webkit-box-orient:vertical;-webkit-align-content:center;align-content:center;color:#222;display:-webkit-box;font-size:",[0,26],";font-weight:600;line-height:",[0,38],";margin-bottom:",[0,8],";overflow:hidden;text-align:left;text-overflow:-o-ellipsis-lastline;text-overflow:ellipsis}\n.",[1],"group-buying-item .",[1],"labels{display:-webkit-flex;display:flex;margin-bottom:",[0,20],";overflow:hidden;white-space:nowrap}\n.",[1],"group-buying-item .",[1],"labels .",[1],"label-item{color:#666;font-size:0}\n.",[1],"group-buying-item .",[1],"labels .",[1],"label-item .",[1],"item-text{font-size:",[0,22],";font-weight:400}\n.",[1],"group-buying-item .",[1],"labels .",[1],"label-item .",[1],"divider{background:#ccc;display:inline-block;height:",[0,16],";margin-left:",[0,8],";margin-right:",[0,8],";-webkit-transform:scaleX(.5);transform:scaleX(.5);width:",[0,1],"}\n.",[1],"group-buying-item .",[1],"price-group{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;margin-bottom:",[0,4],"}\n.",[1],"group-buying-item .",[1],"price-group .",[1],"price{color:#f03d37;font-family:DINPro-Bold;font-size:",[0,28],";font-size:",[0,34],";line-height:",[0,24],";margin-right:",[0,4],"}\n.",[1],"group-buying-item .",[1],"price-group .",[1],"price .",[1],"currency{font-size:",[0,24],";margin-right:",[0,4],"}\n.",[1],"group-buying-item .",[1],"price-group .",[1],"delete-price{color:#999;font-size:",[0,22],";font-weight:400;line-height:",[0,24],";margin-right:",[0,8],";text-decoration:line-through}\n.",[1],"group-buying-item .",[1],"price-group .",[1],"discount{-webkit-align-content:center;align-content:center;color:#fa8500;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;height:",[0,28],";margin-left:",[0,10],";position:relative}\n.",[1],"group-buying-item .",[1],"price-group .",[1],"discount::after{border-bottom:",[0,2]," solid #fa850080;border-radius:",[0,12],";border-right:",[0,2]," solid #fa850080;border-top:",[0,2]," solid #fa850080;box-sizing:border-box;content:\x22\x22;height:200%;position:absolute;-webkit-transform:scale(.5,.5);transform:scale(.5,.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:200%}\n.",[1],"group-buying-item .",[1],"price-group .",[1],"discount .",[1],"image{height:",[0,28],";left:",[0,-10],";position:absolute;width:",[0,32],"}\n.",[1],"group-buying-item .",[1],"price-group .",[1],"discount .",[1],"text{font-size:",[0,20],";line-height:",[0,30],";padding-left:",[0,24],";padding-right:",[0,6],"}\n.",[1],"group-buying-item .",[1],"right-btn{-webkit-align-self:center;align-self:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:",[0,22],"}\n.",[1],"group-buying-item .",[1],"right-btn.",[1],"time-end{-webkit-align-items:center;align-items:center;margin-left:",[0,40],"}\n.",[1],"group-buying-item .",[1],"right-btn.",[1],"time-not-end{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-left:",[0,10],";min-width:",[0,200],"}\n.",[1],"group-buying-item .",[1],"right-btn.",[1],"time-not-end .",[1],"show{color:#f03d37;font-family:PingFangSC-Regular}\n.",[1],"group-buying-item .",[1],"right-btn.",[1],"time-not-end .",[1],"buy{font-family:PingFangSC-Medium;opacity:.5}\n.",[1],"group-buying-item .",[1],"right-btn .",[1],"show{color:#999;font-family:PingFangSC-Regular;line-height:",[0,28],";margin-bottom:",[0,8],"}\n.",[1],"group-buying-item .",[1],"right-btn .",[1],"buy{background-image:linear-gradient(99deg,#fa5339,#ff6b3b 92%);border-radius:",[0,28],";color:#fff;font-family:PingFangSC-Medium;font-weight:500;height:",[0,56],";line-height:",[0,56],";text-align:center;width:",[0,118],"}\n",],undefined,{path:"./pages/show/detail/components/group-buying/item/index.wxss"});
}$gwx16_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_28 || [];
function gz$gwx16_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'show-info '],[[2,'?:'],[[7],[3,'isGameProject']],[1,''],[1,'heightNormal']]])
Z([3,'show-info-top'])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'performance']],[3,'billBoardVO']],[[2,'!'],[[7],[3,'isGameProject']]]],[1,'infoFlex'],[1,'']])
Z([a,[3,'show-name '],[[2,'?:'],[[6],[[7],[3,'performance']],[3,'self']],[1,'show-name-has-tap'],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'performance']],[3,'self']],[[6],[[7],[3,'performance']],[3,'generalAgent']]],[[6],[[7],[3,'performance']],[3,'exclusive']]])
Z([3,'tap exclusive-agent'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'pixelRatio']],[1,3]],[1,'https://s0.pipi.cn/wxapp/images/show/newDetail/exclusive-agent@3x.png'],[1,'https://s0.pipi.cn/wxapp/images/show/newDetail/exclusive-agent@2x.png']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'performance']],[3,'self']],[[2,'!'],[[6],[[7],[3,'performance']],[3,'generalAgent']]]],[[6],[[7],[3,'performance']],[3,'exclusive']]])
Z([3,'tap exclusive'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'pixelRatio']],[1,3]],[1,'https://s0.pipi.cn/wxapp/images/show/newDetail/exclusive@3x.png'],[1,'https://s0.pipi.cn/wxapp/images/show/newDetail/exclusive@2x.png']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'performance']],[3,'self']],[[6],[[7],[3,'performance']],[3,'generalAgent']]],[[2,'!'],[[6],[[7],[3,'performance']],[3,'exclusive']]]])
Z([3,'tap agent'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'pixelRatio']],[1,3]],[1,'https://s0.pipi.cn/wxapp/images/show/newDetail/agent@3x.png'],[1,'https://s0.pipi.cn/wxapp/images/show/newDetail/agent@2x.png']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'projectType']],[1,1]],[1,false]])
Z([3,'tap tag-fans'])
Z([3,'aspectFit'])
Z([1,'https://s0.pipi.cn/wxapp/images/show/newDetail/fans-tag2@3x.png'])
Z([a,[[6],[[7],[3,'performance']],[3,'name']]])
Z([[7],[3,'isGameProject']])
Z([3,'game-project-txt-wrapper'])
Z([[7],[3,'gameProjectPlayStr']])
Z([3,'game-project-txt'])
Z([a,[[7],[3,'gameProjectPlayStr']]])
Z([[7],[3,'normalTagsStr']])
Z([3,'game-project-txt mt2'])
Z([a,[[7],[3,'normalTagsStr']]])
Z([3,'goToshop'])
Z([3,'game-venue-address mt2'])
Z([3,'location-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1644993242401-position3x.png'])
Z([3,'game-shop-name'])
Z([a,[[2,'?:'],[[6],[[7],[3,'performance']],[3,'cityName']],[[2,'+'],[[6],[[7],[3,'performance']],[3,'cityName']],[1,' ']],[1,'']],[[2,'||'],[[2,'&&'],[[7],[3,'performance']],[[6],[[7],[3,'performance']],[3,'shopName']]],[1,'']]])
Z([3,'right-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1645433210025-arrow-right.png'])
Z([[6],[[7],[3,'performance']],[3,'billBoardVO']])
Z([3,'gotoTop'])
Z([a,[3,'detail-top-tag-wrap '],[[2,'?:'],[[7],[3,'isGameProject']],[1,'mt'],[1,'']]])
Z([[6],[[6],[[7],[3,'performance']],[3,'billBoardVO']],[3,'billBoardAttrType']])
Z([[6],[[6],[[7],[3,'performance']],[3,'billBoardVO']],[3,'billBoardCategoryId']])
Z([3,'detail-top-tag'])
Z([3,'top-tag'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1658374475297-topTagIcon%403x.png'])
Z([3,'detail-top-line'])
Z([3,'top-name'])
Z([a,[[6],[[6],[[7],[3,'performance']],[3,'billBoardVO']],[3,'billBoardTitle']]])
Z([3,'top-arrow'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1654622784886-top_arrow_icon.png'])
Z([[2,'!'],[[7],[3,'isGameProject']]])
Z([3,'show-price'])
Z([[2,'!'],[[6],[[7],[3,'performance']],[3,'priceRangeType']]])
Z([a,[[6],[[6],[[7],[3,'performance']],[3,'priceList']],[1,0]]])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'performance']],[3,'priceList']]]],[[2,'>='],[[6],[[6],[[7],[3,'performance']],[3,'priceList']],[3,'length']],[1,2]]])
Z([3,'show-price-line'])
Z([3,'-'])
Z([a,[[6],[[6],[[7],[3,'performance']],[3,'priceList']],[1,1]]])
Z([3,'show-price-yuan'])
Z([3,'元'])
Z([[2,'==='],[[6],[[7],[3,'performance']],[3,'priceRangeType']],[1,1]])
Z(z[55])
Z([3,'价格待定'])
Z([[6],[[7],[3,'performance']],[3,'seatUrl']])
Z([3,'onTapPhoto'])
Z([3,'content'])
Z([3,'count'])
Z([3,'座位图'])
Z([3,'more-arrow'])
Z([3,'https://s0.pipi.cn/wxapp/images/arrow-right.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_28=true;
var x=['./pages/show/detail/components/header-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_28_1()
var bI2=_n('view')
_rz(z,bI2,'class',0,e,s,gg)
var xK2=_n('view')
_rz(z,xK2,'class',1,e,s,gg)
var oL2=_n('view')
_rz(z,oL2,'class',2,e,s,gg)
var hO2=_n('view')
_rz(z,hO2,'class',3,e,s,gg)
var oP2=_v()
_(hO2,oP2)
if(_oz(z,4,e,s,gg)){oP2.wxVkey=1
var aT2=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(oP2,aT2)
}
var cQ2=_v()
_(hO2,cQ2)
if(_oz(z,7,e,s,gg)){cQ2.wxVkey=1
var tU2=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
_(cQ2,tU2)
}
var oR2=_v()
_(hO2,oR2)
if(_oz(z,10,e,s,gg)){oR2.wxVkey=1
var eV2=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(oR2,eV2)
}
var lS2=_v()
_(hO2,lS2)
if(_oz(z,13,e,s,gg)){lS2.wxVkey=1
var bW2=_mz(z,'image',['class',14,'mode',1,'src',2],[],e,s,gg)
_(lS2,bW2)
}
var oX2=_oz(z,17,e,s,gg)
_(hO2,oX2)
oP2.wxXCkey=1
cQ2.wxXCkey=1
oR2.wxXCkey=1
lS2.wxXCkey=1
_(oL2,hO2)
var fM2=_v()
_(oL2,fM2)
if(_oz(z,18,e,s,gg)){fM2.wxVkey=1
var xY2=_n('view')
_rz(z,xY2,'class',19,e,s,gg)
var oZ2=_v()
_(xY2,oZ2)
if(_oz(z,20,e,s,gg)){oZ2.wxVkey=1
var c22=_n('view')
_rz(z,c22,'class',21,e,s,gg)
var h32=_oz(z,22,e,s,gg)
_(c22,h32)
_(oZ2,c22)
}
var f12=_v()
_(xY2,f12)
if(_oz(z,23,e,s,gg)){f12.wxVkey=1
var o42=_n('view')
_rz(z,o42,'class',24,e,s,gg)
var c52=_oz(z,25,e,s,gg)
_(o42,c52)
_(f12,o42)
}
var o62=_mz(z,'view',['bindtap',26,'class',1],[],e,s,gg)
var l72=_mz(z,'image',['class',28,'src',1],[],e,s,gg)
_(o62,l72)
var a82=_n('view')
_rz(z,a82,'class',30,e,s,gg)
var t92=_oz(z,31,e,s,gg)
_(a82,t92)
_(o62,a82)
var e02=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(o62,e02)
_(xY2,o62)
oZ2.wxXCkey=1
f12.wxXCkey=1
_(fM2,xY2)
}
var cN2=_v()
_(oL2,cN2)
if(_oz(z,34,e,s,gg)){cN2.wxVkey=1
var bA3=_mz(z,'view',['bindtap',35,'class',1,'data-attrtype',2,'data-categoryid',3],[],e,s,gg)
var oB3=_n('view')
_rz(z,oB3,'class',39,e,s,gg)
var xC3=_mz(z,'image',['class',40,'src',1],[],e,s,gg)
_(oB3,xC3)
var oD3=_n('text')
_rz(z,oD3,'class',42,e,s,gg)
_(oB3,oD3)
var fE3=_n('text')
_rz(z,fE3,'class',43,e,s,gg)
var cF3=_oz(z,44,e,s,gg)
_(fE3,cF3)
_(oB3,fE3)
var hG3=_mz(z,'image',['class',45,'src',1],[],e,s,gg)
_(oB3,hG3)
_(bA3,oB3)
_(cN2,bA3)
}
fM2.wxXCkey=1
cN2.wxXCkey=1
_(xK2,oL2)
_(bI2,xK2)
var oH3=_n('slot')
_(bI2,oH3)
var oJ2=_v()
_(bI2,oJ2)
if(_oz(z,47,e,s,gg)){oJ2.wxVkey=1
var cI3=_n('view')
_rz(z,cI3,'class',48,e,s,gg)
var oJ3=_v()
_(cI3,oJ3)
if(_oz(z,49,e,s,gg)){oJ3.wxVkey=1
var aL3=_n('text')
var eN3=_n('text')
var bO3=_oz(z,50,e,s,gg)
_(eN3,bO3)
_(aL3,eN3)
var tM3=_v()
_(aL3,tM3)
if(_oz(z,51,e,s,gg)){tM3.wxVkey=1
var oP3=_n('text')
var xQ3=_n('text')
_rz(z,xQ3,'class',52,e,s,gg)
var oR3=_oz(z,53,e,s,gg)
_(xQ3,oR3)
_(oP3,xQ3)
var fS3=_n('text')
var cT3=_oz(z,54,e,s,gg)
_(fS3,cT3)
_(oP3,fS3)
_(tM3,oP3)
}
var hU3=_n('text')
_rz(z,hU3,'class',55,e,s,gg)
var oV3=_oz(z,56,e,s,gg)
_(hU3,oV3)
_(aL3,hU3)
tM3.wxXCkey=1
_(oJ3,aL3)
}
else if(_oz(z,57,e,s,gg)){oJ3.wxVkey=2
var cW3=_n('text')
_rz(z,cW3,'class',58,e,s,gg)
var oX3=_oz(z,59,e,s,gg)
_(cW3,oX3)
_(oJ3,cW3)
}
var lK3=_v()
_(cI3,lK3)
if(_oz(z,60,e,s,gg)){lK3.wxVkey=1
var lY3=_mz(z,'view',['catchtap',61,'class',1],[],e,s,gg)
var aZ3=_n('text')
_rz(z,aZ3,'class',63,e,s,gg)
var t13=_oz(z,64,e,s,gg)
_(aZ3,t13)
_(lY3,aZ3)
var e23=_mz(z,'image',['class',65,'src',1],[],e,s,gg)
_(lY3,e23)
_(lK3,lY3)
}
oJ3.wxXCkey=1
lK3.wxXCkey=1
_(oJ2,cI3)
}
oJ2.wxXCkey=1
_(r,bI2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/header-info/index.wxml'] = [$gwx16_XC_28, './pages/show/detail/components/header-info/index.wxml'];else __wxAppCode__['pages/show/detail/components/header-info/index.wxml'] = $gwx16_XC_28( './pages/show/detail/components/header-info/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/header-info/index.wxss'] = setCssToHead([".",[1],"show-info{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-weight:400;-webkit-justify-content:space-between;justify-content:space-between;margin-left:",[0,228],";min-height:",[0,276],";position:relative}\n.",[1],"show-info .",[1],"show-name{box-sizing:border-box;font-size:",[0,34],";font-weight:500;line-height:",[0,48],"}\n.",[1],"show-info .",[1],"show-name,.",[1],"show-info .",[1],"show-name\x3ewx-span{-webkit-box-orient:vertical;-webkit-line-clamp:3;-webkit-align-items:center;align-items:center;display:-webkit-box;overflow:hidden;text-overflow:ellipsis}\n.",[1],"show-info .",[1],"tap{background-size:100% 100%;box-sizing:border-box;display:inline-block;height:",[0,40],";margin-bottom:",[0,10],";vertical-align:middle}\n.",[1],"show-info .",[1],"tap.",[1],"agent{padding-right:",[0,10],";width:",[0,120],"}\n.",[1],"show-info .",[1],"tap.",[1],"exclusive{padding-right:",[0,10],";width:",[0,96],"}\n.",[1],"show-info .",[1],"tap.",[1],"exclusive-agent{padding-right:",[0,10],";width:",[0,180],"}\n.",[1],"show-info .",[1],"show-date{color:#fff;font-family:SanFranciscoText-Light;font-size:",[0,26],";letter-spacing:0;opacity:.65}\n.",[1],"show-info .",[1],"show-price{-webkit-align-items:flex-end;align-items:flex-end;color:#fff;display:-webkit-flex;display:flex;font-family:DIN-Regular,DINAlternate-Bold;font-size:",[0,28],";height:",[0,28],";-webkit-justify-content:space-between;justify-content:space-between;letter-spacing:0;line-height:",[0,28],";padding-top:",[0,14],";width:100%}\n.",[1],"show-info .",[1],"show-price .",[1],"show-price-yuan{font-size:",[0,24],";padding-left:",[0,4],";position:relative}\n.",[1],"show-info .",[1],"show-price .",[1],"show-price-line{bottom:",[0,2],";position:relative}\n.",[1],"show-info .",[1],"show-price .",[1],"content{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-right:",[0,16],"}\n.",[1],"show-info .",[1],"show-price .",[1],"content .",[1],"count{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,20],";opacity:.5}\n.",[1],"show-info .",[1],"show-price .",[1],"content .",[1],"more-arrow{height:",[0,16],";margin-left:",[0,8],";opacity:.6;width:",[0,10],"}\n.",[1],"show-info .",[1],"tag-fans{height:",[0,40],";width:",[0,140],"}\n.",[1],"game-project-txt{text-align:left}\n.",[1],"mt2{margin-top:",[0,4],"}\n.",[1],"game-project-txt-wrapper{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,24],";line-height:",[0,34],";margin-top:",[0,26],";opacity:.6}\n.",[1],"game-venue-address{-webkit-align-items:center;align-items:center;-webkit-justify-content:space-between;justify-content:space-between;text-align:left}\n.",[1],"game-venue-address .",[1],"game-shop-name{-webkit-box-orient:vertical;-webkit-line-clamp:1;display:-webkit-box!important;-webkit-flex:1;flex:1;overflow:hidden;padding:0 ",[0,10],";text-overflow:ellipsis}\n.",[1],"game-venue-address .",[1],"location-icon{height:",[0,24],";width:",[0,20],"}\n.",[1],"game-venue-address .",[1],"right-icon{height:",[0,24],";width:",[0,24],"}\n.",[1],"game-venue-address{display:-webkit-flex;display:flex}\n.",[1],"infoFlex,.",[1],"show-info-top{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"infoFlex{height:",[0,232],";-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"detail-top-tag-wrap{height:",[0,38],"}\n.",[1],"detail-top-tag-wrap.",[1],"mt{margin-top:20px}\n.",[1],"detail-top-tag{-webkit-align-items:center;align-items:center;background:rgba(192,174,255,.17);border-radius:",[0,4],";box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-grow:0;flex-grow:0;-webkit-flex-shrink:0;flex-shrink:0;float:left;height:",[0,38],";line-height:",[0,38],";padding:0 ",[0,10],";position:relative;white-space:nowrap}\n.",[1],"detail-top-tag::after{border:",[0,1]," solid rgba(217,217,255,.5);border-radius:",[0,4],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:left top;transform-origin:left top;width:200%}\n.",[1],"detail-top-tag .",[1],"top-tag{height:",[0,22],";width:",[0,70],"}\n.",[1],"detail-top-tag .",[1],"detail-top-line{background:rgba(217,217,255,.4);height:",[0,22],";margin:0 ",[0,10],";width:",[0,1],"}\n.",[1],"detail-top-tag .",[1],"top-name{color:#e3d9ff;font-family:PingFangSC-Regular;font-size:",[0,22],"}\n.",[1],"detail-top-tag .",[1],"top-arrow{height:",[0,14],";margin-left:",[0,8],";width:",[0,8],"}\n.",[1],"heightNormal{display:-webkit-flex;display:flex;height:",[0,276],";-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"heightNormal .",[1],"show-price{padding-top:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/header-info/index.wxss:1:375)",{path:"./pages/show/detail/components/header-info/index.wxss"});
}$gwx16_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_29 || [];
function gz$gwx16_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goHome'])
Z([3,'go-home'])
Z([3,'去首页'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_29=true;
var x=['./pages/show/detail/components/home/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_29_1()
var o43=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var x53=_oz(z,2,e,s,gg)
_(o43,x53)
_(r,o43)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/home/index.wxml'] = [$gwx16_XC_29, './pages/show/detail/components/home/index.wxml'];else __wxAppCode__['pages/show/detail/components/home/index.wxml'] = $gwx16_XC_29( './pages/show/detail/components/home/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/home/index.wxss'] = setCssToHead([".",[1],"go-home{background-color:#f03d37;border-radius:50%;bottom:",[0,200],";color:#fff;font-size:",[0,24],";font-weight:600;height:",[0,88],";line-height:",[0,88],";opacity:.9;position:fixed;right:",[0,30],";text-align:center;width:",[0,88],";z-index:1}\n",],undefined,{path:"./pages/show/detail/components/home/index.wxss"});
}$gwx16_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_30 || [];
function gz$gwx16_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'tabList']],[[6],[[7],[3,'tabList']],[3,'length']]])
Z([3,'index-tab-wrapper'])
Z([[2,'!'],[[7],[3,'hideHeader']]])
Z([a,[3,'index-tab-header '],[[2,'?:'],[[7],[3,'isNewDetail']],[1,''],[1,'hasBorderRadius']]])
Z([a,[3,'top: '],[[7],[3,'fixedTop']],[3,'px']])
Z([[7],[3,'tabList']])
Z([3,'id'])
Z([3,'handleTabClick'])
Z([a,[3,'tab-header-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'activeId']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'indicator-line'])
Z([3,'index-tab-content'])
Z(z[5])
Z(z[6])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_30=true;
var x=['./pages/show/detail/components/index-tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_30_1()
var f73=_v()
_(r,f73)
if(_oz(z,0,e,s,gg)){f73.wxVkey=1
var c83=_n('view')
_rz(z,c83,'class',1,e,s,gg)
var h93=_v()
_(c83,h93)
if(_oz(z,2,e,s,gg)){h93.wxVkey=1
var o03=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var cA4=_v()
_(o03,cA4)
var oB4=function(aD4,lC4,tE4,gg){
var bG4=_mz(z,'view',['bind:tap',7,'class',1,'data-id',2],[],aD4,lC4,gg)
var oH4=_n('view')
var xI4=_oz(z,10,aD4,lC4,gg)
_(oH4,xI4)
_(bG4,oH4)
var oJ4=_n('view')
_rz(z,oJ4,'class',11,aD4,lC4,gg)
_(bG4,oJ4)
_(tE4,bG4)
return tE4
}
cA4.wxXCkey=2
_2z(z,5,oB4,e,s,gg,cA4,'item','index','id')
_(h93,o03)
}
var fK4=_n('view')
_rz(z,fK4,'class',12,e,s,gg)
var cL4=_v()
_(fK4,cL4)
var hM4=function(cO4,oN4,oP4,gg){
var aR4=_n('slot')
_rz(z,aR4,'name',15,cO4,oN4,gg)
_(oP4,aR4)
return oP4
}
cL4.wxXCkey=2
_2z(z,13,hM4,e,s,gg,cL4,'item','index','id')
var tS4=_n('slot')
_(fK4,tS4)
_(c83,fK4)
h93.wxXCkey=1
_(f73,c83)
}
f73.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/index-tab/index.wxml'] = [$gwx16_XC_30, './pages/show/detail/components/index-tab/index.wxml'];else __wxAppCode__['pages/show/detail/components/index-tab/index.wxml'] = $gwx16_XC_30( './pages/show/detail/components/index-tab/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/index-tab/index.wxss'] = setCssToHead([".",[1],"index-tab-header{-webkit-align-items:flex-start;align-items:flex-start;background:#fff;border-bottom:",[0,2]," solid #f5f5f5;box-sizing:border-box;color:#666;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,30],";height:",[0,102],";-webkit-justify-content:space-around;justify-content:space-around;padding-top:",[0,26],";position:-webkit-sticky;position:sticky;top:0;z-index:1}\n.",[1],"index-tab-header.",[1],"hasBorderRadius{border-radius:",[0,24]," ",[0,24]," 0 0;margin-bottom:",[0,-20],";margin-top:",[0,-24],"}\n.",[1],"index-tab-header .",[1],"tab-header-item.",[1],"active{color:#333;font-family:PingFangSC-Semibold;font-size:",[0,30],";font-weight:700}\n.",[1],"index-tab-header .",[1],"tab-header-item.",[1],"active .",[1],"indicator-line{display:block}\n.",[1],"index-tab-header .",[1],"tab-header-item .",[1],"indicator-line{background:#f03d37;border-radius:",[0,2],";display:none;height:",[0,4],";margin:",[0,20]," ",[0,16]," 0}\n",],undefined,{path:"./pages/show/detail/components/index-tab/index.wxss"});
}$gwx16_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_31 || [];
function gz$gwx16_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'music'])
Z([3,'avatar-container'])
Z([3,'content-wrapper'])
Z([3,'img-wrap'])
Z([[7],[3,'artistAvatar']])
Z([3,'icon-text'])
Z([a,[[7],[3,'artistName']]])
Z([3,'music-list-container'])
Z([[7],[3,'musicList']])
Z([3,'index'])
Z([3,'goToMusic'])
Z([3,'music-list-item'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([3,'index-img'])
Z([[2,'+'],[[2,'+'],[1,'https://s0.pipi.cn/wxapp/images/show/kugouMusic/'],[[2,'+'],[[7],[3,'index']],[1,1]]],[1,'@3x.png']])
Z([3,'music-content-list-item'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'item']],[3,'audioName']]])
Z([3,'play-icon-img'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/kugouMusic/play-icon@3x.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_31=true;
var x=['./pages/show/detail/components/kugou-music/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_31_1()
var bU4=_n('view')
_rz(z,bU4,'class',0,e,s,gg)
var oV4=_n('view')
_rz(z,oV4,'class',1,e,s,gg)
var xW4=_n('view')
_rz(z,xW4,'class',2,e,s,gg)
var oX4=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(xW4,oX4)
_(oV4,xW4)
var fY4=_n('view')
_rz(z,fY4,'class',5,e,s,gg)
var cZ4=_oz(z,6,e,s,gg)
_(fY4,cZ4)
_(oV4,fY4)
_(bU4,oV4)
var h14=_n('view')
_rz(z,h14,'class',7,e,s,gg)
var o24=_v()
_(h14,o24)
var c34=function(l54,o44,a64,gg){
var e84=_mz(z,'view',['bindtap',10,'class',1,'data-url',2],[],l54,o44,gg)
var b94=_mz(z,'image',['class',13,'src',1],[],l54,o44,gg)
_(e84,b94)
var o04=_n('view')
_rz(z,o04,'class',15,l54,o44,gg)
var xA5=_n('view')
_rz(z,xA5,'class',16,l54,o44,gg)
var oB5=_oz(z,17,l54,o44,gg)
_(xA5,oB5)
_(o04,xA5)
var fC5=_mz(z,'image',['class',18,'src',1],[],l54,o44,gg)
_(o04,fC5)
_(e84,o04)
_(a64,e84)
return a64
}
o24.wxXCkey=2
_2z(z,8,c34,e,s,gg,o24,'item','index','index')
_(bU4,h14)
_(r,bU4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/kugou-music/index.wxml'] = [$gwx16_XC_31, './pages/show/detail/components/kugou-music/index.wxml'];else __wxAppCode__['pages/show/detail/components/kugou-music/index.wxml'] = $gwx16_XC_31( './pages/show/detail/components/kugou-music/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/kugou-music/index.wxss'] = setCssToHead([".",[1],"music{display:-webkit-flex;display:flex;text-align:center}\n.",[1],"music .",[1],"avatar-container .",[1],"content-wrapper{height:",[0,150],";position:relative}\n.",[1],"music .",[1],"avatar-container .",[1],"content-wrapper .",[1],"img-wrap{border-radius:100%;display:inline-block;height:",[0,150],";width:",[0,150],"}\n.",[1],"music .",[1],"avatar-container .",[1],"icon-text{word-wrap:break-word;color:#535353;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:1000;line-height:",[0,28],";margin-top:",[0,8],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,150],"}\n.",[1],"music .",[1],"music-list-container{margin-left:",[0,30],"}\n.",[1],"music .",[1],"music-list-container .",[1],"music-list-item{-webkit-align-items:center;align-items:center;background:#f9f9f9;border-radius:",[0,12],";display:-webkit-flex;display:flex;height:",[0,56],";margin-bottom:",[0,12],";text-align:center;width:",[0,490],"}\n.",[1],"music .",[1],"music-list-container .",[1],"music-list-item:last-child{margin-bottom:0}\n.",[1],"music .",[1],"music-list-container .",[1],"music-list-item .",[1],"index-img{height:",[0,40],";margin:0 ",[0,10],";width:",[0,40],"}\n.",[1],"music .",[1],"music-list-container .",[1],"music-list-item .",[1],"music-content-list-item{-webkit-align-items:center;align-items:center;border-left:",[0,2]," solid rgba(0,0,0,.1);display:-webkit-flex;display:flex;height:",[0,32],";text-align:center}\n.",[1],"music .",[1],"music-list-container .",[1],"music-list-item .",[1],"music-content-list-item .",[1],"title{word-wrap:break-word;color:#333;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:800;letter-spacing:0;line-height:",[0,28],";margin-left:",[0,20],";overflow:hidden;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:",[0,360],"}\n.",[1],"music .",[1],"music-list-container .",[1],"music-list-item .",[1],"music-content-list-item .",[1],"play-icon-img{height:",[0,38],";width:",[0,38],"}\n",],undefined,{path:"./pages/show/detail/components/kugou-music/index.wxss"});
}$gwx16_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_32 || [];
function gz$gwx16_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'lightList']],[3,'length']],[1,0]])
Z([3,'light'])
Z([a,[3,'light-title '],[[2,'?:'],[[7],[3,'isCategory']],[1,'category'],[1,'']]])
Z([3,'light-title-text'])
Z([a,[[2,'||'],[[7],[3,'brightName']],[1,'演唱会亮点']]])
Z([3,'light-content'])
Z([3,'item'])
Z([[7],[3,'lightList']])
Z([[7],[3,'index']])
Z([3,'light-content-list'])
Z([[2,'+'],[[2,'+'],[1,'https://s0.pipi.cn/wxapp/images/show/newDetail/'],[[2,'+'],[[7],[3,'index']],[1,1]]],[1,'@3x.png']])
Z([3,'light-content-list-item'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'subtitle'])
Z([a,[[6],[[7],[3,'item']],[3,'content']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_32=true;
var x=['./pages/show/detail/components/light/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_32_1()
var hE5=_v()
_(r,hE5)
if(_oz(z,0,e,s,gg)){hE5.wxVkey=1
var oF5=_n('view')
_rz(z,oF5,'class',1,e,s,gg)
var cG5=_n('view')
_rz(z,cG5,'class',2,e,s,gg)
var oH5=_n('text')
_rz(z,oH5,'class',3,e,s,gg)
var lI5=_oz(z,4,e,s,gg)
_(oH5,lI5)
_(cG5,oH5)
_(oF5,cG5)
var aJ5=_n('view')
_rz(z,aJ5,'class',5,e,s,gg)
var tK5=_v()
_(aJ5,tK5)
var eL5=function(oN5,bM5,xO5,gg){
var fQ5=_n('view')
_rz(z,fQ5,'class',9,oN5,bM5,gg)
var cR5=_n('image')
_rz(z,cR5,'src',10,oN5,bM5,gg)
_(fQ5,cR5)
var hS5=_n('view')
_rz(z,hS5,'class',11,oN5,bM5,gg)
var oT5=_n('view')
_rz(z,oT5,'class',12,oN5,bM5,gg)
var cU5=_oz(z,13,oN5,bM5,gg)
_(oT5,cU5)
_(hS5,oT5)
var oV5=_n('view')
_rz(z,oV5,'class',14,oN5,bM5,gg)
var lW5=_oz(z,15,oN5,bM5,gg)
_(oV5,lW5)
_(hS5,oV5)
_(fQ5,hS5)
_(xO5,fQ5)
return xO5
}
tK5.wxXCkey=2
_2z(z,7,eL5,e,s,gg,tK5,'item','index','{{index}}')
_(oF5,aJ5)
_(hE5,oF5)
}
hE5.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/light/index.wxml'] = [$gwx16_XC_32, './pages/show/detail/components/light/index.wxml'];else __wxAppCode__['pages/show/detail/components/light/index.wxml'] = $gwx16_XC_32( './pages/show/detail/components/light/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/light/index.wxss'] = setCssToHead([".",[1],"light{background:#fff;border-bottom:none;border-top:none;padding-bottom:",[0,20],"}\n.",[1],"light,.",[1],"light-title{box-sizing:border-box;color:#333}\n.",[1],"light-title{-webkit-align-items:center;align-items:center;border:0;clear:both;display:-webkit-flex;display:flex;font-size:",[0,30],";font-weight:700;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,26]," ",[0,30]," 0}\n.",[1],"light-title.",[1],"category{padding-top:",[0,20],"}\n.",[1],"light-title.",[1],"category .",[1],"light-title-text{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:600}\n.",[1],"light-title-text{color:#333;font-size:",[0,34],";font-weight:700}\n.",[1],"light-content{background:#fcf4ec url(https://s0.pipi.cn/wxapp/images/show/newDetail/line@2x.png)no-repeat 100% 0;background-size:",[0,220]," ",[0,180],";border-radius:",[0,12],";color:#666;display:block;font-size:",[0,28],";margin:",[0,20]," ",[0,30],";padding:",[0,50]," ",[0,60],"}\n.",[1],"light-content-list{margin-top:",[0,40],";position:relative}\n.",[1],"light-content-list:first-child{margin-top:0}\n.",[1],"light-content-list wx-image{float:left;height:",[0,80],";width:",[0,60],"}\n.",[1],"light-content-list-item{margin-left:",[0,80],"}\n.",[1],"light-content-list-item .",[1],"title{color:#111;font-size:",[0,30],";font-weight:500}\n.",[1],"light-content-list-item .",[1],"subtitle{color:#666;font-size:",[0,26],";font-weight:400;line-height:",[0,38],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/light/index.wxss:1:948)",{path:"./pages/show/detail/components/light/index.wxss"});
}$gwx16_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_33 || [];
function gz$gwx16_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'lx-load-mark'])
Z([3,'lx-load-box lx-load-box-nocontent'])
Z([a,[3,'margin-top: '],[[7],[3,'marginTop']],[3,'px']])
Z([3,'lx-loading-nocontent'])
Z([3,'loading_leaf loading_leaf_0'])
Z([3,'loading_leaf loading_leaf_1'])
Z([3,'loading_leaf loading_leaf_2'])
Z([3,'loading_leaf loading_leaf_3'])
Z([3,'loading_leaf loading_leaf_4'])
Z([3,'loading_leaf loading_leaf_5'])
Z([3,'loading_leaf loading_leaf_6'])
Z([3,'loading_leaf loading_leaf_7'])
Z([3,'loading_leaf loading_leaf_8'])
Z([3,'loading_leaf loading_leaf_9'])
Z([3,'loading_leaf loading_leaf_10'])
Z([3,'loading_leaf loading_leaf_11'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_33=true;
var x=['./pages/show/detail/components/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_33_1()
var tY5=_v()
_(r,tY5)
if(_oz(z,0,e,s,gg)){tY5.wxVkey=1
var eZ5=_n('view')
_rz(z,eZ5,'class',1,e,s,gg)
var b15=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var o25=_n('view')
_rz(z,o25,'class',4,e,s,gg)
var x35=_n('view')
_rz(z,x35,'class',5,e,s,gg)
_(o25,x35)
var o45=_n('view')
_rz(z,o45,'class',6,e,s,gg)
_(o25,o45)
var f55=_n('view')
_rz(z,f55,'class',7,e,s,gg)
_(o25,f55)
var c65=_n('view')
_rz(z,c65,'class',8,e,s,gg)
_(o25,c65)
var h75=_n('view')
_rz(z,h75,'class',9,e,s,gg)
_(o25,h75)
var o85=_n('view')
_rz(z,o85,'class',10,e,s,gg)
_(o25,o85)
var c95=_n('view')
_rz(z,c95,'class',11,e,s,gg)
_(o25,c95)
var o05=_n('view')
_rz(z,o05,'class',12,e,s,gg)
_(o25,o05)
var lA6=_n('view')
_rz(z,lA6,'class',13,e,s,gg)
_(o25,lA6)
var aB6=_n('view')
_rz(z,aB6,'class',14,e,s,gg)
_(o25,aB6)
var tC6=_n('view')
_rz(z,tC6,'class',15,e,s,gg)
_(o25,tC6)
var eD6=_n('view')
_rz(z,eD6,'class',16,e,s,gg)
_(o25,eD6)
_(b15,o25)
_(eZ5,b15)
_(tY5,eZ5)
}
tY5.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/loading/index.wxml'] = [$gwx16_XC_33, './pages/show/detail/components/loading/index.wxml'];else __wxAppCode__['pages/show/detail/components/loading/index.wxml'] = $gwx16_XC_33( './pages/show/detail/components/loading/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/loading/index.wxss'] = setCssToHead([".",[1],"lx-load-mark{height:100vh;left:0;position:fixed;top:0;width:100vh;z-index:9999}\n.",[1],"lx-load-box{background:rgba(0,0,0,.7);border-radius:5px;color:#fff;left:50%;margin-left:-3.8em;min-height:7.6em;position:fixed;text-align:center;top:180px;width:7.6em;z-index:3}\n.",[1],"lx-load-box.",[1],"lx-load-box-nocontent{background:0 0;left:50%;margin-left:0;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n.",[1],"lx-load-content{font-size:14px;margin-top:64%}\n.",[1],"lx-loading,.",[1],"lx-loading-nocontent{left:50%;position:absolute;top:38%;width:0}\n.",[1],"lx-loading-nocontent{top:50%}\n.",[1],"loading_leaf{opacity:.1;position:absolute;top:-1px}\n.",[1],"loading_leaf:before{background:#d1d1d5;border-radius:1px;-webkit-box-shadow:0 0 1px rgba(0,0,0,.098);box-shadow:0 0 1px rgba(0,0,0,.098);content:\x22 \x22;height:3.08px;position:absolute;-webkit-transform-origin:left 50% 0;transform-origin:left 50% 0;width:9.14px}\n.",[1],"loading_leaf_0{-webkit-animation:opacity-0 .8s linear infinite;animation:opacity-0 .8s linear infinite}\n.",[1],"loading_leaf_0:before{-webkit-transform:rotate(0) translate(7.92px,0);transform:rotate(0) translate(7.92px,0)}\n.",[1],"loading_leaf_1{-webkit-animation:opacity-1 .8s linear infinite;animation:opacity-1 .8s linear infinite}\n.",[1],"loading_leaf_1:before{-webkit-transform:rotate(30deg) translate(7.92px,0);transform:rotate(30deg) translate(7.92px,0)}\n.",[1],"loading_leaf_2{-webkit-animation:opacity-2 .8s linear infinite;animation:opacity-2 .8s linear infinite}\n.",[1],"loading_leaf_2:before{-webkit-transform:rotate(60deg) translate(7.92px,0);transform:rotate(60deg) translate(7.92px,0)}\n.",[1],"loading_leaf_3{-webkit-animation:opacity-3 .8s linear infinite;animation:opacity-3 .8s linear infinite}\n.",[1],"loading_leaf_3:before{-webkit-transform:rotate(90deg) translate(7.92px,0);transform:rotate(90deg) translate(7.92px,0)}\n.",[1],"loading_leaf_4{-webkit-animation:opacity-4 .8s linear infinite;animation:opacity-4 .8s linear infinite}\n.",[1],"loading_leaf_4:before{-webkit-transform:rotate(120deg) translate(7.92px,0);transform:rotate(120deg) translate(7.92px,0)}\n.",[1],"loading_leaf_5{-webkit-animation:opacity-5 .8s linear infinite;animation:opacity-5 .8s linear infinite}\n.",[1],"loading_leaf_5:before{-webkit-transform:rotate(150deg) translate(7.92px,0);transform:rotate(150deg) translate(7.92px,0)}\n.",[1],"loading_leaf_6{-webkit-animation:opacity-6 .8s linear infinite;animation:opacity-6 .8s linear infinite}\n.",[1],"loading_leaf_6:before{-webkit-transform:rotate(180deg) translate(7.92px,0);transform:rotate(180deg) translate(7.92px,0)}\n.",[1],"loading_leaf_7{-webkit-animation:opacity-7 .8s linear infinite;animation:opacity-7 .8s linear infinite}\n.",[1],"loading_leaf_7:before{-webkit-transform:rotate(210deg) translate(7.92px,0);transform:rotate(210deg) translate(7.92px,0)}\n.",[1],"loading_leaf_8{-webkit-animation:opacity-8 .8s linear infinite;animation:opacity-8 .8s linear infinite}\n.",[1],"loading_leaf_8:before{-webkit-transform:rotate(240deg) translate(7.92px,0);transform:rotate(240deg) translate(7.92px,0)}\n.",[1],"loading_leaf_9{-webkit-animation:opacity-9 .8s linear infinite;animation:opacity-9 .8s linear infinite}\n.",[1],"loading_leaf_9:before{-webkit-transform:rotate(270deg) translate(7.92px,0);transform:rotate(270deg) translate(7.92px,0)}\n.",[1],"loading_leaf_10{-webkit-animation:opacity-10 .8s linear infinite;animation:opacity-10 .8s linear infinite}\n.",[1],"loading_leaf_10:before{-webkit-transform:rotate(300deg) translate(7.92px,0);transform:rotate(300deg) translate(7.92px,0)}\n.",[1],"loading_leaf_11{-webkit-animation:opacity-11 .8s linear infinite;animation:opacity-11 .8s linear infinite}\n.",[1],"loading_leaf_11:before{-webkit-transform:rotate(330deg) translate(7.92px,0);transform:rotate(330deg) translate(7.92px,0)}\n@-webkit-keyframes opacity-0{0%{opacity:.1}\n0.01%{opacity:.1}\n0.02%{opacity:1}\n60.01%{opacity:.1}\n100%{opacity:.1}\n}@keyframes opacity-0{0%{opacity:.1}\n0.01%{opacity:.1}\n0.02%{opacity:1}\n60.01%{opacity:.1}\n100%{opacity:.1}\n}@-webkit-keyframes opacity-1{0%{opacity:.1}\n8.34333%{opacity:.1}\n8.35333%{opacity:1}\n68.3433%{opacity:.1}\n100%{opacity:.1}\n}@keyframes opacity-1{0%{opacity:.1}\n8.34333%{opacity:.1}\n8.35333%{opacity:1}\n68.3433%{opacity:.1}\n100%{opacity:.1}\n}@-webkit-keyframes opacity-2{0%{opacity:.1}\n16.6767%{opacity:.1}\n16.6867%{opacity:1}\n76.6767%{opacity:.1}\n100%{opacity:.1}\n}@keyframes opacity-2{0%{opacity:.1}\n16.6767%{opacity:.1}\n16.6867%{opacity:1}\n76.6767%{opacity:.1}\n100%{opacity:.1}\n}@-webkit-keyframes opacity-3{0%{opacity:.1}\n25.01%{opacity:.1}\n25.02%{opacity:1}\n85.01%{opacity:.1}\n100%{opacity:.1}\n}@keyframes opacity-3{0%{opacity:.1}\n25.01%{opacity:.1}\n25.02%{opacity:1}\n85.01%{opacity:.1}\n100%{opacity:.1}\n}@-webkit-keyframes opacity-4{0%{opacity:.1}\n33.3433%{opacity:.1}\n33.3533%{opacity:1}\n93.3433%{opacity:.1}\n100%{opacity:.1}\n}@keyframes opacity-4{0%{opacity:.1}\n33.3433%{opacity:.1}\n33.3533%{opacity:1}\n93.3433%{opacity:.1}\n100%{opacity:.1}\n}@-webkit-keyframes opacity-5{0%{opacity:.270958333333333}\n41.6767%{opacity:.1}\n41.6867%{opacity:1}\n1.67667%{opacity:.1}\n100%{opacity:.270958333333333}\n}@keyframes opacity-5{0%{opacity:.270958333333333}\n41.6767%{opacity:.1}\n41.6867%{opacity:1}\n1.67667%{opacity:.1}\n100%{opacity:.270958333333333}\n}@-webkit-keyframes opacity-6{0%{opacity:.375125}\n50.01%{opacity:.1}\n50.02%{opacity:1}\n10.01%{opacity:.1}\n100%{opacity:.375125}\n}@keyframes opacity-6{0%{opacity:.375125}\n50.01%{opacity:.1}\n50.02%{opacity:1}\n10.01%{opacity:.1}\n100%{opacity:.375125}\n}@-webkit-keyframes opacity-7{0%{opacity:.479291666666667}\n58.3433%{opacity:.1}\n58.3533%{opacity:1}\n18.3433%{opacity:.1}\n100%{opacity:.479291666666667}\n}@keyframes opacity-7{0%{opacity:.479291666666667}\n58.3433%{opacity:.1}\n58.3533%{opacity:1}\n18.3433%{opacity:.1}\n100%{opacity:.479291666666667}\n}@-webkit-keyframes opacity-8{0%{opacity:.583458333333333}\n66.6767%{opacity:.1}\n66.6867%{opacity:1}\n26.6767%{opacity:.1}\n100%{opacity:.583458333333333}\n}@keyframes opacity-8{0%{opacity:.583458333333333}\n66.6767%{opacity:.1}\n66.6867%{opacity:1}\n26.6767%{opacity:.1}\n100%{opacity:.583458333333333}\n}@-webkit-keyframes opacity-9{0%{opacity:.687625}\n75.01%{opacity:.1}\n75.02%{opacity:1}\n35.01%{opacity:.1}\n100%{opacity:.687625}\n}@keyframes opacity-9{0%{opacity:.687625}\n75.01%{opacity:.1}\n75.02%{opacity:1}\n35.01%{opacity:.1}\n100%{opacity:.687625}\n}@-webkit-keyframes opacity-10{0%{opacity:.791791666666667}\n83.3433%{opacity:.1}\n83.3533%{opacity:1}\n43.3433%{opacity:.1}\n100%{opacity:.791791666666667}\n}@keyframes opacity-10{0%{opacity:.791791666666667}\n83.3433%{opacity:.1}\n83.3533%{opacity:1}\n43.3433%{opacity:.1}\n100%{opacity:.791791666666667}\n}@-webkit-keyframes opacity-11{0%{opacity:.895958333333333}\n91.6767%{opacity:.1}\n91.6867%{opacity:1}\n51.6767%{opacity:.1}\n100%{opacity:.895958333333333}\n}@keyframes opacity-11{0%{opacity:.895958333333333}\n91.6767%{opacity:.1}\n91.6867%{opacity:1}\n51.6767%{opacity:.1}\n100%{opacity:.895958333333333}\n}",],undefined,{path:"./pages/show/detail/components/loading/index.wxss"});
}$gwx16_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_34 || [];
function gz$gwx16_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'performanceInfo']])
Z([3,'basic-info-wrap'])
Z([3,'show-name-canvas'])
Z(z[2])
Z([3,'position: absolute;top: -2000px;width: 200px;height: 200px'])
Z([3,'left'])
Z([3,'posterPreview'])
Z([3,'detail-poster'])
Z([[6],[[7],[3,'performanceInfo']],[3,'formatPosterUrl']])
Z([3,'right'])
Z([a,[3,'rTop '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'publicityStatus']],[1,1]],[1,'has-icon'],[1,'']]])
Z([3,'name-con'])
Z([3,'show-name-con'])
Z([3,'openAllName'])
Z([a,[3,'name '],[[7],[3,'nameClass']]])
Z([3,'nameConEL'])
Z([[7],[3,'showExclusiveAgentIcon']])
Z([3,'tag exclusive-agent-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/image/352f7ebc4091317b1b2c5f22a5282b7c.png'])
Z([[7],[3,'showGeneralAgentIcon']])
Z([3,'tag general-agent-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/image/0f7fe476ac998056cd8f487bd209b8c6.png'])
Z([a,[[6],[[7],[3,'performanceInfo']],[3,'name']]])
Z([[7],[3,'nameMore']])
Z([3,'nameMore'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1662446731485-title_more.png'])
Z([[2,'&&'],[[7],[3,'nameMore']],[[7],[3,'openName']]])
Z([3,'nameAll'])
Z([a,z[22][1]])
Z([3,'css-arrow'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'publicityStatus']],[1,1]])
Z([[6],[[7],[3,'performanceInfo']],[3,'performanceId']])
Z([[6],[[7],[3,'performanceInfo']],[3,'billBoardVO']])
Z([3,'gotoTop'])
Z([3,'detail-top-wrap'])
Z([[6],[[6],[[7],[3,'performanceInfo']],[3,'billBoardVO']],[3,'billBoardAttrType']])
Z([[6],[[6],[[7],[3,'performanceInfo']],[3,'billBoardVO']],[3,'billBoardCategoryId']])
Z([3,'detail-top-tag'])
Z([3,'top-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1661153764784-headTopIcon.png'])
Z([3,'top-name'])
Z([a,[[6],[[6],[[7],[3,'performanceInfo']],[3,'billBoardVO']],[3,'billBoardTitle']]])
Z([3,'top-arrow'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1661153794614-headTopArrow.png'])
Z([[7],[3,'detailActivityTagUrl']])
Z([3,'rBottom'])
Z([3,'discountInfo'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'priceRangeType']],[1,1]])
Z([3,'priceInfo'])
Z([3,'价格待定'])
Z([[2,'!'],[[6],[[7],[3,'performanceInfo']],[3,'priceRangeType']]])
Z(z[48])
Z([a,[3,'num '],[[2,'?:'],[[7],[3,'smallTag']],[1,'small_num'],[1,'']]])
Z([a,[[6],[[6],[[7],[3,'performanceInfo']],[3,'sellPriceList']],[1,0]]])
Z([[2,'>='],[[6],[[6],[[7],[3,'performanceInfo']],[3,'sellPriceList']],[3,'length']],[1,2]])
Z([a,[3,'-'],[[6],[[6],[[7],[3,'performanceInfo']],[3,'sellPriceList']],[1,1]]])
Z([a,[3,'unit '],[[2,'?:'],[[7],[3,'smallTag']],[1,'small_unit'],[1,'']]])
Z([3,'元'])
Z([3,'couponImg'])
Z(z[44])
Z([[6],[[7],[3,'performanceInfo']],[3,'seatUrl']])
Z([3,'seatPreview'])
Z([3,'seatMap'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1661153893815-seatMapIcon.png'])
Z([3,'票区图'])
Z(z[45])
Z([a,[3,'priceWarp '],[[2,'?:'],[[7],[3,'priceWarpFlex']],[1,'priceWarpFlex'],[1,'']]])
Z([a,[3,'price-con '],[[2,'?:'],[[6],[[7],[3,'performanceInfo']],[3,'priceRangeType']],[1,'pending'],[1,'']]])
Z(z[50])
Z([3,'priceNum'])
Z([3,'num'])
Z([a,z[53][1]])
Z([[2,'>='],[[6],[[6],[[7],[3,'performanceInfo']],[3,'sellPriceList']],[3,'length']],[1,2]])
Z([a,z[55][1],z[55][2]])
Z([3,'unit'])
Z(z[57])
Z(z[47])
Z(z[49])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'performanceInfo']],[[6],[[7],[3,'performanceInfo']],[3,'discountPriceStr']]],[[7],[3,'discountHtmlSnip']]])
Z([3,'openCouponModal'])
Z([3,'discountPrice'])
Z([[7],[3,'discountHtmlSnip']])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z(z[64])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_34=true;
var x=['./pages/show/detail/components/new/basic-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_34_1()
var oF6=_v()
_(r,oF6)
if(_oz(z,0,e,s,gg)){oF6.wxVkey=1
var xG6=_n('view')
_rz(z,xG6,'class',1,e,s,gg)
var oH6=_mz(z,'canvas',['canvasId',2,'id',1,'style',2],[],e,s,gg)
_(xG6,oH6)
var fI6=_n('view')
_rz(z,fI6,'class',5,e,s,gg)
var cJ6=_mz(z,'image',['bindtap',6,'class',1,'src',2],[],e,s,gg)
_(fI6,cJ6)
_(xG6,fI6)
var hK6=_n('view')
_rz(z,hK6,'class',9,e,s,gg)
var cM6=_n('view')
_rz(z,cM6,'class',10,e,s,gg)
var lO6=_mz(z,'view',['class',11,'id',1],[],e,s,gg)
var eR6=_mz(z,'view',['bindtap',13,'class',1,'id',2],[],e,s,gg)
var bS6=_v()
_(eR6,bS6)
if(_oz(z,16,e,s,gg)){bS6.wxVkey=1
var oV6=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(bS6,oV6)
}
var oT6=_v()
_(eR6,oT6)
if(_oz(z,19,e,s,gg)){oT6.wxVkey=1
var fW6=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(oT6,fW6)
}
var cX6=_oz(z,22,e,s,gg)
_(eR6,cX6)
var xU6=_v()
_(eR6,xU6)
if(_oz(z,23,e,s,gg)){xU6.wxVkey=1
var hY6=_mz(z,'image',['class',24,'src',1],[],e,s,gg)
_(xU6,hY6)
}
bS6.wxXCkey=1
oT6.wxXCkey=1
xU6.wxXCkey=1
_(lO6,eR6)
var aP6=_v()
_(lO6,aP6)
if(_oz(z,26,e,s,gg)){aP6.wxVkey=1
var oZ6=_n('view')
_rz(z,oZ6,'class',27,e,s,gg)
var c16=_oz(z,28,e,s,gg)
_(oZ6,c16)
var o26=_n('text')
_rz(z,o26,'class',29,e,s,gg)
_(oZ6,o26)
_(aP6,oZ6)
}
var tQ6=_v()
_(lO6,tQ6)
if(_oz(z,30,e,s,gg)){tQ6.wxVkey=1
var l36=_n('license-info-icon')
_rz(z,l36,'performanceId',31,e,s,gg)
_(tQ6,l36)
}
aP6.wxXCkey=1
tQ6.wxXCkey=1
tQ6.wxXCkey=3
_(cM6,lO6)
var oN6=_v()
_(cM6,oN6)
if(_oz(z,32,e,s,gg)){oN6.wxVkey=1
var a46=_mz(z,'view',['bindtap',33,'class',1,'data-attrtype',2,'data-categoryid',3],[],e,s,gg)
var t56=_n('view')
_rz(z,t56,'class',37,e,s,gg)
var e66=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
_(t56,e66)
var b76=_n('view')
_rz(z,b76,'class',40,e,s,gg)
var o86=_oz(z,41,e,s,gg)
_(b76,o86)
_(t56,b76)
var x96=_mz(z,'image',['class',42,'src',1],[],e,s,gg)
_(t56,x96)
_(a46,t56)
_(oN6,a46)
}
oN6.wxXCkey=1
_(hK6,cM6)
var oL6=_v()
_(hK6,oL6)
if(_oz(z,44,e,s,gg)){oL6.wxVkey=1
var o06=_n('view')
_rz(z,o06,'class',45,e,s,gg)
var cB7=_n('view')
_rz(z,cB7,'class',46,e,s,gg)
var hC7=_v()
_(cB7,hC7)
if(_oz(z,47,e,s,gg)){hC7.wxVkey=1
var cE7=_n('view')
_rz(z,cE7,'class',48,e,s,gg)
var oF7=_oz(z,49,e,s,gg)
_(cE7,oF7)
_(hC7,cE7)
}
var oD7=_v()
_(cB7,oD7)
if(_oz(z,50,e,s,gg)){oD7.wxVkey=1
var lG7=_n('view')
_rz(z,lG7,'class',51,e,s,gg)
var aH7=_n('view')
_rz(z,aH7,'class',52,e,s,gg)
var eJ7=_oz(z,53,e,s,gg)
_(aH7,eJ7)
var tI7=_v()
_(aH7,tI7)
if(_oz(z,54,e,s,gg)){tI7.wxVkey=1
var bK7=_oz(z,55,e,s,gg)
_(tI7,bK7)
}
tI7.wxXCkey=1
_(lG7,aH7)
var oL7=_n('view')
_rz(z,oL7,'class',56,e,s,gg)
var xM7=_oz(z,57,e,s,gg)
_(oL7,xM7)
_(lG7,oL7)
_(oD7,lG7)
}
var oN7=_mz(z,'image',['class',58,'src',1],[],e,s,gg)
_(cB7,oN7)
hC7.wxXCkey=1
oD7.wxXCkey=1
_(o06,cB7)
var fA7=_v()
_(o06,fA7)
if(_oz(z,60,e,s,gg)){fA7.wxVkey=1
var fO7=_mz(z,'view',['bindtap',61,'class',1],[],e,s,gg)
var cP7=_n('image')
_rz(z,cP7,'src',63,e,s,gg)
_(fO7,cP7)
var hQ7=_oz(z,64,e,s,gg)
_(fO7,hQ7)
_(fA7,fO7)
}
fA7.wxXCkey=1
_(oL6,o06)
}
else{oL6.wxVkey=2
var oR7=_n('view')
_rz(z,oR7,'class',65,e,s,gg)
var oT7=_n('view')
_rz(z,oT7,'class',66,e,s,gg)
var aV7=_n('view')
_rz(z,aV7,'class',67,e,s,gg)
var tW7=_v()
_(aV7,tW7)
if(_oz(z,68,e,s,gg)){tW7.wxVkey=1
var bY7=_n('view')
var oZ7=_n('view')
_rz(z,oZ7,'class',69,e,s,gg)
var x17=_n('view')
_rz(z,x17,'class',70,e,s,gg)
var f37=_oz(z,71,e,s,gg)
_(x17,f37)
var o27=_v()
_(x17,o27)
if(_oz(z,72,e,s,gg)){o27.wxVkey=1
var c47=_oz(z,73,e,s,gg)
_(o27,c47)
}
o27.wxXCkey=1
_(oZ7,x17)
var h57=_n('view')
_rz(z,h57,'class',74,e,s,gg)
var o67=_oz(z,75,e,s,gg)
_(h57,o67)
_(oZ7,h57)
_(bY7,oZ7)
_(tW7,bY7)
}
var eX7=_v()
_(aV7,eX7)
if(_oz(z,76,e,s,gg)){eX7.wxVkey=1
var c77=_oz(z,77,e,s,gg)
_(eX7,c77)
}
tW7.wxXCkey=1
eX7.wxXCkey=1
_(oT7,aV7)
var lU7=_v()
_(oT7,lU7)
if(_oz(z,78,e,s,gg)){lU7.wxVkey=1
var o87=_mz(z,'view',['bindtap',79,'class',1],[],e,s,gg)
var l97=_n('rich-text')
_rz(z,l97,'nodes',81,e,s,gg)
_(o87,l97)
_(lU7,o87)
}
lU7.wxXCkey=1
_(oR7,oT7)
var cS7=_v()
_(oR7,cS7)
if(_oz(z,82,e,s,gg)){cS7.wxVkey=1
var a07=_mz(z,'view',['bindtap',83,'class',1],[],e,s,gg)
var tA8=_n('image')
_rz(z,tA8,'src',85,e,s,gg)
_(a07,tA8)
var eB8=_oz(z,86,e,s,gg)
_(a07,eB8)
_(cS7,a07)
}
cS7.wxXCkey=1
_(oL6,oR7)
}
oL6.wxXCkey=1
_(xG6,hK6)
_(oF6,xG6)
}
oF6.wxXCkey=1
oF6.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/basic-info/index.wxml'] = [$gwx16_XC_34, './pages/show/detail/components/new/basic-info/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/basic-info/index.wxml'] = $gwx16_XC_34( './pages/show/detail/components/new/basic-info/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/new/basic-info/index.wxss'] = setCssToHead([".",[1],"basic-info-wrap{display:-webkit-flex;display:flex;margin-bottom:",[0,20],"}\n.",[1],"basic-info-wrap .",[1],"left{border-radius:",[0,16],";-webkit-flex-shrink:0;flex-shrink:0;height:",[0,264],";overflow:hidden;width:",[0,200],"}\n.",[1],"basic-info-wrap .",[1],"left .",[1],"detail-poster{height:100%;width:100%}\n.",[1],"basic-info-wrap .",[1],"right{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:space-between;justify-content:space-between;margin-left:",[0,24],";text-align:left}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"detail-top-wrap{border-radius:",[0,6],";height:",[0,38],";margin-top:",[0,12],";overflow:hidden}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"detail-top-tag{-webkit-align-items:center;align-items:center;background:#ffe7d0;border-radius:",[0,6],";display:-webkit-flex;display:flex;-webkit-flex-grow:0;flex-grow:0;-webkit-flex-shrink:0;flex-shrink:0;float:left;height:",[0,38],";line-height:",[0,38],";padding-right:",[0,8],";white-space:nowrap}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"detail-top-tag .",[1],"top-icon{height:",[0,38],";width:",[0,84],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"detail-top-tag .",[1],"top-name{color:#804328;font-family:PingFangSC-Regular;font-size:",[0,22],";margin-left:",[0,10],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rTop .",[1],"detail-top-tag .",[1],"top-arrow{height:",[0,18],";margin-left:",[0,6],";width:",[0,12],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"discountInfo{color:#fff;display:-webkit-flex;display:flex;height:",[0,64],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"discountInfo .",[1],"priceInfo{-webkit-align-items:center;align-items:center;background:#fd7752;border-radius:",[0,8]," 0 0 ",[0,8],";display:-webkit-flex;display:flex;font-size:",[0,22],";height:",[0,64],";padding:0 ",[0,8]," 0 ",[0,12],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"discountInfo .",[1],"priceInfo .",[1],"unit{margin-top:",[0,3],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"discountInfo .",[1],"priceInfo .",[1],"unit.",[1],"small_unit{margin-top:0}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"discountInfo .",[1],"priceInfo .",[1],"num{color:#fff;font-family:DINAlternate-Bold;font-size:",[0,32],";font-weight:700;letter-spacing:0;margin-right:",[0,2],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"discountInfo .",[1],"priceInfo .",[1],"num.",[1],"small_num{font-size:",[0,24],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"discountInfo .",[1],"couponImg{height:",[0,64],";margin-left:",[0,-2],";width:",[0,196],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp.",[1],"priceWarpFlex{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp.",[1],"priceWarpFlex .",[1],"discountPrice{margin-left:",[0,16],";margin-top:",[0,0],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp.",[1],"priceWarpFlex .",[1],"discountPrice::before{background:#ff6456;content:\x22\x22;display:block;height:",[0,12],";left:",[0,-5],";position:absolute;top:35%;-webkit-transform:rotate(45deg);transform:rotate(45deg);width:",[0,12],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp .",[1],"num{color:#f03d37;font-family:DINAlternate-Bold}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp .",[1],"price-con{-webkit-align-items:center;align-items:center;color:#f03d37;display:-webkit-flex;display:flex;font-size:",[0,22],";-webkit-justify-content:flex-start;justify-content:flex-start;letter-spacing:0}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp .",[1],"price-con .",[1],"priceNum{-webkit-align-items:baseline;align-items:baseline;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp .",[1],"price-con .",[1],"priceNum .",[1],"num{font-size:",[0,32],";margin-right:",[0,4],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp .",[1],"price-con .",[1],"priceNum .",[1],"unit{font-weight:700;position:relative;top:",[0,-2],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp .",[1],"price-con.",[1],"pending{font-size:",[0,28],";font-weight:700}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp .",[1],"discountPrice{-webkit-align-items:center;align-items:center;background-image:linear-gradient(90deg,#ff6456,#f44);border-radius:",[0,6],";box-sizing:border-box;color:#fff;display:-webkit-flex;display:flex;font-family:MaoYanHeiTi-DemiBold;font-size:",[0,22],";height:",[0,38],";-webkit-justify-content:center;justify-content:center;margin-top:",[0,8],";opacity:.85;padding:",[0,8],";position:relative;text-align:left}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"priceWarp .",[1],"discountPrice .",[1],"num{color:#fff;font-size:",[0,20],";margin:0 ",[0,2],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"seatMap{-webkit-align-items:flex-end;align-items:flex-end;color:#666;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"rBottom .",[1],"seatMap wx-image{height:",[0,24],";margin-bottom:",[0,2],";margin-right:",[0,6],";width:",[0,24],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"name-con{position:relative}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"name-con .",[1],"nameAll{background:rgba(0,0,0,.75);border-radius:",[0,8],";color:#fff;font-family:PingFangSC-Regular;font-size:",[0,24],";line-height:",[0,34],";padding:",[0,18]," ",[0,20],";position:absolute;right:0;top:calc(105%);width:",[0,426],";z-index:10}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"name-con .",[1],"nameAll .",[1],"css-arrow{border:",[0,8]," solid transparent;border-bottom-color:rgba(0,0,0,.75);height:0;position:absolute;right:",[0,8],";top:",[0,-14],";width:0}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"name{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,30],";font-weight:600;line-height:",[0,44],";padding-top:",[0,2],";position:relative}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"name.",[1],"line-2{-webkit-line-clamp:2;padding-right:",[0,24],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"name.",[1],"line-2,.",[1],"basic-info-wrap .",[1],"right .",[1],"name.",[1],"line-3{-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden;text-overflow:ellipsis;visibility:visible}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"name.",[1],"line-3{-webkit-line-clamp:3}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"name .",[1],"tag{display:inline-block;margin-left:",[0,-2],";margin-right:",[0,4],";position:relative;top:",[0,-2],";vertical-align:text-top}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"name .",[1],"tag.",[1],"exclusive-agent{width:",[0,148],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"name .",[1],"tag.",[1],"agent{width:",[0,100],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"name .",[1],"tag.",[1],"exclusive{width:",[0,86],"}\n.",[1],"basic-info-wrap .",[1],"right .",[1],"name .",[1],"nameMore{bottom:",[0,4],";display:inline;height:",[0,36],";position:absolute;right:",[0,-2],";width:",[0,36],"}\n.",[1],"basic-info-wrap .",[1],"has-icon{margin-right:",[0,20],"}\n.",[1],"exclusive-agent-icon{height:",[0,48],";width:",[0,106],"}\n.",[1],"general-agent-icon{height:",[0,48],";width:",[0,130],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/new/basic-info/index.wxss:1:4359)",{path:"./pages/show/detail/components/new/basic-info/index.wxss"});
}$gwx16_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_35 || [];
function gz$gwx16_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'detail-buy-instruction-con'])
Z([a,[3,'block-title '],[[2,'?:'],[[7],[3,'isCategory']],[1,'category'],[1,'']]])
Z([3,'购票须知'])
Z([3,'list'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'showList']])
Z([3,'title'])
Z([a,[3,'item '],[[6],[[7],[3,'item']],[3,'class']]])
Z(z[7])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'code']],[1,13]])
Z([3,'content'])
Z([a,[[6],[[7],[3,'item']],[3,'content']]])
Z([[6],[[7],[3,'item']],[3,'contentOrigin']])
Z([3,'triggerPop'])
Z([3,'moreCon'])
Z([a,[3,'全部'],[[6],[[7],[3,'list']],[3,'length']],[3,'条购票须知']])
Z([3,'https://obj.pipi.cn/festatic/common/media/1664096586569-more_red.png'])
Z([[7],[3,'showPop']])
Z([3,'popWrap'])
Z([3,'onClose'])
Z([3,'noop'])
Z([3,'mask'])
Z([3,'infoCon'])
Z([3,'infoTitle'])
Z(z[2])
Z(z[21])
Z([3,'close'])
Z([3,'infoDetail'])
Z(z[5])
Z([[7],[3,'list']])
Z(z[5])
Z([3,'itemTitle'])
Z([a,z[10][1]])
Z(z[11])
Z([3,'info'])
Z([[6],[[7],[3,'item']],[3,'contentList']])
Z([3,'contentItem'])
Z([a,[[7],[3,'info']]])
Z(z[36])
Z(z[37])
Z(z[38])
Z([[7],[3,'info']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_35=true;
var x=['./pages/show/detail/components/new/buy-instruction/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_35_1()
var oD8=_n('view')
_rz(z,oD8,'class',0,e,s,gg)
var oF8=_n('view')
_rz(z,oF8,'class',1,e,s,gg)
var fG8=_oz(z,2,e,s,gg)
_(oF8,fG8)
_(oD8,oF8)
var cH8=_n('view')
_rz(z,cH8,'class',3,e,s,gg)
var hI8=_v()
_(cH8,hI8)
var oJ8=function(oL8,cK8,lM8,gg){
var tO8=_n('view')
_rz(z,tO8,'class',8,oL8,cK8,gg)
var bQ8=_n('view')
_rz(z,bQ8,'class',9,oL8,cK8,gg)
var oR8=_oz(z,10,oL8,cK8,gg)
_(bQ8,oR8)
_(tO8,bQ8)
var eP8=_v()
_(tO8,eP8)
if(_oz(z,11,oL8,cK8,gg)){eP8.wxVkey=1
var xS8=_n('view')
_rz(z,xS8,'class',12,oL8,cK8,gg)
var oT8=_oz(z,13,oL8,cK8,gg)
_(xS8,oT8)
_(eP8,xS8)
}
else{eP8.wxVkey=2
var fU8=_n('rich-text')
_rz(z,fU8,'nodes',14,oL8,cK8,gg)
_(eP8,fU8)
}
eP8.wxXCkey=1
_(lM8,tO8)
return lM8
}
hI8.wxXCkey=2
_2z(z,6,oJ8,e,s,gg,hI8,'item','index','title')
_(oD8,cH8)
var cV8=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var hW8=_oz(z,17,e,s,gg)
_(cV8,hW8)
var oX8=_n('image')
_rz(z,oX8,'src',18,e,s,gg)
_(cV8,oX8)
_(oD8,cV8)
var xE8=_v()
_(oD8,xE8)
if(_oz(z,19,e,s,gg)){xE8.wxVkey=1
var cY8=_n('view')
_rz(z,cY8,'class',20,e,s,gg)
var oZ8=_mz(z,'view',['bindtap',21,'catchtouchmove',1,'class',2],[],e,s,gg)
_(cY8,oZ8)
var l18=_n('view')
_rz(z,l18,'class',24,e,s,gg)
var a28=_n('view')
_rz(z,a28,'class',25,e,s,gg)
var t38=_oz(z,26,e,s,gg)
_(a28,t38)
var e48=_mz(z,'view',['bindtap',27,'class',1],[],e,s,gg)
_(a28,e48)
_(l18,a28)
var b58=_n('view')
_rz(z,b58,'class',29,e,s,gg)
var o68=_v()
_(b58,o68)
var x78=function(f98,o88,c08,gg){
var oB9=_n('view')
_rz(z,oB9,'class',32,f98,o88,gg)
var oD9=_n('view')
_rz(z,oD9,'class',33,f98,o88,gg)
var lE9=_oz(z,34,f98,o88,gg)
_(oD9,lE9)
_(oB9,oD9)
var cC9=_v()
_(oB9,cC9)
if(_oz(z,35,f98,o88,gg)){cC9.wxVkey=1
var aF9=_v()
_(cC9,aF9)
var tG9=function(bI9,eH9,oJ9,gg){
var oL9=_n('view')
_rz(z,oL9,'class',38,bI9,eH9,gg)
var fM9=_oz(z,39,bI9,eH9,gg)
_(oL9,fM9)
_(oJ9,oL9)
return oJ9
}
aF9.wxXCkey=2
_2z(z,37,tG9,f98,o88,gg,aF9,'info','index','')
}
else{cC9.wxVkey=2
var cN9=_v()
_(cC9,cN9)
var hO9=function(cQ9,oP9,oR9,gg){
var aT9=_mz(z,'rich-text',['class',42,'nodes',1],[],cQ9,oP9,gg)
_(oR9,aT9)
return oR9
}
cN9.wxXCkey=2
_2z(z,41,hO9,f98,o88,gg,cN9,'info','index','')
}
cC9.wxXCkey=1
_(c08,oB9)
return c08
}
o68.wxXCkey=2
_2z(z,31,x78,e,s,gg,o68,'item','index','')
_(l18,b58)
_(cY8,l18)
_(xE8,cY8)
}
xE8.wxXCkey=1
_(r,oD8)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/buy-instruction/index.wxml'] = [$gwx16_XC_35, './pages/show/detail/components/new/buy-instruction/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/buy-instruction/index.wxml'] = $gwx16_XC_35( './pages/show/detail/components/new/buy-instruction/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/new/buy-instruction/index.wxss'] = setCssToHead([".",[1],"detail-buy-instruction-con{background:#fff}\n.",[1],"detail-buy-instruction-con .",[1],"block-title{box-sizing:border-box;color:#111;font-family:PingFangSC-Medium;font-size:",[0,32],";font-weight:500;padding:",[0,32]," 0 0 ",[0,32],";text-align:left}\n.",[1],"detail-buy-instruction-con .",[1],"block-title.",[1],"category{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:600;padding-top:",[0,20],"}\n.",[1],"detail-buy-instruction-con .",[1],"list{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;padding:",[0,32]," ",[0,32]," ",[0,8],"}\n.",[1],"detail-buy-instruction-con .",[1],"list .",[1],"item{box-sizing:border-box;margin-bottom:",[0,24],";text-align:left;width:50%}\n.",[1],"detail-buy-instruction-con .",[1],"list .",[1],"item.",[1],"paddingR{padding-right:",[0,26],"}\n.",[1],"detail-buy-instruction-con .",[1],"list .",[1],"item.",[1],"paddingL{padding-left:",[0,26],"}\n.",[1],"detail-buy-instruction-con .",[1],"list .",[1],"item .",[1],"title{color:#333;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;line-height:",[0,36],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"detail-buy-instruction-con .",[1],"list .",[1],"item .",[1],"content{text-overflow:ellipsis;white-space:nowrap}\n.",[1],"detail-buy-instruction-con .",[1],"list .",[1],"item .",[1],"content,.",[1],"detail-buy-instruction-con .",[1],"list .",[1],"item\x3ewx-rich-text{color:#999;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;line-height:",[0,46],";overflow:hidden}\n.",[1],"detail-buy-instruction-con .",[1],"list .",[1],"item\x3ewx-rich-text{-webkit-box-orient:vertical;-webkit-line-clamp:1;display:-webkit-box}\n.",[1],"detail-buy-instruction-con .",[1],"moreCon{-webkit-align-items:center;align-items:center;background:#fff;color:#f03d37;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;height:",[0,88],";-webkit-justify-content:center;justify-content:center;line-height:",[0,26],";width:100%}\n.",[1],"detail-buy-instruction-con .",[1],"moreCon wx-image{height:",[0,28],";margin-left:",[0,4],";width:",[0,18],"}\n.",[1],"detail-buy-instruction-con .",[1],"popWrap .",[1],"mask{background:rgba(0,0,0,.4);bottom:0;left:0;position:fixed;right:0;top:0;touch-action:none;z-index:100}\n.",[1],"detail-buy-instruction-con .",[1],"popWrap .",[1],"infoCon{background:#fff;border-radius:",[0,24]," ",[0,24]," 0 0;bottom:0;left:0;position:fixed;text-align:left;width:100%;z-index:150}\n.",[1],"detail-buy-instruction-con .",[1],"popWrap .",[1],"infoCon .",[1],"infoTitle{border-bottom:",[0,2]," solid rgba(0,0,0,.05);color:#333;font-size:",[0,34],";font-weight:700;height:",[0,108],";line-height:",[0,108],";position:relative;text-align:center}\n.",[1],"detail-buy-instruction-con .",[1],"popWrap .",[1],"infoCon .",[1],"infoDetail{-webkit-overflow-scrolling:touch;box-sizing:border-box;max-height:70vh;overflow-y:scroll;padding:0 ",[0,30]," ",[0,40],"}\n.",[1],"detail-buy-instruction-con .",[1],"popWrap .",[1],"infoCon .",[1],"infoDetail .",[1],"item{margin-top:",[0,40],"}\n.",[1],"detail-buy-instruction-con .",[1],"popWrap .",[1],"infoCon .",[1],"infoDetail .",[1],"item .",[1],"itemTitle{color:#333;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;margin-bottom:",[0,20],"}\n.",[1],"detail-buy-instruction-con .",[1],"popWrap .",[1],"infoCon .",[1],"infoDetail .",[1],"item .",[1],"contentItem{color:#666;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;line-height:",[0,40],";margin-bottom:",[0,10],"}\n.",[1],"detail-buy-instruction-con .",[1],"popWrap .",[1],"close{height:",[0,90],";opacity:.3;position:absolute;right:0;top:",[0,10],";width:",[0,90],"}\n.",[1],"detail-buy-instruction-con .",[1],"popWrap .",[1],"close:after,.",[1],"detail-buy-instruction-con .",[1],"popWrap .",[1],"close:before{background-color:#333;content:\x22 \x22;height:",[0,30],";left:",[0,40],";position:absolute;top:",[0,30],";width:",[0,4],"}\n.",[1],"detail-buy-instruction-con .",[1],"popWrap .",[1],"close:before{-webkit-transform:rotate(45deg);transform:rotate(45deg)}\n.",[1],"detail-buy-instruction-con .",[1],"popWrap .",[1],"close:after{-webkit-transform:rotate(-45deg);transform:rotate(-45deg)}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/new/buy-instruction/index.wxss:1:1718)",{path:"./pages/show/detail/components/new/buy-instruction/index.wxss"});
}$gwx16_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_36 || [];
function gz$gwx16_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noop'])
Z([3,'widget__commenttipslist'])
Z([3,'onClose'])
Z([3,'mask'])
Z([3,'tipsList'])
Z([3,'tipsTitle'])
Z([3,'猫眼用户评分'])
Z(z[2])
Z([3,'close'])
Z([3,'tipsCon'])
Z([3,'item'])
Z([3,'title'])
Z([3,'规则一'])
Z([3,'info'])
Z([3,'猫眼评分以猫眼真实用户评价为依据，致力于客观反映真实口碑，真实观演用户，均可提交评价'])
Z(z[10])
Z(z[11])
Z([3,'规则二'])
Z(z[13])
Z([3,'作弊、与演出无关、包含不文明评论内容或猫眼平台认为不适宜公开发布的评价不计入猫眼评分'])
Z(z[10])
Z(z[11])
Z([3,'规则三'])
Z(z[13])
Z([3,'需要足够数量的有效评价方可计算出评分，否则无法显示评分'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_36=true;
var x=['./pages/show/detail/components/new/comment-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_36_1()
var eV9=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var bW9=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
_(eV9,bW9)
var oX9=_n('view')
_rz(z,oX9,'class',4,e,s,gg)
var xY9=_n('view')
_rz(z,xY9,'class',5,e,s,gg)
var oZ9=_oz(z,6,e,s,gg)
_(xY9,oZ9)
var f19=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
_(xY9,f19)
_(oX9,xY9)
var c29=_n('view')
_rz(z,c29,'class',9,e,s,gg)
var h39=_n('view')
_rz(z,h39,'class',10,e,s,gg)
var o49=_n('view')
_rz(z,o49,'class',11,e,s,gg)
var c59=_oz(z,12,e,s,gg)
_(o49,c59)
_(h39,o49)
var o69=_n('view')
_rz(z,o69,'class',13,e,s,gg)
var l79=_oz(z,14,e,s,gg)
_(o69,l79)
_(h39,o69)
_(c29,h39)
var a89=_n('view')
_rz(z,a89,'class',15,e,s,gg)
var t99=_n('view')
_rz(z,t99,'class',16,e,s,gg)
var e09=_oz(z,17,e,s,gg)
_(t99,e09)
_(a89,t99)
var bA0=_n('view')
_rz(z,bA0,'class',18,e,s,gg)
var oB0=_oz(z,19,e,s,gg)
_(bA0,oB0)
_(a89,bA0)
_(c29,a89)
var xC0=_n('view')
_rz(z,xC0,'class',20,e,s,gg)
var oD0=_n('view')
_rz(z,oD0,'class',21,e,s,gg)
var fE0=_oz(z,22,e,s,gg)
_(oD0,fE0)
_(xC0,oD0)
var cF0=_n('view')
_rz(z,cF0,'class',23,e,s,gg)
var hG0=_oz(z,24,e,s,gg)
_(cF0,hG0)
_(xC0,cF0)
_(c29,xC0)
_(oX9,c29)
_(eV9,oX9)
_(r,eV9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/comment-tips/index.wxml'] = [$gwx16_XC_36, './pages/show/detail/components/new/comment-tips/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/comment-tips/index.wxml'] = $gwx16_XC_36( './pages/show/detail/components/new/comment-tips/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/new/comment-tips/index.wxss'] = setCssToHead([".",[1],"widget__commenttipslist .",[1],"mask{background:rgba(0,0,0,.4);bottom:0;left:0;position:fixed;right:0;top:0;touch-action:none;z-index:100}\n.",[1],"widget__commenttipslist .",[1],"tipsList{bottom:0;left:0;position:fixed;text-align:left;width:100%;z-index:150}\n.",[1],"widget__commenttipslist .",[1],"tipsTitle{background:#fff;border-bottom:",[0,2]," solid rgba(0,0,0,.06);border-radius:",[0,24]," ",[0,24]," 0 0;color:#333;font-size:",[0,34],";font-weight:700;height:",[0,108],";line-height:",[0,108],";position:relative;text-align:center}\n.",[1],"widget__commenttipslist .",[1],"tipsCon{-webkit-overflow-scrolling:touch;background:#fff;height:",[0,480],";overflow-y:scroll;padding:0 ",[0,30]," ",[0,30],"}\n.",[1],"widget__commenttipslist .",[1],"tipsCon .",[1],"item{margin-top:",[0,32],"}\n.",[1],"widget__commenttipslist .",[1],"tipsCon .",[1],"item .",[1],"title{color:#222;font-size:",[0,28],";font-weight:700;letter-spacing:0;margin-bottom:",[0,8],";text-align:left}\n.",[1],"widget__commenttipslist .",[1],"tipsCon .",[1],"item .",[1],"info{color:#222;font-size:",[0,24],";letter-spacing:0;line-height:",[0,36],";text-align:left}\n.",[1],"widget__commenttipslist .",[1],"close{height:",[0,90],";opacity:.3;position:absolute;right:0;top:",[0,10],";width:",[0,90],"}\n.",[1],"widget__commenttipslist .",[1],"close:after,.",[1],"widget__commenttipslist .",[1],"close:before{background-color:#333;content:\x22 \x22;height:",[0,30],";left:",[0,40],";position:absolute;top:",[0,30],";width:",[0,4],"}\n.",[1],"widget__commenttipslist .",[1],"close:before{-webkit-transform:rotate(45deg);transform:rotate(45deg)}\n.",[1],"widget__commenttipslist .",[1],"close:after{-webkit-transform:rotate(-45deg);transform:rotate(-45deg)}\n",],undefined,{path:"./pages/show/detail/components/new/comment-tips/index.wxss"});
}$gwx16_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_37 || [];
function gz$gwx16_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'detail-comment-con'])
Z([3,'bg'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1666680472412-comment_bg3x.png'])
Z([[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'scoreStatus']],[[6],[[7],[3,'commentInfo']],[3,'score']]])
Z([3,'comment-score-card'])
Z([3,'card-header'])
Z([3,'left'])
Z([3,'maoyan'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1661257539960-maoyan_icon.png'])
Z([3,'猫眼用户评分'])
Z([3,'triggerCommentTip'])
Z([3,'info'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1661257552820-comment_info.png'])
Z([3,'toCommentList'])
Z([3,'right'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1662446516279-arrow_left.png'])
Z([3,'card-body flex-align-center'])
Z([3,'body-left row-direction border-right'])
Z([3,'flex-align-center'])
Z([3,'num'])
Z([a,[[6],[[7],[3,'scoreInfo']],[3,'score']]])
Z([3,'unit'])
Z([a,[[2,'?:'],[[2,'>='],[[6],[[7],[3,'scoreInfo']],[3,'score']],[1,9]],[1,'超棒'],[[2,'?:'],[[2,'>='],[[6],[[7],[3,'scoreInfo']],[3,'score']],[1,7]],[1,'推荐'],[1,'']]]])
Z(z[13])
Z([3,'body-right'])
Z([a,[3,'height: '],[[7],[3,'height']]])
Z([[7],[3,'afterPushFirstcommentList']])
Z([[6],[[7],[3,'item']],[3,'commentId']])
Z([3,'scroll row-direction'])
Z([[7],[3,'style']])
Z([3,'comments'])
Z([a,[[6],[[7],[3,'item']],[3,'textContent']]])
Z([3,'user-stars'])
Z([3,'head-portrait flex-align-center'])
Z([3,'portrait'])
Z([[6],[[7],[3,'item']],[3,'userAvatar']])
Z([3,'nick-name flex-align-center'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'userName']],[1,'']]])
Z([3,'stars flex-align-center'])
Z([3,'i'])
Z([3,'star'])
Z([[6],[[7],[3,'stars']],[[7],[3,'index']]])
Z(z[40])
Z([[2,'+'],[[2,'+'],[[6],[[7],[3,'item']],[3,'commentId']],[[7],[3,'star']]],[[7],[3,'i']]])
Z([[7],[3,'star']])
Z([3,'card-footer'])
Z([3,'comment-nums'])
Z([3,'usersAvatar'])
Z([[7],[3,'userImglist']])
Z([[7],[3,'userAvatar']])
Z(z[35])
Z([a,[[2,'&&'],[[7],[3,'tabCounts']],[[6],[[7],[3,'tabCounts']],[3,'totalCount']]],[3,'人评分']])
Z([[6],[[7],[3,'commentInfo']],[3,'commentStatus']])
Z([[6],[[7],[3,'commentInfo']],[3,'commented']])
Z([3,'goTomyComment'])
Z([3,'btn'])
Z([3,'我的评价'])
Z([3,'gotoWrite'])
Z(z[55])
Z([3,'https://obj.pipi.cn/festatic/common/media/1661257549613-write_comment.png'])
Z([3,'写评价'])
Z([3,'noComment'])
Z(z[6])
Z(z[8])
Z([a,[[2,'?:'],[[6],[[7],[3,'commentInfo']],[3,'commented']],[1,'猫眼用户评分'],[1,'大家期待你的评价']]])
Z(z[53])
Z(z[54])
Z(z[14])
Z(z[56])
Z(z[57])
Z(z[14])
Z(z[59])
Z(z[60])
Z([[7],[3,'isShowCommentTips']])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_37=true;
var x=['./pages/show/detail/components/new/comment/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_37_1()
var cI0=_n('view')
_rz(z,cI0,'class',0,e,s,gg)
var aL0=_n('view')
_rz(z,aL0,'class',1,e,s,gg)
var tM0=_n('image')
_rz(z,tM0,'src',2,e,s,gg)
_(aL0,tM0)
_(cI0,aL0)
var oJ0=_v()
_(cI0,oJ0)
if(_oz(z,3,e,s,gg)){oJ0.wxVkey=1
var eN0=_n('view')
_rz(z,eN0,'class',4,e,s,gg)
var bO0=_n('view')
_rz(z,bO0,'class',5,e,s,gg)
var oP0=_n('view')
_rz(z,oP0,'class',6,e,s,gg)
var xQ0=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(oP0,xQ0)
var oR0=_oz(z,9,e,s,gg)
_(oP0,oR0)
var fS0=_mz(z,'image',['bindtap',10,'class',1,'src',2],[],e,s,gg)
_(oP0,fS0)
_(bO0,oP0)
var cT0=_mz(z,'view',['bindtap',13,'class',1],[],e,s,gg)
var hU0=_n('image')
_rz(z,hU0,'src',15,e,s,gg)
_(cT0,hU0)
_(bO0,cT0)
_(eN0,bO0)
var oV0=_n('view')
_rz(z,oV0,'class',16,e,s,gg)
var cW0=_n('view')
_rz(z,cW0,'class',17,e,s,gg)
var oX0=_n('view')
_rz(z,oX0,'class',18,e,s,gg)
var lY0=_n('view')
_rz(z,lY0,'class',19,e,s,gg)
var aZ0=_oz(z,20,e,s,gg)
_(lY0,aZ0)
_(oX0,lY0)
var t10=_n('view')
_rz(z,t10,'class',21,e,s,gg)
var e20=_oz(z,22,e,s,gg)
_(t10,e20)
_(oX0,t10)
_(cW0,oX0)
_(oV0,cW0)
var b30=_mz(z,'view',['bindtap',23,'class',1,'style',2],[],e,s,gg)
var o40=_v()
_(b30,o40)
var x50=function(f70,o60,c80,gg){
var o00=_mz(z,'view',['class',28,'style',1],[],f70,o60,gg)
var cAAB=_n('view')
_rz(z,cAAB,'class',30,f70,o60,gg)
var oBAB=_oz(z,31,f70,o60,gg)
_(cAAB,oBAB)
_(o00,cAAB)
var lCAB=_n('view')
_rz(z,lCAB,'class',32,f70,o60,gg)
var aDAB=_n('view')
_rz(z,aDAB,'class',33,f70,o60,gg)
var tEAB=_mz(z,'image',['class',34,'src',1],[],f70,o60,gg)
_(aDAB,tEAB)
_(lCAB,aDAB)
var eFAB=_n('view')
_rz(z,eFAB,'class',36,f70,o60,gg)
var bGAB=_oz(z,37,f70,o60,gg)
_(eFAB,bGAB)
_(lCAB,eFAB)
var oHAB=_n('view')
_rz(z,oHAB,'class',38,f70,o60,gg)
var xIAB=_v()
_(oHAB,xIAB)
var oJAB=function(cLAB,fKAB,hMAB,gg){
var cOAB=_mz(z,'image',['class',42,'key',1,'src',2],[],cLAB,fKAB,gg)
_(hMAB,cOAB)
return hMAB
}
xIAB.wxXCkey=2
_2z(z,41,oJAB,f70,o60,gg,xIAB,'star','i','')
_(lCAB,oHAB)
_(o00,lCAB)
_(c80,o00)
return c80
}
o40.wxXCkey=2
_2z(z,26,x50,e,s,gg,o40,'item','index','{{item.commentId}}')
_(oV0,b30)
_(eN0,oV0)
var oPAB=_n('view')
_rz(z,oPAB,'class',45,e,s,gg)
var aRAB=_n('view')
_rz(z,aRAB,'class',46,e,s,gg)
var tSAB=_n('view')
_rz(z,tSAB,'class',47,e,s,gg)
var eTAB=_v()
_(tSAB,eTAB)
var bUAB=function(xWAB,oVAB,oXAB,gg){
var cZAB=_n('image')
_rz(z,cZAB,'src',50,xWAB,oVAB,gg)
_(oXAB,cZAB)
return oXAB
}
eTAB.wxXCkey=2
_2z(z,48,bUAB,e,s,gg,eTAB,'item','index','{{userAvatar}}')
_(aRAB,tSAB)
var h1AB=_oz(z,51,e,s,gg)
_(aRAB,h1AB)
_(oPAB,aRAB)
var lQAB=_v()
_(oPAB,lQAB)
if(_oz(z,52,e,s,gg)){lQAB.wxVkey=1
var o2AB=_v()
_(lQAB,o2AB)
if(_oz(z,53,e,s,gg)){o2AB.wxVkey=1
var c3AB=_mz(z,'view',['bindtap',54,'class',1],[],e,s,gg)
var o4AB=_oz(z,56,e,s,gg)
_(c3AB,o4AB)
_(o2AB,c3AB)
}
else{o2AB.wxVkey=2
var l5AB=_mz(z,'view',['bindtap',57,'class',1],[],e,s,gg)
var a6AB=_n('image')
_rz(z,a6AB,'src',59,e,s,gg)
_(l5AB,a6AB)
var t7AB=_oz(z,60,e,s,gg)
_(l5AB,t7AB)
_(o2AB,l5AB)
}
o2AB.wxXCkey=1
}
lQAB.wxXCkey=1
_(eN0,oPAB)
_(oJ0,eN0)
}
else{oJ0.wxVkey=2
var e8AB=_n('view')
_rz(z,e8AB,'class',61,e,s,gg)
var o0AB=_n('view')
_rz(z,o0AB,'class',62,e,s,gg)
var xABB=_n('image')
_rz(z,xABB,'src',63,e,s,gg)
_(o0AB,xABB)
var oBBB=_oz(z,64,e,s,gg)
_(o0AB,oBBB)
_(e8AB,o0AB)
var b9AB=_v()
_(e8AB,b9AB)
if(_oz(z,65,e,s,gg)){b9AB.wxVkey=1
var fCBB=_mz(z,'view',['bindtap',66,'class',1],[],e,s,gg)
var cDBB=_oz(z,68,e,s,gg)
_(fCBB,cDBB)
_(b9AB,fCBB)
}
else{b9AB.wxVkey=2
var hEBB=_mz(z,'view',['bindtap',69,'class',1],[],e,s,gg)
var oFBB=_n('image')
_rz(z,oFBB,'src',71,e,s,gg)
_(hEBB,oFBB)
var cGBB=_oz(z,72,e,s,gg)
_(hEBB,cGBB)
_(b9AB,hEBB)
}
b9AB.wxXCkey=1
_(oJ0,e8AB)
}
var lK0=_v()
_(cI0,lK0)
if(_oz(z,73,e,s,gg)){lK0.wxVkey=1
var oHBB=_n('comment-tips')
_rz(z,oHBB,'bind:onClose',74,e,s,gg)
_(lK0,oHBB)
}
oJ0.wxXCkey=1
lK0.wxXCkey=1
lK0.wxXCkey=3
_(r,cI0)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/comment/index.wxml'] = [$gwx16_XC_37, './pages/show/detail/components/new/comment/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/comment/index.wxml'] = $gwx16_XC_37( './pages/show/detail/components/new/comment/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/new/comment/index.wxss'] = setCssToHead([".",[1],"detail-comment-con{background:#fff;margin:",[0,0]," 0 ",[0,16],";padding:0 ",[0,30],";position:relative}\n.",[1],"detail-comment-con .",[1],"bg{height:",[0,88],";left:0;position:absolute;top:0;width:",[0,328],";z-index:0}\n.",[1],"detail-comment-con .",[1],"bg wx-image{height:100%;width:100%}\n.",[1],"detail-comment-con .",[1],"noComment{height:",[0,88],";-webkit-justify-content:space-between;justify-content:space-between;position:relative}\n.",[1],"detail-comment-con .",[1],"noComment,.",[1],"detail-comment-con .",[1],"noComment .",[1],"left{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"detail-comment-con .",[1],"noComment .",[1],"left{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:700;-webkit-justify-content:center;justify-content:center}\n.",[1],"detail-comment-con .",[1],"noComment .",[1],"left wx-image{height:",[0,42],";margin-right:",[0,14],";width:",[0,42],"}\n.",[1],"detail-comment-con .",[1],"noComment .",[1],"right{-webkit-align-items:center;align-items:center;background:#f6f6f6;border-radius:",[0,26],";color:#333;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,22],";height:",[0,52],";-webkit-justify-content:center;justify-content:center;width:",[0,132],"}\n.",[1],"detail-comment-con .",[1],"noComment .",[1],"right wx-image{height:",[0,32],";margin-right:",[0,2],";width:",[0,32],"}\n.",[1],"comment-score-card{position:relative}\n.",[1],"comment-score-card .",[1],"row-direction{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"comment-score-card .",[1],"flex-align-center{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"comment-score-card .",[1],"center,.",[1],"comment-score-card .",[1],"flex-justifu-center{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"comment-score-card .",[1],"center{-webkit-align-items:center;align-items:center}\n.",[1],"comment-score-card .",[1],"card-header{height:",[0,88],";-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"comment-score-card .",[1],"card-header,.",[1],"comment-score-card .",[1],"card-header .",[1],"left{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"left{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:700;-webkit-justify-content:center;justify-content:center}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"left wx-image.",[1],"maoyan{height:",[0,42],";margin-right:",[0,14],";width:",[0,42],"}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"left wx-image.",[1],"info{height:",[0,42],";margin-left:",[0,2],";width:",[0,42],"}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"right{height:",[0,32],";padding-left:",[0,40],"}\n.",[1],"comment-score-card .",[1],"card-header .",[1],"right wx-image{height:",[0,32],";width:",[0,32],"}\n.",[1],"comment-score-card .",[1],"card-body{border-bottom:",[0,1]," solid #f2f2f2;box-sizing:border-box;height:",[0,142],";margin-left:",[0,18],";padding-bottom:",[0,20],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-left{box-sizing:border-box;min-height:",[0,110],";padding:",[0,16]," ",[0,30]," ",[0,24]," 0}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-left.",[1],"border-right{border-right:",[0,1]," solid #f2f2f2}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-left .",[1],"num{color:#ff9b21;font-family:MaoYanHeiTi-H;font-size:",[0,60],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-left .",[1],"unit{color:#ff9b21;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:700;line-height:",[0,32],";margin-top:",[0,20],";white-space:nowrap}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right{box-sizing:border-box;height:",[0,126],";-webkit-justify-content:center;justify-content:center;margin-left:",[0,30],";overflow:hidden;width:",[0,396],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll{height:",[0,126],";margin-bottom:",[0,40],";position:relative}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"comments{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#222;display:-webkit-box;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,34],";max-height:",[0,68],";overflow:hidden;text-align:left;text-overflow:ellipsis;width:",[0,396],";word-break:break-all}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"user-stars{bottom:",[0,6],";display:-webkit-flex;display:flex;position:absolute}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"user-stars .",[1],"portrait{border-radius:50%;height:",[0,32],";width:",[0,32],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"user-stars .",[1],"nick-name{color:#666;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;line-height:",[0,20],";margin:0 ",[0,10]," 0 ",[0,14],";opacity:.7}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"user-stars .",[1],"stars{-webkit-justify-content:space-around;justify-content:space-around;width:",[0,110],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"scroll .",[1],"user-stars .",[1],"stars .",[1],"star{height:",[0,20],";width:",[0,20],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"more-icon{height:",[0,28],";position:absolute;right:",[0,24],";top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,28],"}\n.",[1],"comment-score-card .",[1],"card-body .",[1],"body-right .",[1],"more-icon .",[1],"icon{height:",[0,24],";width:",[0,12],"}\n.",[1],"comment-score-card .",[1],"card-footer{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,80],";-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"comment-score-card .",[1],"card-footer .",[1],"comment-nums{-webkit-align-items:center;align-items:center;color:#999;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,22],"}\n.",[1],"comment-score-card .",[1],"card-footer .",[1],"comment-nums .",[1],"usersAvatar{display:-webkit-flex;display:flex;margin-right:",[0,8],"}\n.",[1],"comment-score-card .",[1],"card-footer .",[1],"comment-nums .",[1],"usersAvatar wx-image{border:",[0,2]," solid #fff;border-radius:",[0,16],";height:",[0,32],";width:",[0,32],"}\n.",[1],"comment-score-card .",[1],"card-footer .",[1],"comment-nums .",[1],"usersAvatar wx-image:not(:first-child){margin-left:",[0,-8],"}\n.",[1],"comment-score-card .",[1],"card-footer .",[1],"btn{-webkit-align-items:center;align-items:center;background:#f6f6f6;border-radius:",[0,26],";color:#333;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,22],";height:",[0,52],";-webkit-justify-content:center;justify-content:center;width:",[0,132],"}\n.",[1],"comment-score-card .",[1],"card-footer .",[1],"btn wx-image{height:",[0,32],";margin-right:",[0,2],";width:",[0,32],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/new/comment/index.wxss:1:5665)",{path:"./pages/show/detail/components/new/comment/index.wxss"});
}$gwx16_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_38 || [];
function gz$gwx16_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'togglePromotion'])
Z([3,'showDiscountInfo'])
Z([a,[3,'discount '],[[2,'?:'],[[2,'!'],[[7],[3,'hasDiscount']]],[1,'limitDiscount'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'businessBatchNum']],[1,'mb10'],[1,'']]])
Z([[7],[3,'hasDiscount']])
Z([3,'group'])
Z([[7],[3,'sliceDiscountList']])
Z([3,'type'])
Z(z[6])
Z([3,'label'])
Z([a,[[6],[[7],[3,'typeMapToText']],[[6],[[7],[3,'item']],[3,'type']]]])
Z([3,'content'])
Z([a,[[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'details']],[1,0]],[[6],[[6],[[6],[[7],[3,'item']],[3,'details']],[1,0]],[3,'text']]]])
Z([[7],[3,'businessBatchNum']])
Z([a,[3,'tagCon '],[[2,'?:'],[[7],[3,'showMask']],[1,'scroll'],[1,'']]])
Z([3,'discountTagCon'])
Z([[7],[3,'getbusinessBatchList']])
Z([3,'activityId'])
Z([a,[3,'tag businessBatchTag '],[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]],[1,'receive'],[1,'']],z[2][3],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'getbusinessBatchList']],[3,'length']],[1,1]]],[1,'last'],[1,'']]])
Z([3,'text'])
Z([a,[[6],[[7],[3,'item']],[3,'couponTagStr']],[[2,'?:'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,1]]],[1,'券'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'receive']])
Z([3,'interval receive-interval'])
Z([3,'interval'])
Z(z[20])
Z(z[18])
Z([a,[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]],[1,'已领'],[1,'已购']]])
Z(z[18])
Z([a,[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]],[1,'领取'],[1,'购买']]])
Z([3,'right'])
Z([[7],[3,'canReceive']])
Z([3,'全部'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1662446516279-arrow_left.png'])
Z([3,'查看'])
Z(z[31])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_38=true;
var x=['./pages/show/detail/components/new/discount/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_38_1()
var aJBB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var tKBB=_n('view')
_rz(z,tKBB,'class',2,e,s,gg)
var eLBB=_v()
_(tKBB,eLBB)
if(_oz(z,3,e,s,gg)){eLBB.wxVkey=1
var oNBB=_n('view')
_rz(z,oNBB,'class',4,e,s,gg)
var xOBB=_v()
_(oNBB,xOBB)
var oPBB=function(cRBB,fQBB,hSBB,gg){
var cUBB=_n('view')
_rz(z,cUBB,'class',7,cRBB,fQBB,gg)
var oVBB=_n('view')
_rz(z,oVBB,'class',8,cRBB,fQBB,gg)
var lWBB=_oz(z,9,cRBB,fQBB,gg)
_(oVBB,lWBB)
_(cUBB,oVBB)
var aXBB=_n('view')
_rz(z,aXBB,'class',10,cRBB,fQBB,gg)
var tYBB=_oz(z,11,cRBB,fQBB,gg)
_(aXBB,tYBB)
_(cUBB,aXBB)
_(hSBB,cUBB)
return hSBB
}
xOBB.wxXCkey=2
_2z(z,5,oPBB,e,s,gg,xOBB,'item','index','type')
_(eLBB,oNBB)
}
var bMBB=_v()
_(tKBB,bMBB)
if(_oz(z,12,e,s,gg)){bMBB.wxVkey=1
var eZBB=_mz(z,'view',['class',13,'id',1],[],e,s,gg)
var b1BB=_v()
_(eZBB,b1BB)
var o2BB=function(o4BB,x3BB,f5BB,gg){
var h7BB=_n('view')
_rz(z,h7BB,'class',17,o4BB,x3BB,gg)
var o0BB=_n('view')
_rz(z,o0BB,'class',18,o4BB,x3BB,gg)
var lACB=_oz(z,19,o4BB,x3BB,gg)
_(o0BB,lACB)
_(h7BB,o0BB)
var o8BB=_v()
_(h7BB,o8BB)
if(_oz(z,20,o4BB,x3BB,gg)){o8BB.wxVkey=1
var aBCB=_n('view')
_rz(z,aBCB,'class',21,o4BB,x3BB,gg)
_(o8BB,aBCB)
}
else{o8BB.wxVkey=2
var tCCB=_n('view')
_rz(z,tCCB,'class',22,o4BB,x3BB,gg)
_(o8BB,tCCB)
}
var c9BB=_v()
_(h7BB,c9BB)
if(_oz(z,23,o4BB,x3BB,gg)){c9BB.wxVkey=1
var eDCB=_n('span')
_rz(z,eDCB,'class',24,o4BB,x3BB,gg)
var bECB=_oz(z,25,o4BB,x3BB,gg)
_(eDCB,bECB)
_(c9BB,eDCB)
}
else{c9BB.wxVkey=2
var oFCB=_n('span')
_rz(z,oFCB,'class',26,o4BB,x3BB,gg)
var xGCB=_oz(z,27,o4BB,x3BB,gg)
_(oFCB,xGCB)
_(c9BB,oFCB)
}
o8BB.wxXCkey=1
c9BB.wxXCkey=1
_(f5BB,h7BB)
return f5BB
}
b1BB.wxXCkey=2
_2z(z,15,o2BB,e,s,gg,b1BB,'item','index','activityId')
_(bMBB,eZBB)
}
eLBB.wxXCkey=1
bMBB.wxXCkey=1
_(aJBB,tKBB)
var oHCB=_n('view')
_rz(z,oHCB,'class',28,e,s,gg)
var fICB=_v()
_(oHCB,fICB)
if(_oz(z,29,e,s,gg)){fICB.wxVkey=1
var cJCB=_n('view')
var hKCB=_oz(z,30,e,s,gg)
_(cJCB,hKCB)
var oLCB=_n('image')
_rz(z,oLCB,'src',31,e,s,gg)
_(cJCB,oLCB)
_(fICB,cJCB)
}
else{fICB.wxVkey=2
var cMCB=_n('view')
var oNCB=_oz(z,32,e,s,gg)
_(cMCB,oNCB)
var lOCB=_n('image')
_rz(z,lOCB,'src',33,e,s,gg)
_(cMCB,lOCB)
_(fICB,cMCB)
}
fICB.wxXCkey=1
_(aJBB,oHCB)
_(r,aJBB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/discount/index.wxml'] = [$gwx16_XC_38, './pages/show/detail/components/new/discount/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/discount/index.wxml'] = $gwx16_XC_38( './pages/show/detail/components/new/discount/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/new/discount/index.wxss'] = setCssToHead([".",[1],"discount{overflow-x:scroll}\n.",[1],"discount.",[1],"mb10{padding-bottom:",[0,20],"}\n.",[1],"discount.",[1],"limitDiscount{width:90%}\n.",[1],"discount .",[1],"type{height:",[0,34],";margin-bottom:",[0,10],";text-align:left}\n.",[1],"discount .",[1],"type .",[1],"label{background-image:linear-gradient(-60deg,#ff5a5a,#ff766d 94%);border-radius:",[0,4],";color:#fff;display:inline-block;font-family:PingFangSC-Medium;font-size:",[0,20],";font-weight:500;height:",[0,28],";line-height:",[0,28],";margin:",[0,-2]," ",[0,6]," 0 0;padding-top:.5px;text-align:center;vertical-align:middle;width:",[0,52],"}\n.",[1],"discount .",[1],"type .",[1],"content{color:#222;display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,22],";overflow:hidden;text-overflow:ellipsis;vertical-align:middle;white-space:nowrap;width:",[0,560],"}\n.",[1],"showDiscountInfo{-webkit-align-items:baseline;align-items:baseline;background:#fff;border-bottom:",[0,1]," solid #f2f2f2;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;position:relative}\n.",[1],"showDiscountInfo .",[1],"mask{background-image:linear-gradient(90deg,hsla(0,0%,100%,0),rgba(0,0,0,.04));height:",[0,72],";position:absolute;right:",[0,96],";top:0;width:",[0,40],"}\n.",[1],"showDiscountInfo .",[1],"tagCon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-right:",[0,20],";margin-top:",[0,14],"}\n.",[1],"showDiscountInfo .",[1],"tagCon.",[1],"has .",[1],"showDiscountInfo .",[1],"tagCon::-webkit-scrollbar{display:none}\n.",[1],"showDiscountInfo .",[1],"tagCon.",[1],"scroll{overflow-x:scroll;overflow-y:hidden}\n.",[1],"showDiscountInfo .",[1],"interval{background:linear-gradient(90deg,#ff867b 1%,#ff6d6d);border-left:",[0,2]," dotted #fff;height:",[0,36],";margin:0 ",[0,9]," 0 ",[0,7],";position:relative;width:",[0,0],"}\n.",[1],"showDiscountInfo .",[1],"interval::before{top:",[0,-6],";-webkit-transform:rotate(45deg);transform:rotate(45deg)}\n.",[1],"showDiscountInfo .",[1],"interval::after,.",[1],"showDiscountInfo .",[1],"interval::before{background:#fff;border-color:transparent #ff867b #ff867b transparent;border-radius:50%;border-style:solid;border-width:",[0,1],";content:\x22\x22;height:",[0,10],";left:",[0,-6],";position:absolute;width:",[0,10],"}\n.",[1],"showDiscountInfo .",[1],"interval::after{bottom:",[0,-6],";-webkit-transform:rotate(225deg);transform:rotate(225deg)}\n.",[1],"showDiscountInfo .",[1],"interval.",[1],"receive-interval{background:#fff;border-left:",[0,2]," dotted #ff867b}\n.",[1],"showDiscountInfo .",[1],"interval.",[1],"receive-interval::after,.",[1],"showDiscountInfo .",[1],"interval.",[1],"receive-interval::before{border-bottom-color:#f03d37;border-right-color:#f03d37}\n.",[1],"showDiscountInfo .",[1],"tag{-webkit-align-items:center;align-items:center;background:linear-gradient(90deg,#ff867b 1%,#ff6d6d);border-radius:",[0,6],";color:#fff;display:-webkit-flex;display:flex;font-family:MaoYanHeiTi-DemiBold;font-size:",[0,20],";height:",[0,36],";-webkit-justify-content:center;justify-content:center;letter-spacing:",[0,1],";margin-right:",[0,12],";padding:0 ",[0,8],";white-space:nowrap}\n.",[1],"showDiscountInfo .",[1],"tag .",[1],"discountIcon{background:#fff;height:",[0,36],";width:",[0,16],"}\n.",[1],"showDiscountInfo .",[1],"tag.",[1],"businessBatchTag{padding-left:",[0,8],";padding-right:",[0,8],"}\n.",[1],"showDiscountInfo .",[1],"tag.",[1],"receive{background:#fff;color:#f03d37;position:relative}\n.",[1],"showDiscountInfo .",[1],"tag.",[1],"receive::after{border:",[0,2]," solid #f3645f;border-radius:",[0,12],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;position:absolute;top:0;-webkit-transform:scale(.5,.5);transform:scale(.5,.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:200%}\n.",[1],"showDiscountInfo .",[1],"tag .",[1],"text{padding-top:",[0,2],";white-space:nowrap}\n.",[1],"showDiscountInfo .",[1],"tag .",[1],"interval{z-index:1}\n.",[1],"showDiscountInfo .",[1],"right{color:#666;font-size:",[0,22],";height:",[0,32],";position:absolute;right:0;top:",[0,2],"}\n.",[1],"showDiscountInfo .",[1],"right wx-view{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;white-space:nowrap}\n.",[1],"showDiscountInfo .",[1],"right wx-image{height:",[0,32],";width:",[0,32],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/new/discount/index.wxss:1:3537)",{path:"./pages/show/detail/components/new/discount/index.wxss"});
}$gwx16_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_39 || [];
function gz$gwx16_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gotoGrabPage'])
Z([3,'grabTicketsCon'])
Z([3,'left'])
Z([3,'icon'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1661154200110-grab_tickets.png'])
Z([[7],[3,'needPreInput']])
Z([3,'text'])
Z([3,'预填信息，抢票快人一步'])
Z(z[6])
Z([3,'点下方按钮去预约抢购，开抢前第一时间通知您'])
Z(z[5])
Z([3,'right'])
Z([[7],[3,'prefillCompleted']])
Z([3,'btn writed'])
Z([3,'已填写'])
Z([3,'btn unwrite'])
Z([3,'去填写'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_39=true;
var x=['./pages/show/detail/components/new/grab-ticket/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_39_1()
var tQCB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var bSCB=_n('view')
_rz(z,bSCB,'class',2,e,s,gg)
var xUCB=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(bSCB,xUCB)
var oTCB=_v()
_(bSCB,oTCB)
if(_oz(z,5,e,s,gg)){oTCB.wxVkey=1
var oVCB=_n('view')
_rz(z,oVCB,'class',6,e,s,gg)
var fWCB=_oz(z,7,e,s,gg)
_(oVCB,fWCB)
_(oTCB,oVCB)
}
else{oTCB.wxVkey=2
var cXCB=_n('view')
_rz(z,cXCB,'class',8,e,s,gg)
var hYCB=_oz(z,9,e,s,gg)
_(cXCB,hYCB)
_(oTCB,cXCB)
}
oTCB.wxXCkey=1
_(tQCB,bSCB)
var eRCB=_v()
_(tQCB,eRCB)
if(_oz(z,10,e,s,gg)){eRCB.wxVkey=1
var oZCB=_n('view')
_rz(z,oZCB,'class',11,e,s,gg)
var c1CB=_v()
_(oZCB,c1CB)
if(_oz(z,12,e,s,gg)){c1CB.wxVkey=1
var o2CB=_n('view')
_rz(z,o2CB,'class',13,e,s,gg)
var l3CB=_oz(z,14,e,s,gg)
_(o2CB,l3CB)
_(c1CB,o2CB)
}
else{c1CB.wxVkey=2
var a4CB=_n('view')
_rz(z,a4CB,'class',15,e,s,gg)
var t5CB=_oz(z,16,e,s,gg)
_(a4CB,t5CB)
_(c1CB,a4CB)
}
c1CB.wxXCkey=1
_(eRCB,oZCB)
}
eRCB.wxXCkey=1
_(r,tQCB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/grab-ticket/index.wxml'] = [$gwx16_XC_39, './pages/show/detail/components/new/grab-ticket/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/grab-ticket/index.wxml'] = $gwx16_XC_39( './pages/show/detail/components/new/grab-ticket/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/new/grab-ticket/index.wxss'] = setCssToHead([".",[1],"grabTicketsCon{-webkit-align-items:center;align-items:center;background:#fff;background:url(https://obj.pipi.cn/festatic/common/media/1661154221905-grab_tickets_bg.png)#fff no-repeat 100% 0/",[0,240]," ",[0,120],";box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,120],";-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:",[0,16],";padding:0 ",[0,30],";position:relative;width:100%}\n.",[1],"grabTicketsCon .",[1],"left{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"grabTicketsCon .",[1],"left .",[1],"icon{height:",[0,28],";margin-bottom:",[0,12],";width:",[0,120],"}\n.",[1],"grabTicketsCon .",[1],"left .",[1],"icon.",[1],"long{width:",[0,152],"}\n.",[1],"grabTicketsCon .",[1],"left .",[1],"text{color:#222;font-size:",[0,22],"}\n.",[1],"grabTicketsCon .",[1],"right .",[1],"btn{-webkit-align-items:center;align-items:center;border-radius:",[0,28],";display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:700;height:",[0,56],";-webkit-justify-content:center;justify-content:center;width:",[0,120],"}\n.",[1],"grabTicketsCon .",[1],"right .",[1],"btn.",[1],"writed{background:#fff4f4;color:#f34}\n.",[1],"grabTicketsCon .",[1],"right .",[1],"btn.",[1],"unwrite{background:#f03d37;color:#fff}\n",],undefined,{path:"./pages/show/detail/components/new/grab-ticket/index.wxss"});
}$gwx16_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_40 || [];
function gz$gwx16_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toPage'])
Z([a,[3,'license-info '],[[2,'?:'],[[7],[3,'newDetail']],[1,'new'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'nameMore']],[1,''],[1,'hasMargin']]])
Z([3,'证照信息'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_40=true;
var x=['./pages/show/detail/components/new/license-info-icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_40_1()
var b7CB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var o8CB=_n('text')
var x9CB=_oz(z,2,e,s,gg)
_(o8CB,x9CB)
_(b7CB,o8CB)
_(r,b7CB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/license-info-icon/index.wxml'] = [$gwx16_XC_40, './pages/show/detail/components/new/license-info-icon/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/license-info-icon/index.wxml'] = $gwx16_XC_40( './pages/show/detail/components/new/license-info-icon/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/new/license-info-icon/index.wxss'] = setCssToHead([".",[1],"license-info{background:rgba(0,0,0,.2);border-radius:",[0,8]," 0 0 ",[0,8],";color:#fff;font-family:PingFangSC-Regular;font-size:",[0,16],";font-weight:400;margin:auto;padding:",[0,6]," ",[0,1],";position:absolute;right:",[0,-32],";text-align:center;top:0;width:",[0,40],"}\n.",[1],"hasMargin{right:",[0,-52],"}\n.",[1],"new{background-color:rgba(0,0,0,.1)!important;color:hsla(0,0%,100%,.5)!important;right:",[0,-30],"}\n.",[1],"new.",[1],"hasMargin{right:",[0,-50],"}\n",],undefined,{path:"./pages/show/detail/components/new/license-info-icon/index.wxss"});
}$gwx16_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_41 || [];
function gz$gwx16_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'togglePromotion'])
Z([3,'showDiscountInfo'])
Z([a,[3,'tagCon '],[[2,'?:'],[[7],[3,'showMask']],[1,'scroll'],[1,'']]])
Z([3,'discountTagCon'])
Z([[7],[3,'discountNum']])
Z([3,'tag discountTag'])
Z([a,[[6],[[6],[[6],[[7],[3,'promotional']],[3,'discountList']],[1,0]],[3,'discountRate']],[3,'折起']])
Z([[7],[3,'setTicketNum']])
Z([3,'tag setTicketTag'])
Z([a,[3,'套票'],[[6],[[6],[[6],[[7],[3,'promotional']],[3,'setTicketList']],[1,0]],[3,'discountRate']],z[6][2]])
Z([[7],[3,'businessBatchNum']])
Z([[7],[3,'getbusinessBatchList']])
Z([3,'activityId'])
Z([a,[3,'tag businessBatchTag '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'getbusinessBatchList']],[3,'length']],[1,1]]],[1,'last'],[1,'']]])
Z([3,'discountIcon'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1661154155610-discount.png'])
Z([a,[[6],[[7],[3,'item']],[3,'couponTagStr']]])
Z([[7],[3,'showMask']])
Z([3,'mask'])
Z([3,'right'])
Z([[7],[3,'canReceive']])
Z([3,'red'])
Z([3,'领券'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1662447506252-arrow_left_red.png'])
Z([3,'查看'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1662446516279-arrow_left.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_41=true;
var x=['./pages/show/detail/components/new/olddiscount/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_41_1()
var fADB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var hCDB=_mz(z,'view',['class',2,'id',1],[],e,s,gg)
var oDDB=_v()
_(hCDB,oDDB)
if(_oz(z,4,e,s,gg)){oDDB.wxVkey=1
var lGDB=_n('view')
_rz(z,lGDB,'class',5,e,s,gg)
var aHDB=_oz(z,6,e,s,gg)
_(lGDB,aHDB)
_(oDDB,lGDB)
}
var cEDB=_v()
_(hCDB,cEDB)
if(_oz(z,7,e,s,gg)){cEDB.wxVkey=1
var tIDB=_n('view')
_rz(z,tIDB,'class',8,e,s,gg)
var eJDB=_oz(z,9,e,s,gg)
_(tIDB,eJDB)
_(cEDB,tIDB)
}
var oFDB=_v()
_(hCDB,oFDB)
if(_oz(z,10,e,s,gg)){oFDB.wxVkey=1
var bKDB=_v()
_(oFDB,bKDB)
var oLDB=function(oNDB,xMDB,fODB,gg){
var hQDB=_n('view')
_rz(z,hQDB,'class',13,oNDB,xMDB,gg)
var oRDB=_mz(z,'image',['class',14,'src',1],[],oNDB,xMDB,gg)
_(hQDB,oRDB)
var cSDB=_oz(z,16,oNDB,xMDB,gg)
_(hQDB,cSDB)
_(fODB,hQDB)
return fODB
}
bKDB.wxXCkey=2
_2z(z,11,oLDB,e,s,gg,bKDB,'item','index','activityId')
}
oDDB.wxXCkey=1
cEDB.wxXCkey=1
oFDB.wxXCkey=1
_(fADB,hCDB)
var cBDB=_v()
_(fADB,cBDB)
if(_oz(z,17,e,s,gg)){cBDB.wxVkey=1
var oTDB=_n('view')
_rz(z,oTDB,'class',18,e,s,gg)
_(cBDB,oTDB)
}
var lUDB=_n('view')
_rz(z,lUDB,'class',19,e,s,gg)
var aVDB=_v()
_(lUDB,aVDB)
if(_oz(z,20,e,s,gg)){aVDB.wxVkey=1
var tWDB=_n('view')
_rz(z,tWDB,'class',21,e,s,gg)
var eXDB=_oz(z,22,e,s,gg)
_(tWDB,eXDB)
var bYDB=_n('image')
_rz(z,bYDB,'src',23,e,s,gg)
_(tWDB,bYDB)
_(aVDB,tWDB)
}
else{aVDB.wxVkey=2
var oZDB=_n('view')
var x1DB=_oz(z,24,e,s,gg)
_(oZDB,x1DB)
var o2DB=_n('image')
_rz(z,o2DB,'src',25,e,s,gg)
_(oZDB,o2DB)
_(aVDB,oZDB)
}
aVDB.wxXCkey=1
_(fADB,lUDB)
cBDB.wxXCkey=1
_(r,fADB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/olddiscount/index.wxml'] = [$gwx16_XC_41, './pages/show/detail/components/new/olddiscount/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/olddiscount/index.wxml'] = $gwx16_XC_41( './pages/show/detail/components/new/olddiscount/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/new/olddiscount/index.wxss'] = setCssToHead([".",[1],"showDiscountInfo{-webkit-align-items:center;align-items:center;background:#fff;border-bottom:",[0,1]," solid #f2f2f2;box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,79],";-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,20]," 0;position:relative}\n.",[1],"showDiscountInfo .",[1],"mask{background-image:linear-gradient(90deg,hsla(0,0%,100%,0),rgba(0,0,0,.04));height:",[0,72],";position:absolute;right:",[0,96],";top:0;width:",[0,40],"}\n.",[1],"showDiscountInfo .",[1],"tagCon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-right:",[0,20],"}\n.",[1],"showDiscountInfo .",[1],"tagCon::-webkit-scrollbar{display:none}\n.",[1],"showDiscountInfo .",[1],"tagCon.",[1],"scroll{overflow-x:scroll}\n.",[1],"showDiscountInfo .",[1],"tag{-webkit-align-items:center;align-items:center;background:#ffebeb;border-radius:",[0,6],";color:#f03d37;display:-webkit-flex;display:flex;font-family:MaoYanHeiTi-DemiBold;font-size:",[0,20],";height:",[0,36],";-webkit-justify-content:center;justify-content:center;margin-right:",[0,12],";padding:0 ",[0,8],";white-space:nowrap}\n.",[1],"showDiscountInfo .",[1],"tag .",[1],"discountIcon{background:#fff;height:",[0,36],";width:",[0,36],"}\n.",[1],"showDiscountInfo .",[1],"tag.",[1],"businessBatchTag{padding-left:0;padding-right:",[0,8],"}\n.",[1],"showDiscountInfo .",[1],"right{color:#666;font-size:",[0,22],";height:",[0,32],"}\n.",[1],"showDiscountInfo .",[1],"right wx-view{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;white-space:nowrap}\n.",[1],"showDiscountInfo .",[1],"right .",[1],"red{color:#f03d37}\n.",[1],"showDiscountInfo .",[1],"right wx-image{height:",[0,32],";width:",[0,32],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/new/olddiscount/index.wxss:1:1417)",{path:"./pages/show/detail/components/new/olddiscount/index.wxss"});
}$gwx16_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_42 || [];
function gz$gwx16_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'preSaleCon'])
Z([3,'bg'])
Z([3,'left'])
Z([3,'icon'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1661415380141-presale3x.png'])
Z([3,'text'])
Z([3,'本演出预售中，正式开票后将第一时间为您配票'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_42=true;
var x=['./pages/show/detail/components/new/pre-sale/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_42_1()
var c4DB=_n('view')
_rz(z,c4DB,'class',0,e,s,gg)
var h5DB=_n('view')
_rz(z,h5DB,'class',1,e,s,gg)
_(c4DB,h5DB)
var o6DB=_n('view')
_rz(z,o6DB,'class',2,e,s,gg)
var c7DB=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(o6DB,c7DB)
var o8DB=_n('view')
_rz(z,o8DB,'class',5,e,s,gg)
var l9DB=_oz(z,6,e,s,gg)
_(o8DB,l9DB)
_(o6DB,o8DB)
_(c4DB,o6DB)
_(r,c4DB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/pre-sale/index.wxml'] = [$gwx16_XC_42, './pages/show/detail/components/new/pre-sale/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/pre-sale/index.wxml'] = $gwx16_XC_42( './pages/show/detail/components/new/pre-sale/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/new/pre-sale/index.wxss'] = setCssToHead([".",[1],"preSaleCon{-webkit-align-items:center;align-items:center;background:#fff;box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,120],";-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:",[0,16],";padding:0 ",[0,30],";position:relative;width:100%}\n.",[1],"preSaleCon .",[1],"bg{background-image:linear-gradient(-9deg,#fff 56%,#ffdde3);height:100%;height:",[0,88],";left:0;position:absolute;top:0;width:",[0,328],";z-index:0}\n.",[1],"preSaleCon .",[1],"left{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;position:relative}\n.",[1],"preSaleCon .",[1],"left .",[1],"icon{height:",[0,28],";margin-bottom:",[0,12],";width:",[0,152],"}\n.",[1],"preSaleCon .",[1],"left .",[1],"text{color:#222;font-size:",[0,22],"}\n",],undefined,{path:"./pages/show/detail/components/new/pre-sale/index.wxss"});
}$gwx16_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_43 || [];
function gz$gwx16_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'privilegeCon'])
Z([3,'left'])
Z([3,'icon'])
Z([3,'https://obj.pipi.cn/festatic/common/image/82208d3af60d4923ac3f404334bbe708.png'])
Z([3,'text'])
Z([3,'该项目为优先购项目，购买前需要校验资格'])
Z([3,'click'])
Z([3,'right'])
Z([a,[3,'btn '],[[2,'?:'],[[7],[3,'validateResult']],[1,' checked '],[1,'']]])
Z([a,[[2,'?:'],[[7],[3,'validateResult']],[1,'已校验'],[1,'去校验']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_43=true;
var x=['./pages/show/detail/components/new/privilege/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_43_1()
var tAEB=_n('view')
_rz(z,tAEB,'class',0,e,s,gg)
var eBEB=_n('view')
_rz(z,eBEB,'class',1,e,s,gg)
var bCEB=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(eBEB,bCEB)
var oDEB=_n('view')
_rz(z,oDEB,'class',4,e,s,gg)
var xEEB=_oz(z,5,e,s,gg)
_(oDEB,xEEB)
_(eBEB,oDEB)
_(tAEB,eBEB)
var oFEB=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var fGEB=_n('view')
_rz(z,fGEB,'class',8,e,s,gg)
var cHEB=_oz(z,9,e,s,gg)
_(fGEB,cHEB)
_(oFEB,fGEB)
_(tAEB,oFEB)
_(r,tAEB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/privilege/index.wxml'] = [$gwx16_XC_43, './pages/show/detail/components/new/privilege/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/privilege/index.wxml'] = $gwx16_XC_43( './pages/show/detail/components/new/privilege/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/new/privilege/index.wxss'] = setCssToHead([".",[1],"privilegeCon{-webkit-align-items:center;align-items:center;background:#fff;background:url(https://obj.pipi.cn/festatic/common/image/07f0e0f609f01e2c424c909efe08247a.png)#fff no-repeat 100% 0/",[0,240]," ",[0,120],";box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,120],";-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:",[0,16],";padding:0 ",[0,30],";position:relative;width:100%}\n.",[1],"privilegeCon .",[1],"left{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"privilegeCon .",[1],"left .",[1],"icon{height:",[0,28],";margin-bottom:",[0,12],";width:",[0,100],"}\n.",[1],"privilegeCon .",[1],"left .",[1],"text{color:#222;font-size:",[0,22],"}\n.",[1],"privilegeCon .",[1],"right .",[1],"btn{-webkit-align-items:center;align-items:center;background:#f6622e;border-radius:",[0,28],";color:#fff;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:700;height:",[0,56],";-webkit-justify-content:center;justify-content:center;width:",[0,120],"}\n.",[1],"privilegeCon .",[1],"right .",[1],"btn.",[1],"checked{background:#fff1ec;color:#f6622e}\n",],undefined,{path:"./pages/show/detail/components/new/privilege/index.wxss"});
}$gwx16_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_44 || [];
function gz$gwx16_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'click'])
Z([3,'showAddressCon'])
Z([3,'left'])
Z([3,'showName'])
Z([a,[[7],[3,'shopName']]])
Z([3,'adress'])
Z([a,[[7],[3,'cityName']],[3,' '],[[7],[3,'address']]])
Z([3,'right'])
Z([3,'路线'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1662446516279-arrow_left.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_44=true;
var x=['./pages/show/detail/components/new/show-adress/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_44_1()
var oJEB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var cKEB=_n('view')
_rz(z,cKEB,'class',2,e,s,gg)
var oLEB=_n('view')
_rz(z,oLEB,'class',3,e,s,gg)
var lMEB=_oz(z,4,e,s,gg)
_(oLEB,lMEB)
_(cKEB,oLEB)
var aNEB=_n('view')
_rz(z,aNEB,'class',5,e,s,gg)
var tOEB=_oz(z,6,e,s,gg)
_(aNEB,tOEB)
_(cKEB,aNEB)
_(oJEB,cKEB)
var ePEB=_n('view')
_rz(z,ePEB,'class',7,e,s,gg)
var bQEB=_n('view')
var oREB=_oz(z,8,e,s,gg)
_(bQEB,oREB)
var xSEB=_n('image')
_rz(z,xSEB,'src',9,e,s,gg)
_(bQEB,xSEB)
_(ePEB,bQEB)
_(oJEB,ePEB)
_(r,oJEB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/show-adress/index.wxml'] = [$gwx16_XC_44, './pages/show/detail/components/new/show-adress/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/show-adress/index.wxml'] = $gwx16_XC_44( './pages/show/detail/components/new/show-adress/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/new/show-adress/index.wxss'] = setCssToHead([".",[1],"showAddressCon{-webkit-align-items:center;align-items:center;background:#fff;border-bottom:",[0,1]," solid #f2f2f2;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"showAddressCon,.",[1],"showAddressCon .",[1],"left{display:-webkit-flex;display:flex;height:",[0,106],"}\n.",[1],"showAddressCon .",[1],"left{-webkit-align-items:baseline;align-items:baseline;box-sizing:border-box;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;overflow:hidden;padding:",[0,16]," 0;white-space:nowrap}\n.",[1],"showAddressCon .",[1],"left .",[1],"showName{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,26],";font-weight:700;height:",[0,40],";line-height:",[0,40],"}\n.",[1],"showAddressCon .",[1],"left .",[1],"adress,.",[1],"showAddressCon .",[1],"left .",[1],"showName{overflow:hidden;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:calc(100%)}\n.",[1],"showAddressCon .",[1],"left .",[1],"adress{color:#999;font-family:PingFangSC-Regular;font-size:",[0,22],";height:",[0,32],";line-height:",[0,32],";margin-top:",[0,2],"}\n.",[1],"showAddressCon .",[1],"right{color:#666;-webkit-flex:0 0 ",[0,80],";flex:0 0 ",[0,80],";font-size:",[0,22],";height:",[0,32],";-webkit-justify-content:end;justify-content:end}\n.",[1],"showAddressCon .",[1],"right,.",[1],"showAddressCon .",[1],"right wx-view{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"showAddressCon .",[1],"right wx-image{height:",[0,32],";width:",[0,32],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/new/show-adress/index.wxss:1:1214)",{path:"./pages/show/detail/components/new/show-adress/index.wxss"});
}$gwx16_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_45 || [];
function gz$gwx16_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'buttonClick'])
Z([a,[3,'showTimeCon '],[[2,'?:'],[[2,'!'],[[7],[3,'performanceDuration']]],[1,'showTimeConNoDuration'],[1,'']]])
Z([3,'left'])
Z([3,'show-time'])
Z([a,[[7],[3,'showTimeRange']]])
Z([[7],[3,'performanceDuration']])
Z([3,'show-duration'])
Z([a,[[7],[3,'performanceDuration']]])
Z([[7],[3,'canClick']])
Z([3,'right'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1662446516279-arrow_left.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_45=true;
var x=['./pages/show/detail/components/new/show-time/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_45_1()
var fUEB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var hWEB=_n('view')
_rz(z,hWEB,'class',2,e,s,gg)
var cYEB=_n('view')
_rz(z,cYEB,'class',3,e,s,gg)
var oZEB=_oz(z,4,e,s,gg)
_(cYEB,oZEB)
_(hWEB,cYEB)
var oXEB=_v()
_(hWEB,oXEB)
if(_oz(z,5,e,s,gg)){oXEB.wxVkey=1
var l1EB=_n('view')
_rz(z,l1EB,'class',6,e,s,gg)
var a2EB=_oz(z,7,e,s,gg)
_(l1EB,a2EB)
_(oXEB,l1EB)
}
oXEB.wxXCkey=1
_(fUEB,hWEB)
var cVEB=_v()
_(fUEB,cVEB)
if(_oz(z,8,e,s,gg)){cVEB.wxVkey=1
var t3EB=_n('view')
_rz(z,t3EB,'class',9,e,s,gg)
var e4EB=_n('image')
_rz(z,e4EB,'src',10,e,s,gg)
_(t3EB,e4EB)
_(cVEB,t3EB)
}
cVEB.wxXCkey=1
_(r,fUEB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/show-time/index.wxml'] = [$gwx16_XC_45, './pages/show/detail/components/new/show-time/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/show-time/index.wxml'] = $gwx16_XC_45( './pages/show/detail/components/new/show-time/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/new/show-time/index.wxss'] = setCssToHead([".",[1],"showTimeCon{-webkit-align-items:center;align-items:center;background:#fff;border-bottom:",[0,1]," solid #f2f2f2;font-family:PingFangSC-Semibold;font-size:",[0,26],";font-weight:700;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"showTimeCon,.",[1],"showTimeCon .",[1],"left{display:-webkit-flex;display:flex;height:",[0,106],"}\n.",[1],"showTimeCon .",[1],"left{-webkit-align-items:baseline;align-items:baseline;box-sizing:border-box;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;padding:",[0,16]," 0}\n.",[1],"showTimeCon .",[1],"left .",[1],"show-time{color:#222;font-size:",[0,26],";height:",[0,40],";line-height:",[0,40],";text-align:left;width:calc(100%)}\n.",[1],"showTimeCon .",[1],"left .",[1],"show-duration{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#999;display:-webkit-box;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;height:",[0,32],";line-height:",[0,32],";margin-top:",[0,2],";overflow:hidden;text-align:left;text-overflow:ellipsis;width:calc(100%)}\n.",[1],"showTimeCon .",[1],"right{height:",[0,32],"}\n.",[1],"showTimeCon .",[1],"right wx-image{height:",[0,32],";width:",[0,32],"}\n.",[1],"showTimeConNoDuration,.",[1],"showTimeConNoDuration .",[1],"left{height:",[0,72],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/new/show-time/index.wxss:1:972)",{path:"./pages/show/detail/components/new/show-time/index.wxss"});
}$gwx16_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_46 || [];
function gz$gwx16_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wantToSeeCon'])
Z([3,'title'])
Z([3,'icon'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1678345054419-wtsLOGO.png'])
Z([3,'猫眼想看'])
Z([3,'seeInfo'])
Z([3,'left'])
Z([3,'num'])
Z([a,[[7],[3,'showNum']]])
Z([3,'detail'])
Z([3,'text'])
Z([[7],[3,'isOverHundredThousand']])
Z([3,'color'])
Z([3,'万'])
Z([3,'down'])
Z([3,'人想看'])
Z([3,'imgList'])
Z([[7],[3,'avatarList']])
Z([3,'seeImg'])
Z([[7],[3,'item']])
Z([3,'handleCollect'])
Z([a,[3,'btn '],[[2,'?:'],[[7],[3,'isCollect']],[1,'see'],[1,'']]])
Z([a,[[2,'?:'],[[7],[3,'isCollect']],[1,'已想看'],[1,'想看']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_46=true;
var x=['./pages/show/detail/components/new/want-to-see/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_46_1()
var o6EB=_n('view')
_rz(z,o6EB,'class',0,e,s,gg)
var x7EB=_n('view')
_rz(z,x7EB,'class',1,e,s,gg)
var o8EB=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(x7EB,o8EB)
var f9EB=_oz(z,4,e,s,gg)
_(x7EB,f9EB)
_(o6EB,x7EB)
var c0EB=_n('view')
_rz(z,c0EB,'class',5,e,s,gg)
var hAFB=_n('view')
_rz(z,hAFB,'class',6,e,s,gg)
var oBFB=_n('view')
_rz(z,oBFB,'class',7,e,s,gg)
var cCFB=_oz(z,8,e,s,gg)
_(oBFB,cCFB)
_(hAFB,oBFB)
var oDFB=_n('view')
_rz(z,oDFB,'class',9,e,s,gg)
var lEFB=_n('view')
_rz(z,lEFB,'class',10,e,s,gg)
var aFFB=_v()
_(lEFB,aFFB)
if(_oz(z,11,e,s,gg)){aFFB.wxVkey=1
var tGFB=_n('text')
_rz(z,tGFB,'class',12,e,s,gg)
var eHFB=_oz(z,13,e,s,gg)
_(tGFB,eHFB)
_(aFFB,tGFB)
}
var bIFB=_n('text')
_rz(z,bIFB,'class',14,e,s,gg)
var oJFB=_oz(z,15,e,s,gg)
_(bIFB,oJFB)
_(lEFB,bIFB)
aFFB.wxXCkey=1
_(oDFB,lEFB)
var xKFB=_n('view')
_rz(z,xKFB,'class',16,e,s,gg)
var oLFB=_v()
_(xKFB,oLFB)
var fMFB=function(hOFB,cNFB,oPFB,gg){
var oRFB=_mz(z,'image',['class',18,'src',1],[],hOFB,cNFB,gg)
_(oPFB,oRFB)
return oPFB
}
oLFB.wxXCkey=2
_2z(z,17,fMFB,e,s,gg,oLFB,'item','index','')
_(oDFB,xKFB)
_(hAFB,oDFB)
_(c0EB,hAFB)
var lSFB=_mz(z,'view',['catchtap',20,'class',1],[],e,s,gg)
var aTFB=_oz(z,22,e,s,gg)
_(lSFB,aTFB)
_(c0EB,lSFB)
_(o6EB,c0EB)
_(r,o6EB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/want-to-see/index.wxml'] = [$gwx16_XC_46, './pages/show/detail/components/new/want-to-see/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/want-to-see/index.wxml'] = $gwx16_XC_46( './pages/show/detail/components/new/want-to-see/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/new/want-to-see/index.wxss'] = setCssToHead([".",[1],"wantToSeeCon{background:#fff;box-sizing:border-box;height:",[0,156],";margin-bottom:",[0,16],";padding:",[0,22]," ",[0,30],";width:100%}\n.",[1],"wantToSeeCon .",[1],"title{-webkit-align-items:center;align-items:center;color:#222;display:-webkit-flex;display:flex;font-family:PingFangSC-Semibold;font-size:",[0,26],";font-weight:700;height:",[0,34],"}\n.",[1],"wantToSeeCon .",[1],"title .",[1],"icon{height:",[0,34],";margin-right:",[0,8],";width:",[0,34],"}\n.",[1],"wantToSeeCon .",[1],"seeInfo{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,20],"}\n.",[1],"wantToSeeCon .",[1],"seeInfo .",[1],"left{-webkit-align-items:baseline;align-items:baseline;display:-webkit-flex;display:flex}\n.",[1],"wantToSeeCon .",[1],"seeInfo .",[1],"left .",[1],"num{color:#ff9b21;font-family:MaoYanHeiTi-H;font-size:",[0,48],"}\n.",[1],"wantToSeeCon .",[1],"seeInfo .",[1],"left .",[1],"detail,.",[1],"wantToSeeCon .",[1],"seeInfo .",[1],"left .",[1],"imgList{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"wantToSeeCon .",[1],"seeInfo .",[1],"left .",[1],"imgList{margin-left:",[0,12],"}\n.",[1],"wantToSeeCon .",[1],"seeInfo .",[1],"left .",[1],"imgList .",[1],"seeImg{border:",[0,2]," solid #f6f6f6;border-radius:50%;height:",[0,28],";margin-left:",[0,-8],";width:",[0,28],"}\n.",[1],"wantToSeeCon .",[1],"seeInfo .",[1],"left .",[1],"text{color:#999;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;text-align:left}\n.",[1],"wantToSeeCon .",[1],"seeInfo .",[1],"left .",[1],"text wx-text.",[1],"color{color:#ff9b21}\n.",[1],"wantToSeeCon .",[1],"seeInfo .",[1],"left .",[1],"text wx-text.",[1],"down{position:relative;top:",[0,1],"}\n.",[1],"wantToSeeCon .",[1],"seeInfo .",[1],"btn{-webkit-align-items:center;align-items:center;border:",[0,2]," solid #f03d37;border-radius:",[0,28],";box-sizing:border-box;color:#f34;display:-webkit-flex;display:flex;font-family:PingFangSC-Semibold;font-size:",[0,22],";font-weight:700;height:",[0,56],";-webkit-justify-content:center;justify-content:center;line-height:",[0,32],";text-align:left;width:",[0,120],"}\n.",[1],"wantToSeeCon .",[1],"seeInfo .",[1],"btn.",[1],"see{background:#fff4f4;border:none;border-radius:",[0,28],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/new/want-to-see/index.wxss:1:1332)",{path:"./pages/show/detail/components/new/want-to-see/index.wxss"});
}$gwx16_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_47 || [];
function gz$gwx16_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wonderful-scene-wrap'])
Z([3,'bindSwiperChange'])
Z([3,'height: 100%'])
Z([[7],[3,'list']])
Z([3,'photoUrl'])
Z([[7],[3,'swiperIndex']])
Z([3,'itemClick'])
Z([3,'video-item'])
Z([[7],[3,'index']])
Z([3,'bg'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1661419764580-wonderBg.png'])
Z([3,'video-item-img'])
Z([[6],[[7],[3,'item']],[3,'photoUrl']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([3,'video-item-img-play'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1661157396211-video-play.png'])
Z([3,'goToPhoto'])
Z([3,'nums'])
Z([a,[[2,'+'],[[7],[3,'swiperIndex']],[1,1]],[3,'/'],[[6],[[7],[3,'list']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_47=true;
var x=['./pages/show/detail/components/new/wonderful-scene/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_47_1()
var eVFB=_n('view')
_rz(z,eVFB,'class',0,e,s,gg)
var bWFB=_mz(z,'swiper',['bindchange',1,'style',1],[],e,s,gg)
var oXFB=_v()
_(bWFB,oXFB)
var xYFB=function(f1FB,oZFB,c2FB,gg){
var o4FB=_n('swiper-item')
_rz(z,o4FB,'current',5,f1FB,oZFB,gg)
var c5FB=_mz(z,'view',['catchtap',6,'class',1,'data-index',2],[],f1FB,oZFB,gg)
var l7FB=_mz(z,'image',['class',9,'src',1],[],f1FB,oZFB,gg)
_(c5FB,l7FB)
var a8FB=_mz(z,'image',['class',11,'src',1],[],f1FB,oZFB,gg)
_(c5FB,a8FB)
var o6FB=_v()
_(c5FB,o6FB)
if(_oz(z,13,f1FB,oZFB,gg)){o6FB.wxVkey=1
var t9FB=_mz(z,'image',['class',14,'src',1],[],f1FB,oZFB,gg)
_(o6FB,t9FB)
}
o6FB.wxXCkey=1
_(o4FB,c5FB)
_(c2FB,o4FB)
return c2FB
}
oXFB.wxXCkey=2
_2z(z,3,xYFB,e,s,gg,oXFB,'item','index','photoUrl')
_(eVFB,bWFB)
var e0FB=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
var bAGB=_n('view')
var oBGB=_oz(z,18,e,s,gg)
_(bAGB,oBGB)
_(e0FB,bAGB)
var xCGB=_n('text')
_(e0FB,xCGB)
_(eVFB,e0FB)
_(r,eVFB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/wonderful-scene/index.wxml'] = [$gwx16_XC_47, './pages/show/detail/components/new/wonderful-scene/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/wonderful-scene/index.wxml'] = $gwx16_XC_47( './pages/show/detail/components/new/wonderful-scene/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/new/wonderful-scene/index.wxss'] = setCssToHead([".",[1],"wonderful-scene-wrap{height:",[0,320],";position:relative;width:100vw;z-index:1}\n.",[1],"wonderful-scene-wrap .",[1],"video-item{display:inline-block;height:",[0,320],";position:relative;width:100vw}\n.",[1],"wonderful-scene-wrap .",[1],"video-item .",[1],"bg{height:100%;position:absolute;width:100%;z-index:1}\n.",[1],"wonderful-scene-wrap .",[1],"video-item .",[1],"video-item-img{height:",[0,320],";width:100vw}\n.",[1],"wonderful-scene-wrap .",[1],"video-item .",[1],"video-item-img-play{bottom:0;height:",[0,72],";left:0;margin:auto;overflow:auto;position:absolute;right:0;top:0;width:",[0,72],";z-index:2}\n.",[1],"wonderful-scene-wrap .",[1],"nums{-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.6);border-radius:",[0,18],";bottom:",[0,50],";color:#fff;display:-webkit-flex;display:flex;font-size:",[0,20],";padding:",[0,4]," ",[0,16],";position:absolute;right:",[0,32],";z-index:2}\n.",[1],"wonderful-scene-wrap .",[1],"nums wx-text{border-left:",[0,2]," solid #fff;border-top:",[0,2]," solid #fff;display:inline-block;font-size:",[0,28],";height:",[0,9],";margin-left:",[0,4],";-webkit-transform:rotate(135deg);transform:rotate(135deg);width:",[0,9],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/new/wonderful-scene/index.wxss:1:786)",{path:"./pages/show/detail/components/new/wonderful-scene/index.wxss"});
}$gwx16_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_48 || [];
function gz$gwx16_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'npc-wrapper'])
Z([3,'title'])
Z([3,'互动卡司'])
Z([3,'npc-list'])
Z([[7],[3,'npcList']])
Z([3,'id'])
Z([3,'gotoCastDetail'])
Z([3,'npc-item'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,''])
Z([3,'npc-img'])
Z([[6],[[7],[3,'item']],[3,'makeUpPhotoCutUrl']])
Z([3,'name'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[6],[[7],[3,'item']],[3,'playRoleStr']])
Z([3,'description'])
Z([a,[[6],[[7],[3,'item']],[3,'playRoleStr']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_48=true;
var x=['./pages/show/detail/components/npc-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_48_1()
var fEGB=_n('view')
_rz(z,fEGB,'class',0,e,s,gg)
var cFGB=_n('view')
_rz(z,cFGB,'class',1,e,s,gg)
var hGGB=_oz(z,2,e,s,gg)
_(cFGB,hGGB)
_(fEGB,cFGB)
var oHGB=_n('view')
_rz(z,oHGB,'class',3,e,s,gg)
var cIGB=_v()
_(oHGB,cIGB)
var oJGB=function(aLGB,lKGB,tMGB,gg){
var bOGB=_mz(z,'view',['bindtap',6,'class',1,'data-id',2],[],aLGB,lKGB,gg)
var xQGB=_mz(z,'image',['alt',9,'class',1,'src',2],[],aLGB,lKGB,gg)
_(bOGB,xQGB)
var oRGB=_n('view')
_rz(z,oRGB,'class',12,aLGB,lKGB,gg)
var fSGB=_oz(z,13,aLGB,lKGB,gg)
_(oRGB,fSGB)
_(bOGB,oRGB)
var oPGB=_v()
_(bOGB,oPGB)
if(_oz(z,14,aLGB,lKGB,gg)){oPGB.wxVkey=1
var cTGB=_n('view')
_rz(z,cTGB,'class',15,aLGB,lKGB,gg)
var hUGB=_oz(z,16,aLGB,lKGB,gg)
_(cTGB,hUGB)
_(oPGB,cTGB)
}
oPGB.wxXCkey=1
_(tMGB,bOGB)
return tMGB
}
cIGB.wxXCkey=2
_2z(z,4,oJGB,e,s,gg,cIGB,'item','index','id')
_(fEGB,oHGB)
_(r,fEGB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/npc-list/index.wxml'] = [$gwx16_XC_48, './pages/show/detail/components/npc-list/index.wxml'];else __wxAppCode__['pages/show/detail/components/npc-list/index.wxml'] = $gwx16_XC_48( './pages/show/detail/components/npc-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/npc-list/index.wxss'] = setCssToHead([".",[1],"npc-wrapper{color:#fff;font-family:PingFangSC-Regular;margin-top:",[0,40],";text-align:left}\n.",[1],"title{font-family:PingFangSC-Semibold;font-size:",[0,30],";font-weight:700;margin-bottom:",[0,22],"}\n.",[1],"npc-list{display:-webkit-flex;display:flex;overflow-x:auto}\n.",[1],"npc-list::-webkit-scrollbar{display:none}\n.",[1],"npc-item{-webkit-flex-shrink:0;flex-shrink:0;padding-right:",[0,24],"}\n.",[1],"npc-img{border-radius:",[0,12],";height:",[0,192],";width:",[0,144],"}\n.",[1],"name{font-size:",[0,26],";font-weight:bolder;margin-top:",[0,18],"}\n.",[1],"description{font-size:",[0,24],";margin-top:",[0,8],";opacity:.7}\n",],undefined,{path:"./pages/show/detail/components/npc-list/index.wxss"});
}$gwx16_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_49 || [];
function gz$gwx16_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasMask']])
Z([3,'onCloseTap'])
Z([3,'noop'])
Z([a,[3,'popup '],[[2,'?:'],[[6],[[7],[3,'info']],[3,'class']],[[6],[[7],[3,'info']],[3,'class']],[1,'']]])
Z([3,'popup__header'])
Z([[2,'>'],[[6],[[7],[3,'history']],[3,'length']],[1,1]])
Z([3,'onBackTap'])
Z([3,'popup__headerbtn popup__back'])
Z([3,'popup__title'])
Z([a,[[6],[[7],[3,'info']],[3,'title']]])
Z(z[1])
Z([3,'popup__headerbtn popup__close'])
Z([3,'popup__body'])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_49=true;
var x=['./pages/show/detail/components/popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_49_1()
var cWGB=_v()
_(r,cWGB)
if(_oz(z,0,e,s,gg)){cWGB.wxVkey=1
var oXGB=_n('v-mask')
_rz(z,oXGB,'bind:click',1,e,s,gg)
_(cWGB,oXGB)
}
var lYGB=_mz(z,'view',['catchtouchmove',2,'class',1],[],e,s,gg)
var aZGB=_n('view')
_rz(z,aZGB,'class',4,e,s,gg)
var t1GB=_v()
_(aZGB,t1GB)
if(_oz(z,5,e,s,gg)){t1GB.wxVkey=1
var e2GB=_mz(z,'view',['catchtap',6,'class',1],[],e,s,gg)
_(t1GB,e2GB)
}
var b3GB=_n('view')
_rz(z,b3GB,'class',8,e,s,gg)
var o4GB=_oz(z,9,e,s,gg)
_(b3GB,o4GB)
_(aZGB,b3GB)
var x5GB=_mz(z,'view',['catchtap',10,'class',1],[],e,s,gg)
_(aZGB,x5GB)
t1GB.wxXCkey=1
_(lYGB,aZGB)
var o6GB=_mz(z,'scroll-view',['class',12,'scrollY',1],[],e,s,gg)
var f7GB=_n('slot')
_(o6GB,f7GB)
_(lYGB,o6GB)
_(r,lYGB)
cWGB.wxXCkey=1
cWGB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/popup/index.wxml'] = [$gwx16_XC_49, './pages/show/detail/components/popup/index.wxml'];else __wxAppCode__['pages/show/detail/components/popup/index.wxml'] = $gwx16_XC_49( './pages/show/detail/components/popup/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/popup/index.wxss'] = setCssToHead([".",[1],"center__v{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"center__h{left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"popup{background:#f5f5f5;bottom:0;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;left:0;max-height:70vh;position:fixed;right:0;z-index:110}\n.",[1],"popup,.",[1],"popup__header{border-radius:",[0,24]," ",[0,24]," 0 0}\n.",[1],"popup__header{background:#fff;border-bottom:",[0,1]," solid #eee;border-top:",[0,1]," solid #eee;color:#111;font-size:",[0,36],";font-weight:500;height:",[0,108],";line-height:",[0,108],";position:relative;text-align:center}\n.",[1],"popup__body{background:#fff;-webkit-flex:1;flex:1;max-height:calc(70vh - ",[0,108],")}\n.",[1],"popup__headerbtn{width:",[0,100],"}\n.",[1],"popup__close{font-weight:500;height:",[0,65],";position:absolute;right:0;top:0}\n.",[1],"popup__close::after,.",[1],"popup__close::before{background-color:#979797;content:\x22 \x22;height:",[0,30],";left:50%;position:absolute;top:40%;width:",[0,2],"}\n.",[1],"popup__close::before{-webkit-transform:rotate(45deg);transform:rotate(45deg)}\n.",[1],"popup__close::after{-webkit-transform:rotate(-45deg);transform:rotate(-45deg)}\n.",[1],"popup__close::after,.",[1],"popup__close::before{height:",[0,24],";top:60%}\n.",[1],"popup__back{height:",[0,90],";left:0;position:absolute;top:0}\n.",[1],"popup__back::after{border:solid #979797;border-width:0 ",[0,2]," ",[0,2]," 0;content:\x22\x22;height:",[0,20],";left:",[0,30],";position:absolute;top:50%;-webkit-transform:translateY(-50%) rotate(135deg);transform:translateY(-50%) rotate(135deg);width:",[0,20],"}\n",],undefined,{path:"./pages/show/detail/components/popup/index.wxss"});
}$gwx16_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_50 || [];
function gz$gwx16_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tap'])
Z([3,'prior-buy'])
Z([3,'prior-buy-text'])
Z([3,'aspectFit'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/buy-prior@2x.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_50=true;
var x=['./pages/show/detail/components/prior-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_50_1()
var h9GB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var o0GB=_mz(z,'image',['class',2,'mode',1,'src',2],[],e,s,gg)
_(h9GB,o0GB)
_(r,h9GB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/prior-button/index.wxml'] = [$gwx16_XC_50, './pages/show/detail/components/prior-button/index.wxml'];else __wxAppCode__['pages/show/detail/components/prior-button/index.wxml'] = $gwx16_XC_50( './pages/show/detail/components/prior-button/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/prior-button/index.wxss'] = setCssToHead([".",[1],"prior-buy{-webkit-align-items:center;align-items:center;background-image:linear-gradient(-137deg,#fbe4d0,#ebc4a0);display:-webkit-flex;display:flex;height:100%;-webkit-justify-content:center;justify-content:center;width:100%}\n.",[1],"prior-buy .",[1],"prior-buy-text{height:",[0,38],";width:",[0,152],"}\n",],undefined,{path:"./pages/show/detail/components/prior-button/index.wxss"});
}$gwx16_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_51 || [];
function gz$gwx16_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleCollect'])
Z([3,'collect-btn-wrapper'])
Z([3,'collect-icon'])
Z([[2,'?:'],[[7],[3,'isCollect']],[[7],[3,'onCollectImg']],[[7],[3,'unCollectImg']]])
Z([3,'collect-txt'])
Z([a,[[2,'?:'],[[7],[3,'isCollect']],[1,'已想看'],[1,'想看']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_51=true;
var x=['./pages/show/detail/components/project-collect-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_51_1()
var oBHB=_mz(z,'button',['catchtap',0,'class',1],[],e,s,gg)
var lCHB=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(oBHB,lCHB)
var aDHB=_n('view')
_rz(z,aDHB,'class',4,e,s,gg)
var tEHB=_oz(z,5,e,s,gg)
_(aDHB,tEHB)
_(oBHB,aDHB)
_(r,oBHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/project-collect-button/index.wxml'] = [$gwx16_XC_51, './pages/show/detail/components/project-collect-button/index.wxml'];else __wxAppCode__['pages/show/detail/components/project-collect-button/index.wxml'] = $gwx16_XC_51( './pages/show/detail/components/project-collect-button/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/project-collect-button/index.wxss'] = setCssToHead([".",[1],"collect-btn-wrapper{-webkit-align-items:center;align-items:center;background-color:#fff!important;border-radius:0!important;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,88],";-webkit-justify-content:center;justify-content:center;margin-right:",[0,12],";padding:0!important;width:",[0,88],"}\n.",[1],"collect-btn-wrapper::after{border:none;border-radius:0}\n.",[1],"collect-icon{-webkit-flex-shrink:0;flex-shrink:0;height:",[0,56],";width:",[0,56],"}\n.",[1],"collect-txt{color:#444;font-family:PingFangSC-Medium;font-size:",[0,20],"!important;font-weight:bolder;line-height:",[0,20],"}\n",],undefined,{path:"./pages/show/detail/components/project-collect-button/index.wxss"});
}$gwx16_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_52 || [];
function gz$gwx16_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'realNameModalVisible']])
Z([3,'bg'])
Z([3,'comment-modal'])
Z([3,'content'])
Z([3,'title-content'])
Z([3,'title-img'])
Z([3,'img'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1710485439516-realnameimg.png'])
Z([3,'width: 112rpx; height: 80rpx; display: block; margin: 0 auto; margin-bottom: 20rpx; box-shadow: 0 7px 19px 0 rgba(251,114,95,0.32); border-radius: 12rpx'])
Z([3,'title'])
Z([3,'实名制观演'])
Z([3,'text-content'])
Z([3,'text'])
Z([3,'text-nomal'])
Z([3,'1.'])
Z(z[13])
Z([3,'本项目需'])
Z([3,'text-red'])
Z([3,'实名制购票及入场'])
Z(z[12])
Z(z[13])
Z([3,'2.'])
Z(z[17])
Z([3,'观演本人'])
Z(z[13])
Z([3,'需携带购票时填写的证件验证入场'])
Z(z[12])
Z(z[13])
Z([3,'3.'])
Z(z[13])
Z([3,'购票完成后观演人信息不可更改'])
Z([3,'btns'])
Z([3,'closeModal'])
Z([3,'btn-confirm'])
Z([3,'知道了'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_52=true;
var x=['./pages/show/detail/components/realNameModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_52_1()
var bGHB=_v()
_(r,bGHB)
if(_oz(z,0,e,s,gg)){bGHB.wxVkey=1
var oHHB=_n('view')
var xIHB=_n('view')
_rz(z,xIHB,'class',1,e,s,gg)
_(oHHB,xIHB)
var oJHB=_n('view')
_rz(z,oJHB,'class',2,e,s,gg)
var fKHB=_n('view')
_rz(z,fKHB,'class',3,e,s,gg)
var cLHB=_n('view')
_rz(z,cLHB,'class',4,e,s,gg)
var hMHB=_mz(z,'image',['class',5,'role',1,'src',2,'style',3],[],e,s,gg)
_(cLHB,hMHB)
var oNHB=_n('view')
_rz(z,oNHB,'class',9,e,s,gg)
var cOHB=_oz(z,10,e,s,gg)
_(oNHB,cOHB)
_(cLHB,oNHB)
_(fKHB,cLHB)
var oPHB=_n('view')
_rz(z,oPHB,'class',11,e,s,gg)
var lQHB=_n('view')
_rz(z,lQHB,'class',12,e,s,gg)
var aRHB=_n('text')
_rz(z,aRHB,'class',13,e,s,gg)
var tSHB=_oz(z,14,e,s,gg)
_(aRHB,tSHB)
_(lQHB,aRHB)
var eTHB=_n('view')
var bUHB=_n('text')
_rz(z,bUHB,'class',15,e,s,gg)
var oVHB=_oz(z,16,e,s,gg)
_(bUHB,oVHB)
_(eTHB,bUHB)
var xWHB=_n('text')
_rz(z,xWHB,'class',17,e,s,gg)
var oXHB=_oz(z,18,e,s,gg)
_(xWHB,oXHB)
_(eTHB,xWHB)
_(lQHB,eTHB)
_(oPHB,lQHB)
var fYHB=_n('view')
_rz(z,fYHB,'class',19,e,s,gg)
var cZHB=_n('text')
_rz(z,cZHB,'class',20,e,s,gg)
var h1HB=_oz(z,21,e,s,gg)
_(cZHB,h1HB)
_(fYHB,cZHB)
var o2HB=_n('view')
var c3HB=_n('text')
_rz(z,c3HB,'class',22,e,s,gg)
var o4HB=_oz(z,23,e,s,gg)
_(c3HB,o4HB)
_(o2HB,c3HB)
var l5HB=_n('text')
_rz(z,l5HB,'class',24,e,s,gg)
var a6HB=_oz(z,25,e,s,gg)
_(l5HB,a6HB)
_(o2HB,l5HB)
_(fYHB,o2HB)
_(oPHB,fYHB)
var t7HB=_n('view')
_rz(z,t7HB,'class',26,e,s,gg)
var e8HB=_n('text')
_rz(z,e8HB,'class',27,e,s,gg)
var b9HB=_oz(z,28,e,s,gg)
_(e8HB,b9HB)
_(t7HB,e8HB)
var o0HB=_n('text')
_rz(z,o0HB,'class',29,e,s,gg)
var xAIB=_oz(z,30,e,s,gg)
_(o0HB,xAIB)
_(t7HB,o0HB)
_(oPHB,t7HB)
var oBIB=_n('view')
_rz(z,oBIB,'class',31,e,s,gg)
var fCIB=_mz(z,'view',['bindtap',32,'class',1],[],e,s,gg)
var cDIB=_oz(z,34,e,s,gg)
_(fCIB,cDIB)
_(oBIB,fCIB)
_(oPHB,oBIB)
_(fKHB,oPHB)
_(oJHB,fKHB)
_(oHHB,oJHB)
_(bGHB,oHHB)
}
bGHB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/realNameModal/index.wxml'] = [$gwx16_XC_52, './pages/show/detail/components/realNameModal/index.wxml'];else __wxAppCode__['pages/show/detail/components/realNameModal/index.wxml'] = $gwx16_XC_52( './pages/show/detail/components/realNameModal/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/realNameModal/index.wxss'] = setCssToHead([".",[1],"bg{background:rgba(0,0,0,.5);height:100%;width:100%;z-index:10002}\n.",[1],"bg,.",[1],"comment-modal{left:0;position:fixed;top:0}\n.",[1],"comment-modal{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:100vh;-webkit-justify-content:center;justify-content:center;width:100vw;z-index:10003}\n.",[1],"comment-modal .",[1],"content{background:#fff;border-radius:",[0,24],";box-sizing:border-box;min-height:",[0,340],";padding:0 0 ",[0,58],";width:",[0,640],"}\n.",[1],"comment-modal .",[1],"content .",[1],"title-content{background-image:linear-gradient(0deg,#fff 24%,#fff2f2);border-radius:",[0,24],";height:",[0,180],";padding-top:",[0,72],"}\n.",[1],"comment-modal .",[1],"content .",[1],"title{color:#333;font-family:PingFangSC-Medium;font-size:",[0,40],";font-weight:500;letter-spacing:0;text-align:center}\n.",[1],"comment-modal .",[1],"content .",[1],"title-img{border-radius:",[0,12],";box-shadow:0 7px 19px 0 hsla(7,95%,68%,.32);display:block;height:",[0,80],";margin:0 auto ",[0,20],";width:",[0,112],"}\n.",[1],"comment-modal .",[1],"content .",[1],"text-content{padding:0 ",[0,76]," 0 ",[0,68],"}\n.",[1],"comment-modal .",[1],"content .",[1],"text{display:-webkit-flex;display:flex;margin-bottom:",[0,16],"}\n.",[1],"comment-modal .",[1],"content .",[1],"text-red{color:#f03d37}\n.",[1],"comment-modal .",[1],"content .",[1],"text-nomal,.",[1],"comment-modal .",[1],"content .",[1],"text-red{font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;letter-spacing:0;line-height:",[0,44],"}\n.",[1],"comment-modal .",[1],"content .",[1],"text-nomal{color:#333}\n.",[1],"comment-modal .",[1],"content .",[1],"btns{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-top:",[0,60],"}\n.",[1],"comment-modal .",[1],"content .",[1],"btns .",[1],"btn-confirm{background-image:linear-gradient(90deg,#f53 5%,#f34 95%);border-radius:",[0,44],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,32],";font-weight:600;height:",[0,88],";letter-spacing:0;line-height:",[0,88],";text-align:center;width:",[0,482],"}\n",],undefined,{path:"./pages/show/detail/components/realNameModal/index.wxss"});
}$gwx16_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_53 || [];
function gz$gwx16_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([a,[3,'remind-modal-with-price-container '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'ipxpadding'],[1,'']]])
Z([3,'onSubmit'])
Z([1,true])
Z([3,'welcome-tips'])
Z([3,'选择您想要的票档'])
Z([3,'closeModal'])
Z([3,'close'])
Z([3,'price-tags-container'])
Z([3,'tag'])
Z([[7],[3,'tags']])
Z([[6],[[7],[3,'tag']],[3,'ticketPriceId']])
Z([[6],[[7],[3,'tag']],[3,'selected']])
Z([3,'onselect'])
Z([3,'selectedtag tag'])
Z([[6],[[7],[3,'tag']],[3,'ticketPriceValue']])
Z(z[11])
Z([a,[[6],[[7],[3,'tag']],[3,'ticketPriceValue']],[3,'元']])
Z([3,'tick'])
Z([3,'aspectFit'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/select-tick.png'])
Z(z[13])
Z([3,'normaltag tag'])
Z(z[15])
Z(z[11])
Z([a,z[17][1],z[17][2]])
Z([3,'connect-tips'])
Z([3,'提供您的联系方式'])
Z([3,'remind-modal-with-price-input'])
Z([3,'remind-modal-with-price-input-container'])
Z([3,'unSetFocus'])
Z([3,'setFocus'])
Z([3,'oninputChange'])
Z([3,'11'])
Z([3,'phonenumber'])
Z([3,'请填写您的手机号码, 我们会在开抢前通知您'])
Z([3,'input-placeholder'])
Z([3,'number'])
Z([[7],[3,'phoneNumber']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'phoneNumber']],[3,'length']],[1,11]],[[2,'!'],[[2,'!'],[[7],[3,'focus']]]]])
Z([3,'noop'])
Z([3,'number-confirm'])
Z([3,'确认'])
Z([3,'submit-button-container'])
Z([3,'submit'])
Z([3,'确认提交'])
Z(z[0])
Z(z[6])
Z(z[40])
Z([3,'remind-modal-with-price-shelter'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_53=true;
var x=['./pages/show/detail/components/remind-modal-with-price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_53_1()
var oFIB=_v()
_(r,oFIB)
if(_oz(z,0,e,s,gg)){oFIB.wxVkey=1
var oHIB=_n('view')
_rz(z,oHIB,'class',1,e,s,gg)
var lIIB=_mz(z,'form',['bindsubmit',2,'reportSubmit',1],[],e,s,gg)
var aJIB=_n('view')
_rz(z,aJIB,'class',4,e,s,gg)
var tKIB=_oz(z,5,e,s,gg)
_(aJIB,tKIB)
_(lIIB,aJIB)
var eLIB=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
_(lIIB,eLIB)
var bMIB=_n('view')
_rz(z,bMIB,'class',8,e,s,gg)
var oNIB=_v()
_(bMIB,oNIB)
var xOIB=function(fQIB,oPIB,cRIB,gg){
var oTIB=_v()
_(cRIB,oTIB)
if(_oz(z,12,fQIB,oPIB,gg)){oTIB.wxVkey=1
var cUIB=_mz(z,'view',['bindtap',13,'class',1,'data-price',2,'data-tid',3],[],fQIB,oPIB,gg)
var oVIB=_oz(z,17,fQIB,oPIB,gg)
_(cUIB,oVIB)
var lWIB=_n('view')
_rz(z,lWIB,'class',18,fQIB,oPIB,gg)
var aXIB=_mz(z,'image',['mode',19,'src',1],[],fQIB,oPIB,gg)
_(lWIB,aXIB)
_(cUIB,lWIB)
_(oTIB,cUIB)
}
else{oTIB.wxVkey=2
var tYIB=_mz(z,'view',['bindtap',21,'class',1,'data-price',2,'data-tid',3],[],fQIB,oPIB,gg)
var eZIB=_oz(z,25,fQIB,oPIB,gg)
_(tYIB,eZIB)
_(oTIB,tYIB)
}
oTIB.wxXCkey=1
return cRIB
}
oNIB.wxXCkey=2
_2z(z,10,xOIB,e,s,gg,oNIB,'tag','index','{{tag.ticketPriceId}}')
_(lIIB,bMIB)
var b1IB=_n('view')
_rz(z,b1IB,'class',26,e,s,gg)
var o2IB=_oz(z,27,e,s,gg)
_(b1IB,o2IB)
_(lIIB,b1IB)
var x3IB=_n('view')
_rz(z,x3IB,'class',28,e,s,gg)
var o4IB=_n('view')
_rz(z,o4IB,'class',29,e,s,gg)
var c6IB=_mz(z,'input',['bindblur',30,'bindfocus',1,'bindinput',2,'maxlength',3,'name',4,'placeholder',5,'placeholderClass',6,'type',7,'value',8],[],e,s,gg)
_(o4IB,c6IB)
var f5IB=_v()
_(o4IB,f5IB)
if(_oz(z,39,e,s,gg)){f5IB.wxVkey=1
var h7IB=_mz(z,'view',['catchtap',40,'class',1],[],e,s,gg)
var o8IB=_oz(z,42,e,s,gg)
_(h7IB,o8IB)
_(f5IB,h7IB)
}
f5IB.wxXCkey=1
_(x3IB,o4IB)
_(lIIB,x3IB)
var c9IB=_n('view')
_rz(z,c9IB,'class',43,e,s,gg)
var o0IB=_n('button')
_rz(z,o0IB,'formType',44,e,s,gg)
var lAJB=_oz(z,45,e,s,gg)
_(o0IB,lAJB)
_(c9IB,o0IB)
_(lIIB,c9IB)
_(oHIB,lIIB)
_(oFIB,oHIB)
}
var cGIB=_v()
_(r,cGIB)
if(_oz(z,46,e,s,gg)){cGIB.wxVkey=1
var aBJB=_mz(z,'view',['bindtap',47,'catchtouchmove',1,'class',2],[],e,s,gg)
_(cGIB,aBJB)
}
oFIB.wxXCkey=1
cGIB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/remind-modal-with-price/index.wxml'] = [$gwx16_XC_53, './pages/show/detail/components/remind-modal-with-price/index.wxml'];else __wxAppCode__['pages/show/detail/components/remind-modal-with-price/index.wxml'] = $gwx16_XC_53( './pages/show/detail/components/remind-modal-with-price/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/remind-modal-with-price/index.wxss'] = setCssToHead([".",[1],"remind-modal-with-price-container{background-color:#fff;bottom:0;height:",[0,972],";position:fixed;width:",[0,750],";z-index:2}\n.",[1],"ipxpadding{height:",[0,1006],"}\n.",[1],"welcome-tips{color:#333;font-size:",[0,30],";height:",[0,40],";line-height:",[0,40],";margin-bottom:",[0,12],";margin-top:",[0,30],";vertical-align:middle}\n.",[1],"price-tags-container,.",[1],"welcome-tips{box-sizing:border-box;padding-left:",[0,30],"}\n.",[1],"price-tags-container{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;max-height:",[0,200],";overflow:scroll;width:",[0,750],"}\n.",[1],"price-tags-container .",[1],"normaltag{border:",[0,1]," solid #bfbfbf;border-radius:",[0,4],";color:#333}\n.",[1],"price-tags-container .",[1],"normaltag,.",[1],"price-tags-container .",[1],"selectedtag{box-sizing:border-box;font-size:",[0,26],";height:",[0,70],";line-height:",[0,70],";text-align:center;vertical-align:middle;width:",[0,158],"}\n.",[1],"price-tags-container .",[1],"selectedtag{background:#fff9f7;border:",[0,1]," solid #ffaaa8;border-radius:",[0,4],";color:#f03d37;overflow:hidden;position:relative}\n.",[1],"price-tags-container .",[1],"selectedtag .",[1],"tick{bottom:0;height:",[0,32],";line-height:",[0,32],";position:absolute;right:0;width:",[0,32],"}\n.",[1],"price-tags-container .",[1],"selectedtag .",[1],"tick wx-image{height:100%;width:100%}\n.",[1],"price-tags-container .",[1],"tag{margin-right:",[0,20],";margin-top:",[0,20],"}\n.",[1],"price-tags-container .",[1],"tag:nth-child(4n+0){margin-right:0}\n.",[1],"price-tags-container .",[1],"tag:nth-child(1),.",[1],"price-tags-container .",[1],"tag:nth-child(2),.",[1],"price-tags-container .",[1],"tag:nth-child(3),.",[1],"price-tags-container .",[1],"tag:nth-child(4){margin-top:0}\n.",[1],"connect-tips{box-sizing:border-box;color:#333;font-size:",[0,30],";height:",[0,40],";line-height:",[0,40],";margin-top:",[0,40],";padding-left:",[0,30],";vertical-align:middle}\n.",[1],"remind-modal-with-price-input{height:",[0,90],";margin:",[0,12]," auto 0;width:",[0,690],"}\n.",[1],"remind-modal-with-price-input .",[1],"remind-modal-with-price-input-container{-webkit-align-items:center;align-items:center;border:",[0,1]," solid #c6c6c6;border-radius:",[0,4],";display:-webkit-flex;display:flex;height:100%;width:100%}\n.",[1],"remind-modal-with-price-input .",[1],"remind-modal-with-price-input-container wx-input{box-sizing:border-box;color:#111;display:block;font-family:PingFangSC-Regular;font-size:",[0,28],";height:100%;padding-left:",[0,20],";width:100%}\n.",[1],"remind-modal-with-price-input .",[1],"remind-modal-with-price-input-container .",[1],"number-confirm{border-left:",[0,2]," solid #c6c6c6;color:#f03d37;font-size:",[0,28],";height:",[0,40],";line-height:",[0,40],";text-align:center;vertical-align:middle;width:",[0,130],"}\n.",[1],"input-placeholder{color:#999;font-family:PingFangSC-Regular;font-size:",[0,28],";letter-spacing:0;text-align:left}\n.",[1],"submit-button-container{background-image:linear-gradient(-137deg,#fa3a3d,#f03d37);border-radius:",[0,200],";height:",[0,88],";left:",[0,56],";overflow:hidden;position:absolute;top:",[0,844],";width:",[0,640],"}\n.",[1],"submit-button-container wx-button{background-color:#f03d37!important;color:#fff;font-size:",[0,30],";height:",[0,88],";line-height:",[0,88],";vertical-align:middle;width:100%}\n.",[1],"submit-button-container .",[1],"disable{background-color:#ccc!important}\n.",[1],"remind-modal-with-price-shelter{background-color:#333;height:100vh;opacity:.5;position:fixed;top:0;width:100vw;z-index:1}\n.",[1],"close{color:#979797;font-size:",[0,40],";height:",[0,40],";line-height:",[0,40],";position:absolute;right:",[0,10],";text-align:center;top:",[0,10],";width:",[0,40],"}\n.",[1],"close::before{content:\x22\\00D7\x22}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/remind-modal-with-price/index.wxss:1:2621)",{path:"./pages/show/detail/components/remind-modal-with-price/index.wxss"});
}$gwx16_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_54 || [];
function gz$gwx16_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canvasImg']])
Z([3,'noop'])
Z([3,'remind-alert'])
Z([3,'longpresstoSaveImg'])
Z([3,'content'])
Z(z[0])
Z([3,'closeModal'])
Z([3,'remind-close'])
Z([3,'widthFix'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/reminder-public/close@3x.png'])
Z(z[6])
Z(z[1])
Z([3,'remind-modal'])
Z([3,'remind-text'])
Z([3,'- 长按保存图片 -'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_54=true;
var x=['./pages/show/detail/components/reminder-public-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_54_1()
var eDJB=_v()
_(r,eDJB)
if(_oz(z,0,e,s,gg)){eDJB.wxVkey=1
var bEJB=_n('view')
var oFJB=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var xGJB=_mz(z,'view',['bind:longpress',3,'class',1],[],e,s,gg)
var oHJB=_n('image')
_rz(z,oHJB,'src',5,e,s,gg)
_(xGJB,oHJB)
_(oFJB,xGJB)
var fIJB=_mz(z,'view',['bind:tap',6,'class',1],[],e,s,gg)
var cJJB=_mz(z,'image',['mode',8,'src',1],[],e,s,gg)
_(fIJB,cJJB)
_(oFJB,fIJB)
_(bEJB,oFJB)
var hKJB=_mz(z,'view',['bind:tap',10,'catchtouchmove',1,'class',2],[],e,s,gg)
_(bEJB,hKJB)
var oLJB=_n('view')
_rz(z,oLJB,'class',13,e,s,gg)
var cMJB=_oz(z,14,e,s,gg)
_(oLJB,cMJB)
_(bEJB,oLJB)
_(eDJB,bEJB)
}
eDJB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/reminder-public-modal/index.wxml'] = [$gwx16_XC_54, './pages/show/detail/components/reminder-public-modal/index.wxml'];else __wxAppCode__['pages/show/detail/components/reminder-public-modal/index.wxml'] = $gwx16_XC_54( './pages/show/detail/components/reminder-public-modal/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/reminder-public-modal/index.wxss'] = setCssToHead([".",[1],"remind-alert{background:#f9f9f9;border-radius:",[0,8],";left:50%;overflow:hidden;position:fixed;top:45%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:90%;z-index:100}\n.",[1],"remind-alert,.",[1],"remind-alert .",[1],"content wx-image{height:",[0,840],";width:",[0,480],"}\n.",[1],"remind-alert .",[1],"content .",[1],"main{padding:",[0,40],"}\n.",[1],"remind-alert .",[1],"content .",[1],"main-input{background:#fff;display:-webkit-flex;display:flex;font-size:",[0,28],";height:",[0,90],";width:100%}\n.",[1],"remind-alert .",[1],"content .",[1],"main-input wx-input{border:",[0,1]," solid #ccc;border-radius:",[0,4],";box-sizing:border-box;font-size:",[0,28],";height:100%;line-height:",[0,28],";outline:0;padding:0 ",[0,20],";width:100%}\n.",[1],"remind-alert .",[1],"content .",[1],"main-note{color:#999;font-size:",[0,24],";padding:",[0,20]," 0}\n.",[1],"remind-alert .",[1],"label{display:inline-block;height:",[0,76],";line-height:",[0,76],";vertical-align:top}\n.",[1],"remind-alert .",[1],"submit-remind{background-color:#f4f4f4!important;background-color:rgba(240,61,55,.4)!important;border:none!important;border-radius:",[0,4],";color:#fff;font-size:",[0,32],";height:",[0,90],";line-height:",[0,90],";text-align:center;width:100%}\n.",[1],"remind-alert .",[1],"submit-remind.",[1],"allow{background-color:#f03d37!important}\n.",[1],"close{left:",[0,20],";position:relative;top:",[0,42],";-webkit-transform:rotate(45deg);transform:rotate(45deg)}\n.",[1],"close,.",[1],"close:after{background:#999;height:",[0,2],";width:",[0,36],"}\n.",[1],"close:after{content:\x22\x22;display:block;-webkit-transform:rotate(-90deg);transform:rotate(-90deg)}\n.",[1],"closeCont{height:",[0,80],";position:absolute;right:0;top:",[0,0],";width:",[0,80],"}\n.",[1],"remind-modal{background-color:#333;height:100vh;opacity:.7;position:fixed;top:0;width:100vw;z-index:1}\n.",[1],"remind-close{position:absolute;right:",[0,30],";top:",[0,30],";z-index:10000}\n.",[1],"remind-close,.",[1],"remind-close wx-image{height:",[0,30],";width:",[0,30],"}\n.",[1],"remind-text{bottom:",[0,200],";color:#fff;height:",[0,30],";position:fixed;text-align:center;width:100%;z-index:1000}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/reminder-public-modal/index.wxss:1:1624)",{path:"./pages/show/detail/components/reminder-public-modal/index.wxss"});
}$gwx16_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_55 || [];
function gz$gwx16_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bomb-component'])
Z([[7],[3,'animationData']])
Z([a,[3,'bomb-component-container '],[[7],[3,'bgClassName']]])
Z([[7],[3,'onSaleTimeLabel']])
Z([3,'bomb-component-container-title'])
Z([a,[[7],[3,'onSaleTimeLabel']],[3,'开抢']])
Z([3,'bomb-component-countdown'])
Z([3,'bomb-component-countdown-text'])
Z([3,'已有'])
Z([[7],[3,'appointRenderData']])
Z([3,'index'])
Z(z[9])
Z([3,'bomb-component-countdown-number'])
Z([3,'0'])
Z([[6],[[7],[3,'item']],[3,'num']])
Z(z[13])
Z(z[13])
Z([3,'jump'])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'previous']])
Z([[6],[[7],[3,'item']],[3,'shuffle']])
Z([1,false])
Z(z[7])
Z([3,'人预约'])
Z([[7],[3,'floatLabel']])
Z([3,'bomb-component-container-foot'])
Z([a,[[7],[3,'floatLabel']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_55=true;
var x=['./pages/show/detail/components/reminder-public/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_55_1()
var lOJB=_n('view')
_rz(z,lOJB,'class',0,e,s,gg)
var aPJB=_mz(z,'view',['animation',1,'class',1],[],e,s,gg)
var tQJB=_v()
_(aPJB,tQJB)
if(_oz(z,3,e,s,gg)){tQJB.wxVkey=1
var bSJB=_n('view')
_rz(z,bSJB,'class',4,e,s,gg)
var oTJB=_oz(z,5,e,s,gg)
_(bSJB,oTJB)
_(tQJB,bSJB)
}
var xUJB=_n('view')
_rz(z,xUJB,'class',6,e,s,gg)
var oVJB=_n('view')
_rz(z,oVJB,'class',7,e,s,gg)
var fWJB=_oz(z,8,e,s,gg)
_(oVJB,fWJB)
_(xUJB,oVJB)
var cXJB=_v()
_(xUJB,cXJB)
var hYJB=function(c1JB,oZJB,o2JB,gg){
var a4JB=_v()
_(o2JB,a4JB)
if(_oz(z,11,c1JB,oZJB,gg)){a4JB.wxVkey=1
var t5JB=_n('view')
_rz(z,t5JB,'class',12,c1JB,oZJB,gg)
var e6JB=_mz(z,'flip-unit',['currentDigit',13,'digit',1,'digit1',2,'digit2',3,'mode',4,'previousDigit',5,'previousDigitProps',6,'shuffle',7,'time',8],[],c1JB,oZJB,gg)
_(t5JB,e6JB)
_(a4JB,t5JB)
}
a4JB.wxXCkey=1
a4JB.wxXCkey=3
return o2JB
}
cXJB.wxXCkey=4
_2z(z,9,hYJB,e,s,gg,cXJB,'item','index','index')
var b7JB=_n('view')
_rz(z,b7JB,'class',22,e,s,gg)
var o8JB=_oz(z,23,e,s,gg)
_(b7JB,o8JB)
_(xUJB,b7JB)
_(aPJB,xUJB)
var eRJB=_v()
_(aPJB,eRJB)
if(_oz(z,24,e,s,gg)){eRJB.wxVkey=1
var x9JB=_n('view')
_rz(z,x9JB,'class',25,e,s,gg)
var o0JB=_oz(z,26,e,s,gg)
_(x9JB,o0JB)
_(eRJB,x9JB)
}
tQJB.wxXCkey=1
eRJB.wxXCkey=1
_(lOJB,aPJB)
_(r,lOJB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/reminder-public/index.wxml'] = [$gwx16_XC_55, './pages/show/detail/components/reminder-public/index.wxml'];else __wxAppCode__['pages/show/detail/components/reminder-public/index.wxml'] = $gwx16_XC_55( './pages/show/detail/components/reminder-public/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/reminder-public/index.wxss'] = setCssToHead([".",[1],"bomb-component{display:-webkit-flex;display:flex;-webkit-flex-direction:column-reverse;flex-direction:column-reverse;height:",[0,250],";overflow:hidden;position:relative;width:100%}\n.",[1],"bomb-component-container{background-image:url(https://s0.pipi.cn/wxapp/images/show/newDetail/bomb-bg.png);background-size:100% 100%;border-radius:",[0,12],";box-sizing:border-box;height:",[0,250],";left:0;margin:0 auto;padding-top:",[0,26],";position:relative;top:0;width:",[0,630],"}\n.",[1],"bomb-component-container-title{color:#0e0e0e;font-family:DIN-Regular,DINAlternate-Bold;font-size:",[0,24],";line-height:",[0,34],";padding-bottom:",[0,10],";text-align:center}\n.",[1],"bomb-component-container-foot{color:#0e0e0e;font-size:",[0,25],";line-height:",[0,32],";padding-top:",[0,20],";text-align:center}\n.",[1],"bomb-component-onsaletime-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"bomb-component-onsaletime-number{font-family:DIN-Regular,DINAlternate-Bold;font-size:",[0,28],"}\n.",[1],"bomb-component-onsaletime-text{font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:600;margin:0 ",[0,2],"}\n.",[1],"bomb-component-onsaletime-hour{margin-left:",[0,12],"}\n.",[1],"bomb-component-countdown{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-top:",[0,4],"}\n.",[1],"bomb-component-countdown-text{box-sizing:border-box;font-size:",[0,24],";font-weight:600;padding-top:",[0,8],"}\n.",[1],"bomb-component-countdown-number{height:",[0,60],";margin:0 ",[0,3],";width:",[0,60],"}\n.",[1],"bomb-component-countdown-number-container{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;height:100%;-webkit-justify-content:center;justify-content:center;padding-top:",[0,4],";width:100%}\n.",[1],"bomb-component-countdown-text{color:#111;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:800;letter-spacing:0}\n.",[1],"flip-class{height:",[0,58],"!important;width:",[0,54],"!important}\n.",[1],"bomb-bg-onelabel{background-image:url(https://s0.pipi.cn/wxapp/images/show/newDetail/reminder-public/onelabel_bg.png);height:",[0,210],"}\n.",[1],"bomb-bg-nolabel{background-image:url(https://s0.pipi.cn/wxapp/images/show/newDetail/reminder-public/nolabel_bg.png);height:",[0,160],"}\n.",[1],"bomb-bg-alllabel{background-image:url(https://s0.pipi.cn/wxapp/images/show/newDetail/reminder-public/alllabel_bg.png)}\n",],undefined,{path:"./pages/show/detail/components/reminder-public/index.wxss"});
}$gwx16_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_56 || [];
function gz$gwx16_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onLabelClick'])
Z([3,'label-content'])
Z([3,'label-content-bg'])
Z([[7],[3,'labelBg']])
Z([3,'label-content-pd'])
Z([3,'label-content-title'])
Z([[2,'==='],[[6],[[7],[3,'relievedTagVO']],[3,'isRelieved']],[1,0]])
Z([3,'label-content-title-icon'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/see-label/projectSee.png'])
Z([a,[3,'label-content-title-name '],[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'relievedTagVO']],[3,'isRelieved']],[1,0]],[1,'name-title'],[1,'']]])
Z([3,'演出现场主办将严格执行如下防护措施:'])
Z([3,'label-content-list'])
Z(z[11])
Z([3,'key'])
Z([[6],[[7],[3,'relievedTagVO']],[3,'tag']])
Z([3,'label-content-list-item'])
Z([3,'label-content-list-item-icon'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/see-label/anquantag-icon.png'])
Z([3,'label-content-list-item-name'])
Z([a,[[7],[3,'item']]])
Z([3,'label-content-right'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/see-label/arrow-see.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_56=true;
var x=['./pages/show/detail/components/see-label/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_56_1()
var cBKB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var hCKB=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(cBKB,hCKB)
var oDKB=_n('view')
_rz(z,oDKB,'class',4,e,s,gg)
var cEKB=_n('view')
_rz(z,cEKB,'class',5,e,s,gg)
var oFKB=_v()
_(cEKB,oFKB)
if(_oz(z,6,e,s,gg)){oFKB.wxVkey=1
var lGKB=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(oFKB,lGKB)
}
var aHKB=_n('text')
_rz(z,aHKB,'class',9,e,s,gg)
var tIKB=_oz(z,10,e,s,gg)
_(aHKB,tIKB)
_(cEKB,aHKB)
oFKB.wxXCkey=1
_(oDKB,cEKB)
var eJKB=_mz(z,'view',['class',11,'id',1],[],e,s,gg)
var bKKB=_v()
_(eJKB,bKKB)
var oLKB=function(oNKB,xMKB,fOKB,gg){
var hQKB=_n('view')
_rz(z,hQKB,'class',15,oNKB,xMKB,gg)
var oRKB=_mz(z,'image',['class',16,'src',1],[],oNKB,xMKB,gg)
_(hQKB,oRKB)
var cSKB=_n('view')
_rz(z,cSKB,'class',18,oNKB,xMKB,gg)
var oTKB=_oz(z,19,oNKB,xMKB,gg)
_(cSKB,oTKB)
_(hQKB,cSKB)
_(fOKB,hQKB)
return fOKB
}
bKKB.wxXCkey=2
_2z(z,14,oLKB,e,s,gg,bKKB,'item','key','')
_(oDKB,eJKB)
_(cBKB,oDKB)
var lUKB=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(cBKB,lUKB)
_(r,cBKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/see-label/index.wxml'] = [$gwx16_XC_56, './pages/show/detail/components/see-label/index.wxml'];else __wxAppCode__['pages/show/detail/components/see-label/index.wxml'] = $gwx16_XC_56( './pages/show/detail/components/see-label/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/see-label/index.wxss'] = setCssToHead([".",[1],"label-content{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;position:relative}\n.",[1],"label-content-bg{background-size:50%;bottom:0;height:100%;left:0;position:absolute;right:0;top:0;width:100%;z-index:-1}\n.",[1],"label-content-pd{padding:",[0,24]," ",[0,44]," ",[0,24]," ",[0,30],"}\n.",[1],"label-content-title{color:#684e4d;display:-webkit-flex;display:flex;font-size:",[0,22],";font-weight:400}\n.",[1],"label-content-title-icon{display:inline-block;height:",[0,38],";margin-right:",[0,8],";width:",[0,194],"}\n.",[1],"label-content-title-name{margin-top:",[0,7],"}\n.",[1],"label-content-list{margin-top:",[0,4],";text-align:left}\n.",[1],"label-content-list-item{color:#826564;display:inline-block;font-size:",[0,22],";font-weight:400;margin-right:",[0,8],";white-space:nowrap}\n.",[1],"label-content-list-item-icon{display:inline-block;height:",[0,24],";margin-bottom:",[0,-2],";margin-right:",[0,5],";width:",[0,22],"}\n.",[1],"label-content-list-item-name{display:inline-block}\n.",[1],"label-content-right{height:",[0,20],";position:absolute;right:",[0,30],";width:",[0,12],";z-index:2}\n.",[1],"name-title{font-size:",[0,24],";font-weight:700}\n",],undefined,{path:"./pages/show/detail/components/see-label/index.wxss"});
}$gwx16_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_57 || [];
function gz$gwx16_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noop'])
Z([3,'session-list'])
Z([3,'session-list__title'])
Z([3,'选择场次'])
Z([3,'onSessionCloseClick'])
Z([3,'close'])
Z([3,'session-list__wrapper'])
Z([3,'session-item-list'])
Z([[7],[3,'formatShowList']])
Z([3,'showId'])
Z([3,'onSessionItemClick'])
Z([a,[3,'session-item'],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'showStatus']],[[6],[[7],[3,'SHOW_STATUS']],[3,'NORMAL']]],[[2,'==='],[[7],[3,'selected']],[[6],[[7],[3,'item']],[3,'showId']]]],[1,' session-item--active'],[1,'']],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'showStatus']],[[6],[[7],[3,'SHOW_STATUS']],[3,'STOCK_OUT']]],[1,' session-item--stockout'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'showStatus']],[[6],[[7],[3,'SHOW_STATUS']],[3,'SOLD_OUT']]],[1,' session-item--soldout'],[1,'']]],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'unusualStatus']],[1,2]],[1,'session-item--cancel'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'showStatus']],[[6],[[7],[3,'SHOW_STATUS']],[3,'TO_SALE']]],[1,'session-item--tosale'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'session-item__content'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'showType']],[1,1]])
Z([3,'session-item__name'])
Z([a,[[6],[[7],[3,'item']],[3,'startTimeDateFormatted']],[3,' '],[[6],[[7],[3,'item']],[3,'startTimeWeekFormatted']],[3,' '],[[6],[[7],[3,'item']],[3,'startTimeTimeFormatted']]])
Z([[6],[[7],[3,'item']],[3,'showTagObj']])
Z([a,[3,'show-tag-wrapper '],[[6],[[6],[[7],[3,'item']],[3,'showTagObj']],[3,'class']]])
Z([3,'tag'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'showTagObj']],[3,'text']]])
Z([[6],[[7],[3,'item']],[3,'activityUrlObj']])
Z([3,'show-activity-icon-wrapper'])
Z([3,'heightFix'])
Z([[6],[[6],[[7],[3,'item']],[3,'activityUrlObj']],[3,'url']])
Z([[6],[[6],[[7],[3,'item']],[3,'activityUrlObj']],[3,'style']])
Z(z[15])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z(z[17])
Z([a,z[18][1],z[18][2]])
Z(z[19])
Z([a,z[20][1]])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z([3,'session-item__note'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'showNote']],[1,'']]])
Z([3,'session-item_line'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_57=true;
var x=['./pages/show/detail/components/session-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_57_1()
var tWKB=_n('view')
_rz(z,tWKB,'catchtouchmove',0,e,s,gg)
var eXKB=_n('v-mask')
_(tWKB,eXKB)
var bYKB=_n('view')
_rz(z,bYKB,'class',1,e,s,gg)
var oZKB=_n('view')
_rz(z,oZKB,'class',2,e,s,gg)
var x1KB=_oz(z,3,e,s,gg)
_(oZKB,x1KB)
var o2KB=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
_(oZKB,o2KB)
_(bYKB,oZKB)
var f3KB=_mz(z,'scroll-view',['scrollY',-1,'class',6],[],e,s,gg)
var c4KB=_n('view')
_rz(z,c4KB,'class',7,e,s,gg)
var h5KB=_v()
_(c4KB,h5KB)
var o6KB=function(o8KB,c7KB,l9KB,gg){
var tALB=_mz(z,'view',['bindtap',10,'class',1,'data-index',2],[],o8KB,c7KB,gg)
var eBLB=_n('view')
_rz(z,eBLB,'class',13,o8KB,c7KB,gg)
var bCLB=_v()
_(eBLB,bCLB)
if(_oz(z,14,o8KB,c7KB,gg)){bCLB.wxVkey=1
var oDLB=_n('view')
_rz(z,oDLB,'class',15,o8KB,c7KB,gg)
var fGLB=_oz(z,16,o8KB,c7KB,gg)
_(oDLB,fGLB)
var xELB=_v()
_(oDLB,xELB)
if(_oz(z,17,o8KB,c7KB,gg)){xELB.wxVkey=1
var cHLB=_n('view')
_rz(z,cHLB,'class',18,o8KB,c7KB,gg)
var hILB=_n('view')
_rz(z,hILB,'class',19,o8KB,c7KB,gg)
var oJLB=_oz(z,20,o8KB,c7KB,gg)
_(hILB,oJLB)
_(cHLB,hILB)
_(xELB,cHLB)
}
var oFLB=_v()
_(oDLB,oFLB)
if(_oz(z,21,o8KB,c7KB,gg)){oFLB.wxVkey=1
var cKLB=_mz(z,'image',['class',22,'mode',1,'src',2,'style',3],[],o8KB,c7KB,gg)
_(oFLB,cKLB)
}
xELB.wxXCkey=1
oFLB.wxXCkey=1
_(bCLB,oDLB)
}
else{bCLB.wxVkey=2
var oLLB=_n('view')
_rz(z,oLLB,'class',26,o8KB,c7KB,gg)
var tOLB=_oz(z,27,o8KB,c7KB,gg)
_(oLLB,tOLB)
var lMLB=_v()
_(oLLB,lMLB)
if(_oz(z,28,o8KB,c7KB,gg)){lMLB.wxVkey=1
var ePLB=_n('view')
_rz(z,ePLB,'class',29,o8KB,c7KB,gg)
var bQLB=_n('view')
_rz(z,bQLB,'class',30,o8KB,c7KB,gg)
var oRLB=_oz(z,31,o8KB,c7KB,gg)
_(bQLB,oRLB)
_(ePLB,bQLB)
_(lMLB,ePLB)
}
var aNLB=_v()
_(oLLB,aNLB)
if(_oz(z,32,o8KB,c7KB,gg)){aNLB.wxVkey=1
var xSLB=_mz(z,'image',['class',33,'mode',1,'src',2,'style',3],[],o8KB,c7KB,gg)
_(aNLB,xSLB)
}
lMLB.wxXCkey=1
aNLB.wxXCkey=1
_(bCLB,oLLB)
}
var oTLB=_n('view')
_rz(z,oTLB,'class',37,o8KB,c7KB,gg)
var fULB=_oz(z,38,o8KB,c7KB,gg)
_(oTLB,fULB)
_(eBLB,oTLB)
bCLB.wxXCkey=1
_(tALB,eBLB)
var cVLB=_n('view')
_rz(z,cVLB,'class',39,o8KB,c7KB,gg)
_(tALB,cVLB)
_(l9KB,tALB)
return l9KB
}
h5KB.wxXCkey=2
_2z(z,8,o6KB,e,s,gg,h5KB,'item','index','showId')
_(f3KB,c4KB)
_(bYKB,f3KB)
_(tWKB,bYKB)
_(r,tWKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/session-list/index.wxml'] = [$gwx16_XC_57, './pages/show/detail/components/session-list/index.wxml'];else __wxAppCode__['pages/show/detail/components/session-list/index.wxml'] = $gwx16_XC_57( './pages/show/detail/components/session-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/session-list/index.wxss'] = setCssToHead([".",[1],"session-list{bottom:0;line-height:",[0,100],";position:fixed;width:100%;z-index:90}\n.",[1],"show-activity-icon-wrapper{border-radius:",[0,6],";display:inline-block;height:",[0,28],";margin-left:",[0,6],";width:auto}\n.",[1],"session-list__title{background:#fff;border-radius:",[0,24]," ",[0,24]," 0 0;color:#333;font-size:",[0,32],";font-weight:700;height:",[0,100],";line-height:",[0,100],";position:relative;text-align:center}\n.",[1],"session-list__title::after{background:#e6e6e6;bottom:0;content:\x22\x22;height:1px;left:0;position:absolute;-webkit-transform:scaleY(.5);transform:scaleY(.5);width:100%}\n.",[1],"session-list__wrapper{-webkit-overflow-scrolling:touch;background:#fff;max-height:",[0,700],";min-height:",[0,480],";overflow-y:scroll}\n.",[1],"session-item-list{background:#fff;padding:0 ",[0,30],"}\n.",[1],"session-item{-webkit-align-items:center;align-items:center;color:#333;display:-webkit-flex;display:flex;font-size:",[0,28],";-webkit-justify-content:space-between;justify-content:space-between;line-height:",[0,100],";min-height:",[0,100],";position:relative}\n.",[1],"session-item__content{box-sizing:border-box;padding-bottom:",[0,24],"}\n.",[1],"session-item__name{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-size:",[0,28],";font-weight:700}\n.",[1],"session-item--cancel .",[1],"session-item__name,.",[1],"session-item--soldout .",[1],"session-item__name,.",[1],"session-item--stockout .",[1],"session-item__name,.",[1],"session-item--tosale .",[1],"session-item__name{color:#c2c2c2}\n.",[1],"session-item_line{border-bottom:1px solid #e6e6e6;bottom:0;content:\x22\x22;height:1px;left:0;position:absolute;-webkit-transform:scaleY(.5);transform:scaleY(.5);width:100%}\n.",[1],"session-item__note{-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;color:#999;display:-webkit-box;font-size:",[0,24],";line-height:",[0,32],";margin-top:",[0,-24],";overflow:hidden;text-overflow:-o-ellipsis-lastline;text-overflow:ellipsis;width:",[0,476],"}\n.",[1],"session-item--active{color:#f03d37;position:relative}\n.",[1],"session-item--active::after{background:url(https://s0.pipi.cn/wxapp/images/show/check.png)no-repeat;background-size:",[0,28]," ",[0,20],";content:\x22\x22;height:",[0,20],";position:absolute;right:",[0,30],";top:50%;-webkit-transform:translate(0,-50%);transform:translate(0,-50%);width:",[0,28],"}\n@media (-webkit-min-device-pixel-ratio:2),(min-device-pixel-ratio:2){.",[1],"session-item--active::after{background-image:url(https://s0.pipi.cn/wxapp/images/show/check@2x.png)}\n}@media (-webkit-min-device-pixel-ratio:3),(min-device-pixel-ratio:3){.",[1],"session-item--active::after{background-image:url(https://s0.pipi.cn/wxapp/images/show/check@3x.png)}\n}.",[1],"close{height:",[0,100],";opacity:.3;position:absolute;right:0;top:",[0,0],";width:",[0,100],"}\n.",[1],"close:after,.",[1],"close:before{background-color:#333;content:\x22 \x22;height:",[0,30],";left:",[0,40],";position:absolute;top:",[0,35],";width:",[0,4],"}\n.",[1],"close:before{-webkit-transform:rotate(45deg);transform:rotate(45deg)}\n.",[1],"close:after{-webkit-transform:rotate(-45deg);transform:rotate(-45deg)}\n.",[1],"session-item_unenough{border:",[0,1]," solid #cfcfcf;border-radius:",[0,28],";color:#666;font-size:",[0,24],";height:",[0,48],";text-align:center;width:",[0,134],"}\n.",[1],"session-item_unenough,.",[1],"show-tag-wrapper{-webkit-align-items:center;align-items:center;display:-webkit-inline-flex;display:inline-flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"show-tag-wrapper{border-radius:",[0,8],";height:",[0,32],";margin-left:",[0,12],";position:relative}\n.",[1],"show-tag-wrapper.",[1],"show-item__discount{border:",[0,2]," solid rgba(240,61,55,.5);color:#f03d37;width:",[0,34],"}\n.",[1],"show-tag-wrapper.",[1],"show-item__cancel,.",[1],"show-tag-wrapper.",[1],"show-item__delay{border:",[0,2]," solid rgba(0,0,0,.2);color:rgba(0,0,0,.4);width:",[0,94],"}\n.",[1],"show-tag-wrapper.",[1],"show-item__tosale{border:",[0,2]," solid rgba(145,136,196,.5);color:#9188c4;width:",[0,94],"}\n.",[1],"show-tag-wrapper.",[1],"show-item__soldout{border:",[0,2]," solid rgba(0,0,0,.2);color:rgba(0,0,0,.4);width:",[0,54],"}\n.",[1],"show-tag-wrapper.",[1],"show-item__lowest_price{border:",[0,2]," solid rgba(240,61,55,.5);color:#f03d37;width:",[0,56],"}\n.",[1],"show-tag-wrapper.",[1],"show-item__redeem{background:#fee;border-radius:",[0,8],";color:#f03d37;font-family:PingFangSC-Regular;font-size:",[0,20],";height:",[0,32],";line-height:",[0,24],";width:",[0,56],"}\n.",[1],"show-tag-wrapper.",[1],"show-item__soldout_register{border:",[0,1]," solid #7d91b3;border-radius:",[0,8],";color:#7d91b3;font-size:",[0,20],";opacity:.5;width:",[0,54],"}\n.",[1],"show-tag-wrapper .",[1],"tag{display:inline-block;font-size:",[0,40],";-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:center;transform-origin:center;white-space:nowrap}\n",],undefined,{path:"./pages/show/detail/components/session-list/index.wxss"});
}$gwx16_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_58 || [];
function gz$gwx16_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[7],[3,'showFlag']],[1,0]])
Z([3,'closeShareModal'])
Z([3,'emptyFunc'])
Z([3,'share-modal'])
Z([a,[3,'top: '],[[2,'?:'],[[7],[3,'generatingImg']],[1,'-2000px'],[1,'0']]])
Z([3,'background'])
Z([3,'position: absolute;top: -2000px'])
Z([3,'2d'])
Z([3,'my-canvas'])
Z([a,[3,'position: absolute;top: -2000px;width: '],[[7],[3,'screenWidth']],[3,'px;height: '],[[7],[3,'screenHeight']],[3,'px']])
Z(z[7])
Z([[7],[3,'shareImgUrl']])
Z(z[2])
Z([3,'share-image'])
Z(z[11])
Z([a,[3,'width: '],[[2,'*'],[[7],[3,'screenWidth']],[1,0.63]],[3,'px !important;height: '],[[2,'*'],[[7],[3,'screenHeight']],[1,0.63]],[3,'px !important']])
Z(z[11])
Z([3,'saveShareImg'])
Z([3,'share-button'])
Z([3,'保存图片'])
Z([[2,'==='],[[7],[3,'showFlag']],[1,1]])
Z([3,'bottom-button-wrapper'])
Z(z[2])
Z([3,'bottom-logo-wrapper'])
Z([a,[3,'justify-content: '],[[2,'?:'],[[6],[[7],[3,'performance']],[3,'posterUrl']],[1,'space-between'],[1,'center']]])
Z([3,'shareToFriend'])
Z([3,'logo'])
Z([3,'shareBtn'])
Z([3,'share'])
Z([3,'https://p1.meituan.net/moviesh/79e181bd2ea344f13e05d5d8b3034e577352.png'])
Z([3,'推荐给好友'])
Z([[6],[[7],[3,'performance']],[3,'posterUrl']])
Z([3,'startDraw'])
Z(z[26])
Z([3,'https://p1.meituan.net/moviesh/af9a20a1a2c75d2ace3d3fe534da6f027851.png'])
Z([3,'保存图片分享'])
Z(z[1])
Z([3,'cancel-button'])
Z([3,'取消'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_58=true;
var x=['./pages/show/detail/components/share-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_58_1()
var oXLB=_v()
_(r,oXLB)
if(_oz(z,0,e,s,gg)){oXLB.wxVkey=1
var cYLB=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2,'style',3],[],e,s,gg)
var t3LB=_mz(z,'canvas',['id',5,'style',1,'type',2],[],e,s,gg)
_(cYLB,t3LB)
var e4LB=_mz(z,'canvas',['id',8,'style',1,'type',2],[],e,s,gg)
_(cYLB,e4LB)
var oZLB=_v()
_(cYLB,oZLB)
if(_oz(z,11,e,s,gg)){oZLB.wxVkey=1
var b5LB=_mz(z,'image',['catchtap',12,'class',1,'src',2,'style',3],[],e,s,gg)
_(oZLB,b5LB)
}
var l1LB=_v()
_(cYLB,l1LB)
if(_oz(z,16,e,s,gg)){l1LB.wxVkey=1
var o6LB=_mz(z,'text',['catchtap',17,'class',1],[],e,s,gg)
var x7LB=_oz(z,19,e,s,gg)
_(o6LB,x7LB)
_(l1LB,o6LB)
}
var a2LB=_v()
_(cYLB,a2LB)
if(_oz(z,20,e,s,gg)){a2LB.wxVkey=1
var o8LB=_n('view')
_rz(z,o8LB,'class',21,e,s,gg)
var f9LB=_mz(z,'view',['catchtap',22,'class',1,'style',2],[],e,s,gg)
var hAMB=_mz(z,'button',['catchtap',25,'class',1,'data-name',2,'openType',3],[],e,s,gg)
var oBMB=_n('image')
_rz(z,oBMB,'src',29,e,s,gg)
_(hAMB,oBMB)
var cCMB=_n('text')
var oDMB=_oz(z,30,e,s,gg)
_(cCMB,oDMB)
_(hAMB,cCMB)
_(f9LB,hAMB)
var c0LB=_v()
_(f9LB,c0LB)
if(_oz(z,31,e,s,gg)){c0LB.wxVkey=1
var lEMB=_mz(z,'view',['catchtap',32,'class',1],[],e,s,gg)
var aFMB=_n('image')
_rz(z,aFMB,'src',34,e,s,gg)
_(lEMB,aFMB)
var tGMB=_n('text')
var eHMB=_oz(z,35,e,s,gg)
_(tGMB,eHMB)
_(lEMB,tGMB)
_(c0LB,lEMB)
}
c0LB.wxXCkey=1
_(o8LB,f9LB)
var bIMB=_mz(z,'view',['catchtap',36,'class',1],[],e,s,gg)
var oJMB=_oz(z,38,e,s,gg)
_(bIMB,oJMB)
_(o8LB,bIMB)
_(a2LB,o8LB)
}
oZLB.wxXCkey=1
l1LB.wxXCkey=1
a2LB.wxXCkey=1
_(oXLB,cYLB)
}
oXLB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/share-modal/index.wxml'] = [$gwx16_XC_58, './pages/show/detail/components/share-modal/index.wxml'];else __wxAppCode__['pages/show/detail/components/share-modal/index.wxml'] = $gwx16_XC_58( './pages/show/detail/components/share-modal/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/share-modal/index.wxss'] = setCssToHead([".",[1],"share-modal{background:rgba(0,0,0,.5);display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;-webkit-justify-content:center;justify-content:center;position:fixed;top:0;width:100%;z-index:1000}\n.",[1],"share-modal .",[1],"share-button{background:#f03d37;color:#fff;height:",[0,88],";line-height:",[0,88],";margin-left:",[0,96],";margin-top:",[0,40],";text-align:center;width:",[0,560],";z-index:100000}\n.",[1],"share-modal .",[1],"share-image{left:",[0,136],";position:relative}\n.",[1],"share-modal .",[1],"bottom-button-wrapper{bottom:0;height:",[0,380],";position:fixed;width:100%}\n.",[1],"share-modal .",[1],"cancel-button{background:#fff;color:#333;height:",[0,100],";line-height:",[0,100],";text-align:center;width:100%}\n.",[1],"share-modal .",[1],"bottom-logo-wrapper{-webkit-align-items:center;align-items:center;background:#f5f5f5;border-radius:",[0,10]," ",[0,10]," 0 0;display:-webkit-flex;display:flex;height:",[0,280],";-webkit-justify-content:space-between;justify-content:space-between;padding:0 ",[0,140],"}\n.",[1],"share-modal .",[1],"bottom-logo-wrapper wx-image{height:",[0,120],";width:",[0,120],"}\n.",[1],"share-modal .",[1],"bottom-logo-wrapper .",[1],"logo{-webkit-align-items:center;align-items:center;background:0 0!important;background-color:initial!important;color:#666!important;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:12px;-webkit-justify-content:center;justify-content:center;line-height:",[0,30],";margin:0;padding:0}\n.",[1],"share-modal .",[1],"bottom-logo-wrapper .",[1],"logo wx-text{padding-top:",[0,16],"}\n.",[1],"share-modal .",[1],"bottom-logo-wrapper .",[1],"logo:after{border:none}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/share-modal/index.wxss:1:1392)",{path:"./pages/show/detail/components/share-modal/index.wxss"});
}$gwx16_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_59 || [];
function gz$gwx16_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeModal'])
Z([3,'noop'])
Z([3,'schedule-modal'])
Z(z[1])
Z([3,'schedule'])
Z([3,'dates-selection'])
Z([3,'title'])
Z([3,'选择场次'])
Z(z[0])
Z([3,'cancel'])
Z([3,'取消'])
Z([3,'dates-list-scroll-container'])
Z([1,true])
Z([1,false])
Z([3,'dates-list'])
Z([3,'date'])
Z([[7],[3,'dateList']])
Z([3,'dateStr'])
Z([3,'pickDate'])
Z([a,[3,'date-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'date']],[3,'dateStr']],[[7],[3,'selectedDate']]],[1,'selected'],[1,'']],[3,' '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'date']],[3,'hasShowList']]],[1,'noSession'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'date']],[3,'dateStr']],[[7],[3,'selectedDate']]])
Z([[6],[[7],[3,'date']],[3,'dateStr']])
Z([3,'day'])
Z([a,[[6],[[7],[3,'date']],[3,'weekDayStr']]])
Z(z[15])
Z([a,[[6],[[7],[3,'date']],[3,'dayStr']]])
Z([[6],[[7],[3,'date']],[3,'hasDiscount']])
Z([3,'discount-txt'])
Z([3,'惠'])
Z([3,'date-indicator'])
Z([a,[3,'left: '],[[2,'+'],[[2,'*'],[[7],[3,'activeDateIndex']],[1,112]],[1,40]],[3,'rpx']])
Z([a,[3,'session-selection '],[[2,'?:'],[[2,'!'],[[2,'!'],[[7],[3,'selectedShow']]]],[1,'has-selected-session'],[1,'']]])
Z(z[12])
Z([[6],[[7],[3,'selectedDayShowList']],[3,'length']])
Z([3,'session-list-container'])
Z([3,'session'])
Z([[7],[3,'selectedDayShowList']])
Z([3,'showId'])
Z([3,'pickSession'])
Z([a,[3,'session-item '],[[2,'?:'],[[2,'&&'],[[7],[3,'selectedShow']],[[2,'==='],[[6],[[7],[3,'selectedShow']],[3,'showId']],[[6],[[7],[3,'session']],[3,'showId']]]],[1,'selected'],[1,'']],z[19][3],[[2,'?:'],[[6],[[7],[3,'session']],[3,'disabled']],[1,'disable'],[1,'']]])
Z([[6],[[7],[3,'session']],[3,'showId']])
Z([3,'session-info'])
Z([3,'time-and-sale'])
Z([a,[[6],[[7],[3,'session']],[3,'displayShowTime']]])
Z([[6],[[7],[3,'session']],[3,'hasDiscount']])
Z([3,'tag'])
Z([3,'折扣'])
Z([[6],[[7],[3,'session']],[3,'joinStatusDesc']])
Z([3,'join-status'])
Z(z[47])
Z([[6],[[7],[3,'session']],[3,'sellTicket']])
Z([3,'session-price'])
Z([3,'price'])
Z([a,[3,'¥'],[[6],[[6],[[7],[3,'session']],[3,'sellTicket']],[3,'sellPrice']],[3,'/人']])
Z([[6],[[6],[[7],[3,'session']],[3,'sellTicket']],[3,'hasDiscount']])
Z([3,'discount'])
Z([a,z[53][1],[[6],[[6],[[7],[3,'session']],[3,'sellTicket']],[3,'ticketPrice']],z[53][3]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isShowListLoading']]],[[2,'!'],[[6],[[7],[3,'selectedDayShowList']],[3,'length']]]])
Z([3,'no-session'])
Z([3,'nothing'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1642749948050-nothing.png'])
Z([3,'nothing-tip'])
Z([3,'今天没有场次'])
Z([3,'看看别的日期吧'])
Z([3,'action-area'])
Z([[7],[3,'selectedShow']])
Z([3,'hasSelected'])
Z([3,'selected-session-time'])
Z([3,'已选：'])
Z([3,'time-span'])
Z([a,[[6],[[7],[3,'selectedShow']],[3,'displayFullShowTime']]])
Z([[6],[[7],[3,'selectedShow']],[3,'remainingStockStr']])
Z([3,'inventory-info'])
Z([a,[[6],[[7],[3,'selectedShow']],[3,'remainingStockStr']]])
Z([3,'goBuyPages'])
Z([3,'next-step'])
Z([3,'下一步，选择人数'])
Z([[2,'&&'],[[7],[3,'selectedDayShowList']],[[2,'>'],[[6],[[7],[3,'selectedDayShowList']],[3,'length']],[1,0]]])
Z([3,'noSelected'])
Z([3,'请选择场次'])
Z([3,'nothing-btn-disabled'])
Z([a,[[2,'?:'],[[7],[3,'isShowListLoading']],[1,'加载中...'],[1,'本日期没有场次']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_59=true;
var x=['./pages/show/detail/components/show-list-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_59_1()
var oLMB=_mz(z,'view',['bindtap',0,'catchtouchmove',1,'class',1],[],e,s,gg)
var fMMB=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var cNMB=_n('view')
_rz(z,cNMB,'class',5,e,s,gg)
var hOMB=_n('view')
_rz(z,hOMB,'class',6,e,s,gg)
var oPMB=_oz(z,7,e,s,gg)
_(hOMB,oPMB)
var cQMB=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
var oRMB=_oz(z,10,e,s,gg)
_(cQMB,oRMB)
_(hOMB,cQMB)
_(cNMB,hOMB)
var lSMB=_mz(z,'scroll-view',['scrollX',-1,'class',11,'enhanced',1,'showScrollbar',2],[],e,s,gg)
var aTMB=_n('view')
_rz(z,aTMB,'class',14,e,s,gg)
var tUMB=_v()
_(aTMB,tUMB)
var eVMB=function(oXMB,bWMB,xYMB,gg){
var f1MB=_mz(z,'view',['bindtap',18,'class',1,'data-active',2,'data-id',3],[],oXMB,bWMB,gg)
var c2MB=_n('text')
_rz(z,c2MB,'class',22,oXMB,bWMB,gg)
var h3MB=_oz(z,23,oXMB,bWMB,gg)
_(c2MB,h3MB)
_(f1MB,c2MB)
var o4MB=_n('view')
_rz(z,o4MB,'class',24,oXMB,bWMB,gg)
var o6MB=_oz(z,25,oXMB,bWMB,gg)
_(o4MB,o6MB)
var c5MB=_v()
_(o4MB,c5MB)
if(_oz(z,26,oXMB,bWMB,gg)){c5MB.wxVkey=1
var l7MB=_n('text')
_rz(z,l7MB,'class',27,oXMB,bWMB,gg)
var a8MB=_oz(z,28,oXMB,bWMB,gg)
_(l7MB,a8MB)
_(c5MB,l7MB)
}
c5MB.wxXCkey=1
_(f1MB,o4MB)
_(xYMB,f1MB)
return xYMB
}
tUMB.wxXCkey=2
_2z(z,16,eVMB,e,s,gg,tUMB,'date','index','dateStr')
var t9MB=_mz(z,'view',['class',29,'style',1],[],e,s,gg)
_(aTMB,t9MB)
_(lSMB,aTMB)
_(cNMB,lSMB)
_(fMMB,cNMB)
var e0MB=_mz(z,'scroll-view',['scrollY',-1,'class',31,'enhanced',1],[],e,s,gg)
var bANB=_v()
_(e0MB,bANB)
if(_oz(z,33,e,s,gg)){bANB.wxVkey=1
var xCNB=_n('view')
_rz(z,xCNB,'class',34,e,s,gg)
var oDNB=_v()
_(xCNB,oDNB)
var fENB=function(hGNB,cFNB,oHNB,gg){
var oJNB=_mz(z,'view',['bindtap',38,'class',1,'data-id',2],[],hGNB,cFNB,gg)
var aLNB=_n('view')
_rz(z,aLNB,'class',41,hGNB,cFNB,gg)
var eNNB=_n('view')
_rz(z,eNNB,'class',42,hGNB,cFNB,gg)
var oPNB=_oz(z,43,hGNB,cFNB,gg)
_(eNNB,oPNB)
var bONB=_v()
_(eNNB,bONB)
if(_oz(z,44,hGNB,cFNB,gg)){bONB.wxVkey=1
var xQNB=_n('text')
_rz(z,xQNB,'class',45,hGNB,cFNB,gg)
var oRNB=_oz(z,46,hGNB,cFNB,gg)
_(xQNB,oRNB)
_(bONB,xQNB)
}
bONB.wxXCkey=1
_(aLNB,eNNB)
var tMNB=_v()
_(aLNB,tMNB)
if(_oz(z,47,hGNB,cFNB,gg)){tMNB.wxVkey=1
var fSNB=_mz(z,'rich-text',['class',48,'nodes',1],[],hGNB,cFNB,gg)
_(tMNB,fSNB)
}
tMNB.wxXCkey=1
_(oJNB,aLNB)
var lKNB=_v()
_(oJNB,lKNB)
if(_oz(z,50,hGNB,cFNB,gg)){lKNB.wxVkey=1
var cTNB=_n('view')
_rz(z,cTNB,'class',51,hGNB,cFNB,gg)
var oVNB=_n('view')
_rz(z,oVNB,'class',52,hGNB,cFNB,gg)
var cWNB=_oz(z,53,hGNB,cFNB,gg)
_(oVNB,cWNB)
_(cTNB,oVNB)
var hUNB=_v()
_(cTNB,hUNB)
if(_oz(z,54,hGNB,cFNB,gg)){hUNB.wxVkey=1
var oXNB=_n('view')
_rz(z,oXNB,'class',55,hGNB,cFNB,gg)
var lYNB=_oz(z,56,hGNB,cFNB,gg)
_(oXNB,lYNB)
_(hUNB,oXNB)
}
hUNB.wxXCkey=1
_(lKNB,cTNB)
}
lKNB.wxXCkey=1
_(oHNB,oJNB)
return oHNB
}
oDNB.wxXCkey=2
_2z(z,36,fENB,e,s,gg,oDNB,'session','index','showId')
_(bANB,xCNB)
}
var oBNB=_v()
_(e0MB,oBNB)
if(_oz(z,57,e,s,gg)){oBNB.wxVkey=1
var aZNB=_n('view')
_rz(z,aZNB,'class',58,e,s,gg)
var t1NB=_mz(z,'image',['class',59,'src',1],[],e,s,gg)
_(aZNB,t1NB)
var e2NB=_n('view')
_rz(z,e2NB,'class',61,e,s,gg)
var b3NB=_oz(z,62,e,s,gg)
_(e2NB,b3NB)
var o4NB=_n('br')
_(e2NB,o4NB)
var x5NB=_oz(z,63,e,s,gg)
_(e2NB,x5NB)
_(aZNB,e2NB)
_(oBNB,aZNB)
}
bANB.wxXCkey=1
oBNB.wxXCkey=1
_(fMMB,e0MB)
var o6NB=_n('view')
_rz(z,o6NB,'class',64,e,s,gg)
var f7NB=_v()
_(o6NB,f7NB)
if(_oz(z,65,e,s,gg)){f7NB.wxVkey=1
var c8NB=_n('view')
_rz(z,c8NB,'class',66,e,s,gg)
var h9NB=_n('view')
_rz(z,h9NB,'class',67,e,s,gg)
var cAOB=_n('text')
var oBOB=_oz(z,68,e,s,gg)
_(cAOB,oBOB)
_(h9NB,cAOB)
var lCOB=_n('text')
_rz(z,lCOB,'class',69,e,s,gg)
var aDOB=_oz(z,70,e,s,gg)
_(lCOB,aDOB)
_(h9NB,lCOB)
var o0NB=_v()
_(h9NB,o0NB)
if(_oz(z,71,e,s,gg)){o0NB.wxVkey=1
var tEOB=_n('text')
_rz(z,tEOB,'class',72,e,s,gg)
var eFOB=_oz(z,73,e,s,gg)
_(tEOB,eFOB)
_(o0NB,tEOB)
}
o0NB.wxXCkey=1
_(c8NB,h9NB)
var bGOB=_mz(z,'view',['bindtap',74,'class',1],[],e,s,gg)
var oHOB=_oz(z,76,e,s,gg)
_(bGOB,oHOB)
_(c8NB,bGOB)
_(f7NB,c8NB)
}
else if(_oz(z,77,e,s,gg)){f7NB.wxVkey=2
var xIOB=_n('view')
_rz(z,xIOB,'class',78,e,s,gg)
var oJOB=_oz(z,79,e,s,gg)
_(xIOB,oJOB)
_(f7NB,xIOB)
}
else{f7NB.wxVkey=3
var fKOB=_n('view')
_rz(z,fKOB,'class',80,e,s,gg)
var cLOB=_oz(z,81,e,s,gg)
_(fKOB,cLOB)
_(f7NB,fKOB)
}
f7NB.wxXCkey=1
_(fMMB,o6NB)
_(oLMB,fMMB)
_(r,oLMB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/show-list-modal/index.wxml'] = [$gwx16_XC_59, './pages/show/detail/components/show-list-modal/index.wxml'];else __wxAppCode__['pages/show/detail/components/show-list-modal/index.wxml'] = $gwx16_XC_59( './pages/show/detail/components/show-list-modal/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/show-list-modal/index.wxss'] = setCssToHead([".",[1],"schedule-modal{background:rgba(0,0,0,.4);bottom:0;left:0;position:fixed;right:0;text-align:center;top:0;touch-action:none;z-index:1000}\n.",[1],"schedule-modal .",[1],"schedule{background:#f0f0f0;border-radius:",[0,24]," ",[0,24]," 0 0;bottom:0;box-sizing:border-box;color:#666;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:",[0,32],";-webkit-justify-content:space-between;justify-content:space-between;left:0;overflow:hidden;position:fixed;right:0;z-index:150}\n.",[1],"schedule-modal .",[1],"dates-selection{background:#fff;box-shadow:0 ",[0,4]," ",[0,48]," 0 rgba(0,0,0,.07);-webkit-flex-shrink:0;flex-shrink:0;height:",[0,216],";z-index:160}\n.",[1],"schedule-modal .",[1],"dates-selection .",[1],"title{color:#333;font-family:PingFangSC-Semibold;font-size:",[0,34],";font-weight:bolder;height:",[0,100],";line-height:",[0,100],";margin-bottom:",[0,20],";position:relative;text-align:center;width:100%}\n.",[1],"schedule-modal .",[1],"dates-selection .",[1],"title .",[1],"cancel{background:0 0;border:none;color:#999;font-family:PingFangSC-Regular;font-size:",[0,26],";height:",[0,100],";position:absolute;right:",[0,40],";text-align:right;top:0}\n.",[1],"schedule-modal .",[1],"dates-selection .",[1],"dates-list-scroll-container{box-sizing:border-box;overflow-x:scroll;padding-left:",[0,30],"}\n.",[1],"schedule-modal .",[1],"dates-selection .",[1],"dates-list-scroll-container::-webkit-scrollbar{display:none;height:0;width:0}\n.",[1],"schedule-modal .",[1],"dates-selection .",[1],"dates-list-scroll-container .",[1],"dates-list{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;position:relative}\n.",[1],"schedule-modal .",[1],"dates-selection .",[1],"dates-list-scroll-container .",[1],"dates-list .",[1],"date-item{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,96],";width:",[0,112],"}\n.",[1],"schedule-modal .",[1],"dates-selection .",[1],"dates-list-scroll-container .",[1],"dates-list .",[1],"date-item.",[1],"noSession .",[1],"date,.",[1],"schedule-modal .",[1],"dates-selection .",[1],"dates-list-scroll-container .",[1],"dates-list .",[1],"date-item.",[1],"noSession .",[1],"day{color:#ccc}\n.",[1],"schedule-modal .",[1],"dates-selection .",[1],"dates-list-scroll-container .",[1],"dates-list .",[1],"date-item.",[1],"selected .",[1],"date,.",[1],"schedule-modal .",[1],"dates-selection .",[1],"dates-list-scroll-container .",[1],"dates-list .",[1],"date-item.",[1],"selected .",[1],"day{color:#f03d37!important}\n.",[1],"schedule-modal .",[1],"dates-selection .",[1],"dates-list-scroll-container .",[1],"dates-list .",[1],"date-item .",[1],"day{color:#3e3e3e;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:bolder;height:",[0,40],";text-align:center}\n.",[1],"schedule-modal .",[1],"dates-selection .",[1],"dates-list-scroll-container .",[1],"dates-list .",[1],"date-item .",[1],"date{color:#999;font-family:PingFangSC-Regular;font-size:",[0,20],"}\n.",[1],"schedule-modal .",[1],"dates-selection .",[1],"dates-list-scroll-container .",[1],"dates-list .",[1],"date-item .",[1],"discount-txt{color:#f03d37!important;margin-left:",[0,4],"}\n.",[1],"schedule-modal .",[1],"dates-selection .",[1],"dates-list-scroll-container .",[1],"dates-list .",[1],"date-indicator{background:#f44;border-radius:",[0,8],";bottom:",[0,2],";height:",[0,6],";position:absolute;transition:left .1s ease-in-out;width:",[0,32],"}\n.",[1],"schedule-modal .",[1],"session-selection{background:#f5f5f5;box-sizing:border-box;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,732],"}\n.",[1],"schedule-modal .",[1],"session-selection.",[1],"has-selected-session{padding-bottom:",[0,100],"}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"session-list-container{box-sizing:border-box;max-height:100%;padding:",[0,40]," ",[0,30]," 0}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"session-list-container .",[1],"session-item{background:#fff;border:",[0,2]," solid #e2e2e2;border-radius:",[0,16],";box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,132],";-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:",[0,24],";padding:0 ",[0,30],";position:relative}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"session-list-container .",[1],"session-item.",[1],"selected{background:#fff;border:",[0,2]," solid rgba(255,68,68,.4);box-shadow:0 ",[0,12]," ",[0,16]," ",[0,-32]," #f44,0 ",[0,12]," ",[0,32]," ",[0,-24]," rgba(255,0,0,.12),0 0 ",[0,64]," ",[0,-12]," rgba(255,0,4,.15)}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"session-list-container .",[1],"session-item.",[1],"selected::before{background:url(https://obj.pipi.cn/festatic/common/media/1645168353699-check-gou-3x.png)50%/100% 100% no-repeat;content:\x22\x22;height:",[0,44],";left:0;position:absolute;top:0;width:",[0,46],"}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"session-list-container .",[1],"session-item.",[1],"disable{background:#eee}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"session-list-container .",[1],"session-item.",[1],"disable .",[1],"price{color:#bbb!important}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"session-list-container .",[1],"session-item.",[1],"disable .",[1],"time-and-sale{color:#999!important}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"session-list-container .",[1],"session-item .",[1],"session-info,.",[1],"schedule-modal .",[1],"session-selection .",[1],"session-list-container .",[1],"session-item .",[1],"session-price{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;text-align:left}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"session-list-container .",[1],"session-item .",[1],"session-info .",[1],"time-and-sale{-webkit-align-items:center;align-items:center;color:#333;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:bolder}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"session-list-container .",[1],"session-item .",[1],"session-info .",[1],"time-and-sale .",[1],"tag{-webkit-align-items:center;align-items:center;border:",[0,1]," solid #f44;border-radius:",[0,8],";color:#f44;display:-webkit-inline-flex;display:inline-flex;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;margin-left:",[0,12],";padding:",[0,2]," ",[0,8],";text-align:center}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"session-list-container .",[1],"session-item .",[1],"session-info .",[1],"join-status{color:#999;font-family:PingFangSC-Regular;font-size:",[0,24],";margin-top:",[0,8],"}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"session-list-container .",[1],"session-item .",[1],"session-price{text-align:right}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"session-list-container .",[1],"session-item .",[1],"session-price .",[1],"price{color:#f03d37;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:bolder}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"session-list-container .",[1],"session-item .",[1],"session-price .",[1],"discount{color:#bbb;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;text-decoration:line-through}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"session-list-container .",[1],"session-item .",[1],"session-price .",[1],"benefit{color:#f03d37;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;text-align:right}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"no-session{margin-top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"no-session .",[1],"nothing{display:block;height:",[0,344],";margin:0 auto;width:",[0,344],"}\n.",[1],"schedule-modal .",[1],"session-selection .",[1],"no-session .",[1],"nothing-tip{color:#aaa;font-family:PingFangSC-Semibold;font-size:",[0,36],";font-weight:700;line-height:",[0,50],";text-align:center}\n.",[1],"schedule-modal .",[1],"action-area{background:#fff;box-shadow:0 ",[0,-4]," ",[0,48]," 0 rgba(0,0,0,.06);box-sizing:border-box;padding:0 ",[0,40]," env(safe-area-inset-bottom);position:relative;text-align:center}\n@supports not (constant(safe-area-inset-bottom)){.",[1],"schedule-modal .",[1],"action-area{padding-bottom:",[0,68],"}\n}.",[1],"schedule-modal .",[1],"action-area .",[1],"hasSelected{width:100%}\n.",[1],"schedule-modal .",[1],"action-area .",[1],"hasSelected .",[1],"selected-session-time{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,24]," ",[0,24]," 0 0;color:#999;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:bolder;height:",[0,100],";left:0;padding:0 ",[0,40],";position:absolute;right:0;top:",[0,-100],"}\n.",[1],"schedule-modal .",[1],"action-area .",[1],"hasSelected .",[1],"selected-session-time .",[1],"time-span{color:#333}\n.",[1],"schedule-modal .",[1],"action-area .",[1],"hasSelected .",[1],"selected-session-time .",[1],"inventory-info{color:#ff913d;font-family:PingFangSC-Regular;font-size:",[0,26],";margin-left:",[0,16],"}\n.",[1],"schedule-modal .",[1],"action-area .",[1],"hasSelected .",[1],"next-step{background-image:linear-gradient(90deg,#ff6e5d,#ff3232);border-radius:",[0,50],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:bolder;height:",[0,80],";line-height:",[0,80],";margin:",[0,16]," auto;text-align:center}\n.",[1],"schedule-modal .",[1],"action-area .",[1],"noSelected,.",[1],"schedule-modal .",[1],"action-area .",[1],"nothing-btn-disabled{background:#d9d9d9;border-radius:",[0,50],";color:#fff;height:",[0,80],";line-height:",[0,80],";margin:",[0,16]," auto;width:",[0,670],"}\n",],undefined,{path:"./pages/show/detail/components/show-list-modal/index.wxss"});
}$gwx16_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_60 || [];
function gz$gwx16_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'postComment'])
Z([3,'post-comment'])
Z([3,'tip'])
Z([3,'已看过？记录此刻感受'])
Z([3,'triangle'])
Z([3,'stars flex-align'])
Z([3,'star'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/comments/white-star.png'])
Z(z[6])
Z(z[7])
Z(z[6])
Z(z[7])
Z(z[6])
Z(z[7])
Z(z[6])
Z(z[7])
Z([3,'more-icon'])
Z([3,'icon'])
Z([3,'https://obj.pipi.cn/festatic/common/image/7f68678367fdf677837c3df96b93d9b1.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_60=true;
var x=['./pages/show/detail/components/tip-to-comment/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_60_1()
var oNOB=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var cOOB=_n('view')
_rz(z,cOOB,'class',2,e,s,gg)
var oPOB=_oz(z,3,e,s,gg)
_(cOOB,oPOB)
_(oNOB,cOOB)
var lQOB=_n('view')
_rz(z,lQOB,'class',4,e,s,gg)
_(oNOB,lQOB)
var aROB=_n('view')
_rz(z,aROB,'class',5,e,s,gg)
var tSOB=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(aROB,tSOB)
var eTOB=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
_(aROB,eTOB)
var bUOB=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(aROB,bUOB)
var oVOB=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(aROB,oVOB)
var xWOB=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(aROB,xWOB)
_(oNOB,aROB)
var oXOB=_n('view')
_rz(z,oXOB,'class',16,e,s,gg)
var fYOB=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(oXOB,fYOB)
_(oNOB,oXOB)
_(r,oNOB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/tip-to-comment/index.wxml'] = [$gwx16_XC_60, './pages/show/detail/components/tip-to-comment/index.wxml'];else __wxAppCode__['pages/show/detail/components/tip-to-comment/index.wxml'] = $gwx16_XC_60( './pages/show/detail/components/tip-to-comment/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/tip-to-comment/index.wxss'] = setCssToHead([".",[1],"post-comment{background:rgba(212,219,255,.31);border-radius:",[0,24],";height:",[0,80],";margin-top:",[0,20],";position:relative;width:",[0,670],"}\n.",[1],"post-comment,.",[1],"post-comment .",[1],"flex-align{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"post-comment .",[1],"tip{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;margin-left:",[0,126],";opacity:.6;text-align:center}\n.",[1],"post-comment .",[1],"stars{margin-left:",[0,18],"}\n.",[1],"post-comment .",[1],"stars .",[1],"star{height:",[0,28],";width:",[0,28],"}\n.",[1],"post-comment .",[1],"triangle{border:",[0,8]," solid transparent;border-bottom-color:rgba(212,219,255,.31);height:0;position:absolute;right:",[0,151.4],";top:",[0,-16],";width:0}\n.",[1],"post-comment .",[1],"more-icon{height:",[0,24],";position:absolute;right:",[0,18],";top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,16],"}\n.",[1],"post-comment .",[1],"more-icon .",[1],"icon{height:",[0,24],";width:",[0,16],"}\n",],undefined,{path:"./pages/show/detail/components/tip-to-comment/index.wxss"});
}$gwx16_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_61 || [];
function gz$gwx16_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bar'])
Z([3,'handleMapTap'])
Z([3,'bar-text'])
Z([3,'bar-text-showtime'])
Z([a,[[7],[3,'showTime']]])
Z([3,'bar-text-venue'])
Z([a,[[2,'+'],[[2,'?:'],[[7],[3,'city']],[[2,'+'],[[7],[3,'city']],[1,' ']],[1,'']],[[7],[3,'name']]]])
Z([3,'handleGuideTap'])
Z([3,'bar-journey'])
Z([3,'bar-journey-img'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/location@3x.png'])
Z([[7],[3,'guide']])
Z([3,'bar-journey-text'])
Z([3,'出行攻略'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_61=true;
var x=['./pages/show/detail/components/venue-address/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_61_1()
var h1OB=_n('view')
_rz(z,h1OB,'class',0,e,s,gg)
var o2OB=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var c3OB=_n('view')
_rz(z,c3OB,'class',3,e,s,gg)
var o4OB=_oz(z,4,e,s,gg)
_(c3OB,o4OB)
_(o2OB,c3OB)
var l5OB=_n('view')
_rz(z,l5OB,'class',5,e,s,gg)
var a6OB=_oz(z,6,e,s,gg)
_(l5OB,a6OB)
_(o2OB,l5OB)
_(h1OB,o2OB)
var t7OB=_mz(z,'view',['bind:tap',7,'class',1],[],e,s,gg)
var b9OB=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(t7OB,b9OB)
var e8OB=_v()
_(t7OB,e8OB)
if(_oz(z,11,e,s,gg)){e8OB.wxVkey=1
var o0OB=_n('text')
_rz(z,o0OB,'class',12,e,s,gg)
var xAPB=_oz(z,13,e,s,gg)
_(o0OB,xAPB)
_(e8OB,o0OB)
}
e8OB.wxXCkey=1
_(h1OB,t7OB)
_(r,h1OB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/venue-address/index.wxml'] = [$gwx16_XC_61, './pages/show/detail/components/venue-address/index.wxml'];else __wxAppCode__['pages/show/detail/components/venue-address/index.wxml'] = $gwx16_XC_61( './pages/show/detail/components/venue-address/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/venue-address/index.wxss'] = setCssToHead([".",[1],"bar{-webkit-align-items:center;align-items:center;background-image:linear-gradient(270deg,rgba(28,27,54,.73),rgba(21,22,51,.73));border-radius:",[0,16],";color:#fff;display:-webkit-flex;display:flex;font-weight:400;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,26]," ",[0,16]," ",[0,26]," ",[0,24],"}\n.",[1],"bar-text{-webkit-flex-basis:",[0,500],";flex-basis:",[0,500],"}\n.",[1],"bar-text-showtime{word-wrap:break-word;font-family:DIN-Regular,DINAlternate-Bold;margin-bottom:",[0,6],"}\n.",[1],"bar-text-showtime,.",[1],"bar-text-venue{font-size:",[0,26],";height:",[0,36],";line-height:",[0,36],"}\n.",[1],"bar-text-venue{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,500],"}\n.",[1],"bar-text-venue.",[1],"full{width:",[0,660],"!important}\n.",[1],"bar-journey{-webkit-flex-basis:",[0,90],";flex-basis:",[0,90],";height:100%;text-align:center}\n.",[1],"bar-journey-img{display:block;height:",[0,48],";margin:0 auto;width:",[0,48],"}\n.",[1],"bar-journey-text{font-family:PingFangSC-Regular;font-size:",[0,20],";height:",[0,48],";line-height:",[0,28],";opacity:.5;width:",[0,48],"}\n",],undefined,{path:"./pages/show/detail/components/venue-address/index.wxss"});
}$gwx16_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_62 || [];
function gz$gwx16_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'formatVideoList']],[3,'length']],[1,0]],[[2,'>'],[[6],[[7],[3,'formatPhotoStageList']],[3,'length']],[1,0]]])
Z([a,[3,'video-list '],[[2,'?:'],[[7],[3,'isGameProject']],[1,'game-project-video-wrapper'],[1,'']]])
Z([a,[3,'video-list-title '],[[2,'?:'],[[7],[3,'isCategory']],[1,'category'],[1,'']]])
Z([3,'video-list-title-text'])
Z([a,[[2,'||'],[[7],[3,'videoStageName']],[1,'精彩现场']]])
Z([[2,'||'],[[7],[3,'photoNum']],[[2,'>'],[[6],[[7],[3,'formatVideoList']],[3,'length']],[1,0]]])
Z([3,'content'])
Z([3,'goToPhoto'])
Z([3,'count'])
Z([3,'查看更多'])
Z([3,'more-arrow'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1645433210025-arrow-right.png'])
Z([3,'toLower'])
Z([3,'video-list-container'])
Z([3,'0'])
Z([3,'video'])
Z([[7],[3,'formatVideoList']])
Z([[7],[3,'index']])
Z([[2,'>'],[[6],[[7],[3,'formatVideoList']],[3,'length']],[1,0]])
Z([3,'goToVideo'])
Z([3,'video-item'])
Z([[6],[[7],[3,'video']],[3,'id']])
Z([a,[3,'video-item-image '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'left-border-radius'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'formatPhotoStageList']],[3,'length']],[1,0]],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'formatVideoList']],[3,'length']],[1,1]]]],[1,'right-border-radius'],[1,'']]])
Z([[6],[[7],[3,'video']],[3,'photoUrl']])
Z([3,'video-item-image-play'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/play@3x.png'])
Z([3,'photo'])
Z([[7],[3,'formatPhotoStageList']])
Z(z[17])
Z([[2,'>'],[[6],[[7],[3,'formatPhotoStageList']],[3,'length']],[1,0]])
Z([3,'goToPreview'])
Z(z[20])
Z(z[17])
Z([a,z[22][1],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'formatVideoList']],[3,'length']],[1,0]],[[2,'==='],[[7],[3,'index']],[1,0]]],[1,'left-border-radius'],[1,'']],z[22][3],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'formatPhotoStageList']],[3,'length']],[1,1]]],[1,'right-border-radius'],[1,'']]])
Z([[6],[[7],[3,'photo']],[3,'photoUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_62=true;
var x=['./pages/show/detail/components/video-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_62_1()
var fCPB=_v()
_(r,fCPB)
if(_oz(z,0,e,s,gg)){fCPB.wxVkey=1
var cDPB=_n('view')
_rz(z,cDPB,'class',1,e,s,gg)
var hEPB=_n('view')
_rz(z,hEPB,'class',2,e,s,gg)
var cGPB=_n('text')
_rz(z,cGPB,'class',3,e,s,gg)
var oHPB=_oz(z,4,e,s,gg)
_(cGPB,oHPB)
_(hEPB,cGPB)
var oFPB=_v()
_(hEPB,oFPB)
if(_oz(z,5,e,s,gg)){oFPB.wxVkey=1
var lIPB=_n('view')
_rz(z,lIPB,'class',6,e,s,gg)
var aJPB=_mz(z,'text',['bindtap',7,'class',1],[],e,s,gg)
var tKPB=_oz(z,9,e,s,gg)
_(aJPB,tKPB)
_(lIPB,aJPB)
var eLPB=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(lIPB,eLPB)
_(oFPB,lIPB)
}
oFPB.wxXCkey=1
_(cDPB,hEPB)
var bMPB=_mz(z,'scroll-view',['scrollX',-1,'bindscrolltolower',12,'class',1,'lowerThreshold',2],[],e,s,gg)
var oNPB=_v()
_(bMPB,oNPB)
var xOPB=function(fQPB,oPPB,cRPB,gg){
var oTPB=_v()
_(cRPB,oTPB)
if(_oz(z,18,fQPB,oPPB,gg)){oTPB.wxVkey=1
var cUPB=_mz(z,'view',['bindtap',19,'class',1,'data-vid',2],[],fQPB,oPPB,gg)
var oVPB=_mz(z,'image',['class',22,'src',1],[],fQPB,oPPB,gg)
var lWPB=_mz(z,'image',['class',24,'src',1],[],fQPB,oPPB,gg)
_(oVPB,lWPB)
_(cUPB,oVPB)
_(oTPB,cUPB)
}
oTPB.wxXCkey=1
return cRPB
}
oNPB.wxXCkey=2
_2z(z,16,xOPB,e,s,gg,oNPB,'video','index','{{index}}')
var aXPB=_v()
_(bMPB,aXPB)
var tYPB=function(b1PB,eZPB,o2PB,gg){
var o4PB=_v()
_(o2PB,o4PB)
if(_oz(z,29,b1PB,eZPB,gg)){o4PB.wxVkey=1
var f5PB=_mz(z,'view',['bindtap',30,'class',1,'data-index',2],[],b1PB,eZPB,gg)
var c6PB=_mz(z,'image',['class',33,'src',1],[],b1PB,eZPB,gg)
_(f5PB,c6PB)
_(o4PB,f5PB)
}
o4PB.wxXCkey=1
return o2PB
}
aXPB.wxXCkey=2
_2z(z,27,tYPB,e,s,gg,aXPB,'photo','index','{{index}}')
_(cDPB,bMPB)
_(fCPB,cDPB)
}
fCPB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/video-list/index.wxml'] = [$gwx16_XC_62, './pages/show/detail/components/video-list/index.wxml'];else __wxAppCode__['pages/show/detail/components/video-list/index.wxml'] = $gwx16_XC_62( './pages/show/detail/components/video-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/video-list/index.wxss'] = setCssToHead([".",[1],"game-project-video-wrapper.",[1],"video-list{background:0 0;margin-top:",[0,42],";padding:0}\n.",[1],"game-project-video-wrapper.",[1],"video-list .",[1],"video-list-title{color:#fff;font-size:",[0,30],";margin-bottom:",[0,24],";padding:0}\n.",[1],"game-project-video-wrapper.",[1],"video-list .",[1],"count{color:#999!important;opacity:1}\n.",[1],"game-project-video-wrapper.",[1],"video-list .",[1],"video-item:first-child{margin-left:0}\n.",[1],"game-project-video-wrapper.",[1],"video-list .",[1],"video-item:last-child{margin-right:0}\n.",[1],"video-list{background:#fff;border-bottom:none;border-top:none;box-sizing:border-box;color:#333;padding-bottom:",[0,20],"}\n.",[1],"video-list-title{-webkit-align-items:center;align-items:center;border:0;box-sizing:border-box;clear:both;display:-webkit-flex;display:flex;font-size:",[0,30],";font-weight:700;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,26]," ",[0,30]," 0}\n.",[1],"video-list-title.",[1],"category{padding-top:",[0,20],"}\n.",[1],"video-list-title.",[1],"category .",[1],"video-list-title-text{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:600}\n.",[1],"video-list-title-text{font-family:PingFangSC-Semibold;font-size:",[0,34],";font-weight:700}\n.",[1],"video-list-title .",[1],"content{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular}\n.",[1],"video-list-title .",[1],"content .",[1],"count{-webkit-align-items:center;align-items:center;color:#4d5578;display:-webkit-inline-flex;display:inline-flex;font-size:",[0,24],";opacity:.7}\n.",[1],"video-list-title .",[1],"content .",[1],"more-arrow{height:",[0,24],";width:",[0,24],"}\n.",[1],"video-list-container{-webkit-flex:1;flex:1;height:",[0,280],";line-height:",[0,280],";margin:",[0,20]," auto;white-space:nowrap;width:100%}\n.",[1],"video-list-container .",[1],"video-item{box-sizing:border-box;display:inline-block;height:",[0,280],";margin-right:",[0,20],";width:",[0,420],"}\n.",[1],"video-list-container .",[1],"video-item:first-child{margin-left:",[0,30],"}\n.",[1],"video-list-container .",[1],"video-item:last-child{margin-right:",[0,30],"}\n.",[1],"video-list-container .",[1],"video-item-image{height:",[0,280],";position:relative;width:",[0,420],"}\n.",[1],"video-list-container .",[1],"video-item-image-play{bottom:0;height:",[0,68],";left:0;margin:auto;overflow:auto;position:absolute;right:0;top:0;width:",[0,68],"}\n.",[1],"left-border-radius{border-bottom-left-radius:",[0,8],";border-top-left-radius:",[0,8],"}\n.",[1],"right-border-radius{border-bottom-right-radius:",[0,8],";border-top-right-radius:",[0,8],"}\n",],undefined,{path:"./pages/show/detail/components/video-list/index.wxss"});
}$gwx16_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_63 || [];
function gz$gwx16_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ontap'])
Z([3,'buy-now'])
Z([[2,'!'],[[6],[[6],[[7],[3,'onSaleTimeInfo']],[3,'onSaleTimeInfo']],[3,'yearText']]])
Z([3,'buy-now-text-container'])
Z([a,[[7],[3,'btnText']]])
Z([[2,'!'],[[2,'!'],[[7],[3,'isAnimated']]]])
Z([3,'buy-text-container-time'])
Z([[7],[3,'animationData']])
Z([3,'transitionEnd'])
Z([3,'buy-text-container-time-text'])
Z([a,z[4][1]])
Z([[7],[3,'showTimeBar']])
Z([3,'buy-text-container-time-time'])
Z([3,'buy-year-month-day'])
Z([a,[[6],[[6],[[7],[3,'onSaleTimeInfo']],[3,'onSaleTimeInfo']],[3,'yearText']],[3,'.'],[[6],[[6],[[7],[3,'onSaleTimeInfo']],[3,'onSaleTimeInfo']],[3,'monthText']],[3,'.'],[[6],[[6],[[7],[3,'onSaleTimeInfo']],[3,'onSaleTimeInfo']],[3,'dayText']]])
Z([3,'buy-hour-minute'])
Z([a,[[6],[[6],[[7],[3,'onSaleTimeInfo']],[3,'onSaleTimeInfo']],[3,'hourText']],[3,':'],[[6],[[6],[[7],[3,'onSaleTimeInfo']],[3,'onSaleTimeInfo']],[3,'minuteText']],[3,'开抢']])
Z(z[6])
Z([3,'buy-text-container-time-text-noanimated'])
Z([a,z[4][1]])
Z(z[12])
Z(z[13])
Z([a,z[14][1],z[14][2],z[14][3],z[14][2],z[14][5]])
Z(z[15])
Z([a,z[16][1],z[16][2],z[16][3],z[16][4]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_63=true;
var x=['./pages/show/detail/components/willsell-noremind-btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_63_1()
var o8PB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var c9PB=_v()
_(o8PB,c9PB)
if(_oz(z,2,e,s,gg)){c9PB.wxVkey=1
var o0PB=_n('view')
_rz(z,o0PB,'class',3,e,s,gg)
var lAQB=_oz(z,4,e,s,gg)
_(o0PB,lAQB)
_(c9PB,o0PB)
}
else if(_oz(z,5,e,s,gg)){c9PB.wxVkey=2
var aBQB=_n('view')
_rz(z,aBQB,'class',6,e,s,gg)
var eDQB=_mz(z,'view',['animation',7,'bind:transitionend',1,'class',2],[],e,s,gg)
var bEQB=_oz(z,10,e,s,gg)
_(eDQB,bEQB)
_(aBQB,eDQB)
var tCQB=_v()
_(aBQB,tCQB)
if(_oz(z,11,e,s,gg)){tCQB.wxVkey=1
var oFQB=_n('view')
_rz(z,oFQB,'class',12,e,s,gg)
var xGQB=_n('view')
_rz(z,xGQB,'class',13,e,s,gg)
var oHQB=_oz(z,14,e,s,gg)
_(xGQB,oHQB)
_(oFQB,xGQB)
var fIQB=_n('view')
_rz(z,fIQB,'class',15,e,s,gg)
var cJQB=_oz(z,16,e,s,gg)
_(fIQB,cJQB)
_(oFQB,fIQB)
_(tCQB,oFQB)
}
tCQB.wxXCkey=1
_(c9PB,aBQB)
}
else{c9PB.wxVkey=3
var hKQB=_n('view')
_rz(z,hKQB,'class',17,e,s,gg)
var oLQB=_n('view')
_rz(z,oLQB,'class',18,e,s,gg)
var cMQB=_oz(z,19,e,s,gg)
_(oLQB,cMQB)
_(hKQB,oLQB)
var oNQB=_n('view')
_rz(z,oNQB,'class',20,e,s,gg)
var lOQB=_n('view')
_rz(z,lOQB,'class',21,e,s,gg)
var aPQB=_oz(z,22,e,s,gg)
_(lOQB,aPQB)
_(oNQB,lOQB)
var tQQB=_n('view')
_rz(z,tQQB,'class',23,e,s,gg)
var eRQB=_oz(z,24,e,s,gg)
_(tQQB,eRQB)
_(oNQB,tQQB)
_(hKQB,oNQB)
_(c9PB,hKQB)
}
c9PB.wxXCkey=1
_(r,o8PB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/willsell-noremind-btn/index.wxml'] = [$gwx16_XC_63, './pages/show/detail/components/willsell-noremind-btn/index.wxml'];else __wxAppCode__['pages/show/detail/components/willsell-noremind-btn/index.wxml'] = $gwx16_XC_63( './pages/show/detail/components/willsell-noremind-btn/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/willsell-noremind-btn/index.wxss'] = setCssToHead([".",[1],"buy-now{background-image:linear-gradient(-137deg,#fa3a3d,#f03d37);color:#fff;font-size:",[0,30],";height:",[0,88],";width:100%}\n.",[1],"buy-now-text-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-weight:500;height:100%;-webkit-justify-content:center;justify-content:center;width:100%}\n.",[1],"buy-text-container-time-text{font-weight:500;position:relative;top:30%}\n.",[1],"buy-text-container-time-text-noanimated{font-weight:500;position:relative;top:16%}\n.",[1],"buy-text-container-time{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;width:100%}\n.",[1],"buy-text-container-time-time{color:#ffd6d6;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:10px;position:relative;top:",[0,14],"}\n.",[1],"buy-hour-minute{margin-left:",[0,16],"}\n",],undefined,{path:"./pages/show/detail/components/willsell-noremind-btn/index.wxss"});
}$gwx16_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_64 || [];
function gz$gwx16_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ontap'])
Z([3,'remind-me-button'])
Z([[2,'!'],[[6],[[6],[[7],[3,'onSaleTimeInfo']],[3,'onSaleTimeInfo']],[3,'yearText']]])
Z([3,'remindme-no-time'])
Z([3,'remindme'])
Z([a,[[7],[3,'btnText']]])
Z([3,'remindyou'])
Z([3,'开抢前第一时间通知您'])
Z([[2,'!'],[[2,'!'],[[7],[3,'isAnimated']]]])
Z([3,'remindme-with-time'])
Z([[7],[3,'animationData']])
Z([3,'transitionEnd'])
Z([3,'remindme-with-time-text'])
Z([a,z[5][1]])
Z([[7],[3,'showTimeBar']])
Z([3,'remindyou-with-time'])
Z([3,'remind-you-year-month-day'])
Z([a,[[6],[[6],[[7],[3,'onSaleTimeInfo']],[3,'onSaleTimeInfo']],[3,'yearText']],[3,'.'],[[6],[[6],[[7],[3,'onSaleTimeInfo']],[3,'onSaleTimeInfo']],[3,'monthText']],[3,'.'],[[6],[[6],[[7],[3,'onSaleTimeInfo']],[3,'onSaleTimeInfo']],[3,'dayText']]])
Z([3,'remind-you-hour-min'])
Z([a,[[6],[[6],[[7],[3,'onSaleTimeInfo']],[3,'onSaleTimeInfo']],[3,'hourText']],[3,':'],[[6],[[6],[[7],[3,'onSaleTimeInfo']],[3,'onSaleTimeInfo']],[3,'minuteText']],[3,'开抢']])
Z(z[9])
Z([3,'remindme-with-time-text-noanimated'])
Z([a,z[5][1]])
Z(z[15])
Z(z[16])
Z([a,z[17][1],z[17][2],z[17][3],z[17][2],z[17][5]])
Z(z[18])
Z([a,z[19][1],z[19][2],z[19][3],z[19][4]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_64=true;
var x=['./pages/show/detail/components/willsell-remind-btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_64_1()
var oTQB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var xUQB=_v()
_(oTQB,xUQB)
if(_oz(z,2,e,s,gg)){xUQB.wxVkey=1
var oVQB=_n('view')
_rz(z,oVQB,'class',3,e,s,gg)
var fWQB=_n('view')
_rz(z,fWQB,'class',4,e,s,gg)
var cXQB=_oz(z,5,e,s,gg)
_(fWQB,cXQB)
_(oVQB,fWQB)
var hYQB=_n('view')
_rz(z,hYQB,'class',6,e,s,gg)
var oZQB=_oz(z,7,e,s,gg)
_(hYQB,oZQB)
_(oVQB,hYQB)
_(xUQB,oVQB)
}
else if(_oz(z,8,e,s,gg)){xUQB.wxVkey=2
var c1QB=_n('view')
_rz(z,c1QB,'class',9,e,s,gg)
var l3QB=_mz(z,'view',['animation',10,'bind:transitionend',1,'class',2],[],e,s,gg)
var a4QB=_oz(z,13,e,s,gg)
_(l3QB,a4QB)
_(c1QB,l3QB)
var o2QB=_v()
_(c1QB,o2QB)
if(_oz(z,14,e,s,gg)){o2QB.wxVkey=1
var t5QB=_n('view')
_rz(z,t5QB,'class',15,e,s,gg)
var e6QB=_n('view')
_rz(z,e6QB,'class',16,e,s,gg)
var b7QB=_oz(z,17,e,s,gg)
_(e6QB,b7QB)
_(t5QB,e6QB)
var o8QB=_n('view')
_rz(z,o8QB,'class',18,e,s,gg)
var x9QB=_oz(z,19,e,s,gg)
_(o8QB,x9QB)
_(t5QB,o8QB)
_(o2QB,t5QB)
}
o2QB.wxXCkey=1
_(xUQB,c1QB)
}
else{xUQB.wxVkey=3
var o0QB=_n('view')
_rz(z,o0QB,'class',20,e,s,gg)
var fARB=_n('view')
_rz(z,fARB,'class',21,e,s,gg)
var cBRB=_oz(z,22,e,s,gg)
_(fARB,cBRB)
_(o0QB,fARB)
var hCRB=_n('view')
_rz(z,hCRB,'class',23,e,s,gg)
var oDRB=_n('view')
_rz(z,oDRB,'class',24,e,s,gg)
var cERB=_oz(z,25,e,s,gg)
_(oDRB,cERB)
_(hCRB,oDRB)
var oFRB=_n('view')
_rz(z,oFRB,'class',26,e,s,gg)
var lGRB=_oz(z,27,e,s,gg)
_(oFRB,lGRB)
_(hCRB,oFRB)
_(o0QB,hCRB)
_(xUQB,o0QB)
}
xUQB.wxXCkey=1
_(r,oTQB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/willsell-remind-btn/index.wxml'] = [$gwx16_XC_64, './pages/show/detail/components/willsell-remind-btn/index.wxml'];else __wxAppCode__['pages/show/detail/components/willsell-remind-btn/index.wxml'] = $gwx16_XC_64( './pages/show/detail/components/willsell-remind-btn/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/willsell-remind-btn/index.wxss'] = setCssToHead([".",[1],"remind-me-button{background-image:linear-gradient(-137deg,#fa3a3d,#f03d37);height:",[0,88],";width:100%}\n.",[1],"remindme{box-sizing:border-box;color:#fff;font-size:",[0,30],";font-weight:500;padding-top:",[0,12],"}\n.",[1],"remindme,.",[1],"remindyou{text-align:center;width:100%}\n.",[1],"remindyou{color:#ffd6d6;font-size:",[0,20],";margin-top:",[0,8],"}\n.",[1],"remindme-with-time{height:100%;position:relative;width:100%}\n.",[1],"remindme-with-time-text{top:30%}\n.",[1],"remindme-with-time-text,.",[1],"remindme-with-time-text-noanimated{color:#fff;font-size:",[0,30],";font-weight:500;position:absolute;text-align:center;width:100%}\n.",[1],"remindme-with-time-text-noanimated{top:16%}\n.",[1],"remindyou-with-time{color:#ffd6d6;display:-webkit-flex;display:flex;font-size:",[0,20],";-webkit-justify-content:center;justify-content:center;position:absolute;top:",[0,50],";width:100%}\n.",[1],"remind-you-hour-min{margin-left:",[0,10],"}\n",],undefined,{path:"./pages/show/detail/components/willsell-remind-btn/index.wxss"});
}$gwx16_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_65 || [];
function gz$gwx16_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'show-detail-height'])
Z([[7],[3,'navigationBtns']])
Z(z[1])
Z([[7],[3,'customStyle']])
Z([3,'customNavigtaion'])
Z([[7],[3,'navigationBgColor']])
Z([[7],[3,'navigationText']])
Z([[7],[3,'isShowReminderPublicModal']])
Z([3,'width:0;height:0;overflow:hidden'])
Z([3,'make-image-canvas'])
Z([3,'position:absolute; top: -10000px; width:750px;height:1334px'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isGameProject']]],[[7],[3,'showAnchor']]],[[2,'!'],[[7],[3,'showNewPage']]]])
Z([[7],[3,'anchorAnimationData']])
Z([3,'anchor-container'])
Z([[7],[3,'anchorStatus']])
Z([3,'onAnchorClick'])
Z([[7],[3,'selectedAnchor']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'performanceInfo']],[[2,'!'],[[7],[3,'isPageLoading']]]],[[2,'!'],[[7],[3,'isLoadingPageError']]]])
Z([3,'hideCommentInfo'])
Z([3,'new_detail_page'])
Z([3,'scroll-view'])
Z([1,true])
Z([[7],[3,'performanceInfo']])
Z([3,'closeShareModal'])
Z([3,'drawShareModal'])
Z([3,'saveShareImage'])
Z([3,'componentReport'])
Z(z[22])
Z([[6],[[7],[3,'performanceInfo']],[3,'performanceId']])
Z([[7],[3,'showFlag']])
Z([[7],[3,'showNewPage']])
Z([3,'baseInfoCon'])
Z([3,'seatImgStats'])
Z([3,'popupDiscountDetail'])
Z(z[22])
Z([[7],[3,'showCoupon']])
Z([3,'discountInformation'])
Z(z[33])
Z([[7],[3,'promotional']])
Z([3,'buttonReaction'])
Z([[7],[3,'canShowTimeClick']])
Z([[7],[3,'isLogin']])
Z([[7],[3,'performanceDuration']])
Z(z[28])
Z([[6],[[7],[3,'performanceInfo']],[3,'showTimeRange']])
Z([[6],[[7],[3,'performanceInfo']],[3,'address']])
Z([[6],[[7],[3,'performanceInfo']],[3,'cityName']])
Z([[7],[3,'journeyGuide']])
Z([[6],[[7],[3,'performanceInfo']],[3,'lat']])
Z([[6],[[7],[3,'performanceInfo']],[3,'lng']])
Z(z[28])
Z([[6],[[7],[3,'performanceInfo']],[3,'shopName']])
Z([[7],[3,'isShowServiceTitleBar']])
Z([3,'toggleServiceDetailWithStats'])
Z(z[28])
Z([[6],[[7],[3,'performanceInfo']],[3,'serviceTitleList']])
Z([[2,'>'],[[6],[[7],[3,'groupBuyingList']],[3,'length']],[1,0]])
Z([3,'getGroupBuy'])
Z([3,'onCountDownFinish'])
Z([[7],[3,'cityId']])
Z([[7],[3,'groupBuyingList']])
Z([[7],[3,'id']])
Z([[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,2]],[[2,'==='],[[7],[3,'saleStatus']],[1,4]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isFirstBuyFirstGetProject']]],[[2,'&&'],[[2,'==='],[[7],[3,'projectType']],[1,1]],[[2,'==='],[[7],[3,'saleStatus']],[1,1]]]],[[2,'!'],[[7],[3,'countDownEnd']]]],[[2,'||'],[[2,'==='],[[7],[3,'privilegeActivityStatus']],[1,1]],[[2,'==='],[[7],[3,'privilegeActivityStatus']],[1,2]]]])
Z([3,'openPrivilegePreSale'])
Z(z[41])
Z([[7],[3,'validateResult']])
Z([[2,'==='],[[7],[3,'saleStatus']],[1,1]])
Z([[6],[[7],[3,'performanceInfo']],[3,'categoryId']])
Z([[6],[[7],[3,'performanceInfo']],[3,'modelStyle']])
Z(z[67])
Z([[6],[[6],[[7],[3,'performanceInfo']],[3,'saleRemindVO']],[3,'needPreSelect']])
Z([[6],[[7],[3,'performanceInfo']],[3,'prefillCompleted']])
Z(z[28])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'scoreStatus']],[[6],[[7],[3,'commentInfo']],[3,'score']]],[[6],[[7],[3,'commentInfo']],[3,'commentStatus']]])
Z([3,'postComment'])
Z([3,'toMyCommentList'])
Z([[7],[3,'commentInfo']])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[[6],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[3,'commentList']]],[[4],[[5]]]])
Z([[2,'&&'],[[7],[3,'isLogin']],[[6],[[7],[3,'commentInfo']],[3,'commented']]])
Z([[2,'!'],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[[6],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[3,'commentList']]]]])
Z(z[28])
Z([[6],[[7],[3,'commentInfo']],[3,'score']])
Z([[6],[[7],[3,'commentInfo']],[3,'tabCounts']])
Z([[6],[[7],[3,'performanceInfo']],[3,'wantToSeeCount']])
Z([3,'ensureLoginAndOnCollect'])
Z([[7],[3,'isCollect']])
Z([[6],[[7],[3,'performanceInfo']],[3,'userAvatarList']])
Z(z[84])
Z([[2,'&&'],[[7],[3,'relievedTagVO']],[[2,'||'],[[2,'==='],[[6],[[7],[3,'relievedTagVO']],[3,'isRelieved']],[1,0]],[[2,'==='],[[6],[[7],[3,'relievedTagVO']],[3,'isRelieved']],[1,1]]]])
Z([[7],[3,'relievedTagVO']])
Z([[2,'&&'],[[7],[3,'projectHandleVO']],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,13]],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,14]]],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,15]]],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,16]]],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,17]]]])
Z([3,'detail-notice'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,13]])
Z([3,'detail-notice-title'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/delay-icon@3x.png'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,14]])
Z(z[94])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/cancel-icon@3x.png'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,15]])
Z(z[94])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/partdealy-icon@3x.png'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,16]])
Z(z[94])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/partcancel-icon@3x.png'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,17]])
Z(z[94])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/partcd-icon@3x.png'])
Z([3,'detail-notice-content'])
Z([[7],[3,'projectHandleVO']])
Z([[2,'!'],[[2,'!'],[[7],[3,'isFirstBuyFirstGetProject']]]])
Z([3,'fbfg'])
Z([3,'fbfg-container'])
Z([3,'fbfg-title'])
Z([3,'fbfg-title-left'])
Z([3,'fbfg-title-img'])
Z([3,'aspectFill'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/xianfuxianqiang@3x.png'])
Z([3,'goFbFgRulesPage'])
Z([3,'fbfg-title-right'])
Z([3,'查看详细规则'])
Z([3,'fbfg-content'])
Z([[2,'==='],[[7],[3,'saleStatus']],[1,7]])
Z([3,'fbfg-content-item'])
Z([3,'fbfg-content-item-number'])
Z([3,'1'])
Z([3,'fbfg-content-item-content'])
Z([3,'fbfg-content-item-content-title'])
Z([3,'预约抢票'])
Z([3,'fbfg-content-item-content-content'])
Z([3,'点击下方按钮预约抢票，开抢前第一时间通知您'])
Z([[6],[[7],[3,'performanceInfo']],[3,'needPreInput']])
Z([3,'goToLogin'])
Z([3,'login-button-class'])
Z([3,'b_diuse2s1'])
Z(z[41])
Z(z[123])
Z([3,'login'])
Z(z[124])
Z([3,'2'])
Z(z[126])
Z(z[127])
Z([3,'预填信息'])
Z(z[129])
Z([3,'预填实名制及收货地址，抢票快人一步 '])
Z([3,'xianfuxianqiang_qutianxie'])
Z([3,'去填写'])
Z([3,'getPhoneNumber'])
Z([3,'visitPreInput'])
Z([[2,'!'],[[7],[3,'userPhoneNumber']]])
Z([3,'other'])
Z(z[123])
Z([3,'getPhoneUi'])
Z(z[124])
Z(z[139])
Z(z[126])
Z(z[127])
Z(z[142])
Z(z[129])
Z(z[144])
Z(z[145])
Z(z[146])
Z(z[123])
Z([3,'normalUi'])
Z(z[124])
Z(z[139])
Z(z[126])
Z(z[127])
Z(z[142])
Z(z[129])
Z(z[144])
Z(z[145])
Z(z[146])
Z(z[123])
Z(z[124])
Z([a,[[2,'?:'],[[6],[[7],[3,'performanceInfo']],[3,'needPreInput']],[1,3],[1,2]]])
Z(z[126])
Z(z[127])
Z([3,'先付抢号'])
Z(z[129])
Z([3,'依照付款先后时间，依次分配排队号'])
Z(z[123])
Z(z[124])
Z([a,[[2,'?:'],[[6],[[7],[3,'performanceInfo']],[3,'needPreInput']],[1,4],[1,3]]])
Z(z[126])
Z(z[127])
Z([3,'优先抢座'])
Z(z[129])
Z([3,'排队号越靠前，越先开始抢座'])
Z([[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,8]],[[2,'==='],[[7],[3,'saleStatus']],[1,9]]])
Z(z[118])
Z(z[123])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[127])
Z(z[178])
Z(z[129])
Z(z[180])
Z(z[123])
Z(z[124])
Z(z[139])
Z(z[126])
Z(z[127])
Z(z[186])
Z(z[129])
Z(z[188])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,10]],[[2,'==='],[[7],[3,'saleStatus']],[1,11]]],[[2,'==='],[[7],[3,'saleStatus']],[1,12]]])
Z(z[123])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[127])
Z([3,'先付抢号(已结束)'])
Z(z[129])
Z(z[180])
Z(z[123])
Z(z[124])
Z(z[139])
Z(z[126])
Z(z[127])
Z(z[186])
Z(z[129])
Z([a,[3,'全场最早抢座开始时间：'],[[6],[[6],[[7],[3,'fbfgActivityTimeInfo']],[3,'preBuyStartTimeFormatted']],[3,'onSaleTime']]])
Z(z[129])
Z([a,[3,'全场统一抢座结束时间：'],[[6],[[6],[[7],[3,'fbfgActivityTimeInfo']],[3,'preBuyEndTimeFormatted']],[3,'onSaleTime']]])
Z(z[129])
Z(z[188])
Z([[2,'&&'],[[7],[3,'performanceInfo']],[[6],[[7],[3,'performanceInfo']],[3,'projectServing']]])
Z([3,'detail_ad_container'])
Z([3,'navigateByAdSetting'])
Z([3,'detail_ad'])
Z([3,'detail_ad_image'])
Z([3,'widthFix'])
Z([[6],[[6],[[7],[3,'performanceInfo']],[3,'projectServing']],[3,'pictureURL']])
Z([[7],[3,'indexTabFixedTop']])
Z([3,'index-tab'])
Z(z[20])
Z([[7],[3,'tabList']])
Z([a,[3,'fold-tip detail '],[[2,'?:'],[[7],[3,'isShowDetail']],[1,'mb8'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[7],[3,'showNewPage']],[[7],[3,'isNeedMoreInDetail']]],[[2,'?:'],[[7],[3,'detailFoldStatus']],[1,'fold-mask-tip'],[1,'pb88']],[1,'']]])
Z([3,'project-detail'])
Z(z[240])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isGameProject']]],[[7],[3,'isShowBrightPoint']]])
Z([3,'onComponentReady'])
Z([3,'lightViewStats'])
Z([[7],[3,'brightName']])
Z([[6],[[7],[3,'componentIds']],[3,'light']])
Z([[7],[3,'brightPointList']])
Z([[7],[3,'isShowWonderFul']])
Z([3,'goToPhoto'])
Z([3,'goToVideo'])
Z([3,'videoOrPhotoClickStats'])
Z(z[243])
Z([3,'videoListViewStats'])
Z([[6],[[7],[3,'componentIds']],[3,'vedio']])
Z([[7],[3,'isAntiShake']])
Z([[7],[3,'photoNum']])
Z([[7],[3,'photoStageList']])
Z([[7],[3,'videoList']])
Z([[7],[3,'videoStageName']])
Z([[7],[3,'isShowMusicListComponent']])
Z([3,'music'])
Z([3,'music-title'])
Z([3,'music-title-text'])
Z([a,[[2,'||'],[[6],[[7],[3,'kugoubaseInfo']],[3,'kugouSongsTitle']],[1,'艺人金曲']]])
Z([3,'kugou-music-wrap'])
Z([[6],[[7],[3,'kugoubaseInfo']],[3,'authorAvatar']])
Z([[6],[[7],[3,'kugoubaseInfo']],[3,'authorName']])
Z([3,'goToMusic'])
Z(z[243])
Z([3,'musicViewStats'])
Z([[6],[[7],[3,'componentIds']],[3,'music']])
Z([[7],[3,'musicList']])
Z([[7],[3,'isShowDetailComponent']])
Z(z[243])
Z([[6],[[7],[3,'componentIds']],[3,'detail']])
Z([[2,'&&'],[[7],[3,'performanceInfo']],[[6],[[7],[3,'performanceInfo']],[3,'detail']]])
Z([[7],[3,'richText']])
Z(z[21])
Z([3,'演出详情'])
Z([[2,'&&'],[[7],[3,'showNewPage']],[[7],[3,'isNeedMoreInDetail']]])
Z([3,'toggleLightFoldMask'])
Z([[7],[3,'detailFoldStatus']])
Z(z[28])
Z(z[21])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'scoreStatus']],[[6],[[7],[3,'commentInfo']],[3,'queryComments']]],[[6],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[3,'commentList']]])
Z([[6],[[7],[3,'componentIds']],[3,'comment']])
Z([3,'project-comment'])
Z(z[287])
Z(z[285])
Z([3,'comments-wrapper'])
Z([3,'title'])
Z([3,'title_word'])
Z([3,'热门评价'])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[7],[3,'isLogin']],[[6],[[7],[3,'commentInfo']],[3,'commented']]]],[[6],[[7],[3,'commentInfo']],[3,'commentStatus']]])
Z([3,'hotPostComment'])
Z([3,'title_post_comment'])
Z([3,'写评价'])
Z([[6],[[7],[3,'commentInfo']],[3,'hotCommentLists']])
Z([[7],[3,'statsHandler']])
Z([[7],[3,'item']])
Z([a,[3,'c-'],[[7],[3,'index']]])
Z(z[21])
Z([3,'comments-more'])
Z([3,'toCommentList'])
Z([a,[3,'全部'],[[6],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[3,'totalHits']],[3,'条评价']])
Z([3,'comments-more-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1664096586569-more_red.png'])
Z([a,[3,'fold-tip '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[7],[3,'showNewPage']],[[7],[3,'isNeedMoreInNotes']]],[[2,'!'],[[7],[3,'isShowNewNotes']]]],[[2,'?:'],[[7],[3,'notesFoldStatus']],[1,'fold-mask-tip'],[1,'pb88']],[1,'']]])
Z([3,'project-notes'])
Z(z[309])
Z([[2,'&&'],[[7],[3,'isShowNoteComponent']],[[7],[3,'isShowNewNotes']]])
Z(z[243])
Z([3,'showBuyInstructionClickStats'])
Z([3,'showBuyInstructionViewStats'])
Z([[2,'?:'],[[7],[3,'isShowRecommand']],[1,'marginBottom10'],[1,'']])
Z([[7],[3,'newNotesList']])
Z([[2,'&&'],[[7],[3,'isShowNoteComponent']],[[2,'!'],[[7],[3,'isShowNewNotes']]]])
Z(z[243])
Z([[6],[[7],[3,'componentIds']],[3,'ticketNotes']])
Z([[2,'&&'],[[7],[3,'performanceInfo']],[[6],[[7],[3,'performanceInfo']],[3,'ticketNotes']]])
Z(z[277])
Z([3,'购票须知'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showNewPage']],[[7],[3,'isNeedMoreInNotes']]],[[2,'!'],[[7],[3,'isShowNewNotes']]]])
Z([3,'toggleDetailFoldMask'])
Z([[7],[3,'notesFoldStatus']])
Z(z[28])
Z([1,false])
Z([3,'project-recommend'])
Z(z[328])
Z(z[22])
Z([[9],[[8],'projectId',[[6],[[7],[3,'performanceInfo']],[3,'performanceId']]],[[8],'venueId',[[6],[[7],[3,'performanceInfo']],[3,'shopId']]]])
Z([[2,'||'],[[6],[[7],[3,'performanceInfo']],[3,'shortName']],[1,'']])
Z(z[51])
Z([[2,'?:'],[[7],[3,'isShowRecommand']],[1,'showRecommand'],[1,'']])
Z([3,'recommand'])
Z([[7],[3,'isShowRecommand']])
Z([3,'onRecommandClick'])
Z(z[243])
Z([3,'recommandView'])
Z([[6],[[7],[3,'componentIds']],[3,'recommand']])
Z([[7],[3,'recommandList']])
Z([[7],[3,'recommandRedir']])
Z([[2,'!'],[[7],[3,'isShowRecommand']]])
Z([3,'noRecommandBlock'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showNewPage']]],[[7],[3,'performanceInfo']]])
Z([a,[3,'show-header clearfix '],[[2,'?:'],[[7],[3,'isGameProject']],[1,'game-project'],[1,'']]])
Z([3,'header'])
Z([[7],[3,'isGameProject']])
Z([3,'game-show-header-background'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1645514972235-bg-game2x.png'])
Z([3,'show-header-background'])
Z([3,'show-header-content'])
Z([3,'previewPoster'])
Z([3,'show-img'])
Z([[6],[[7],[3,'performanceInfo']],[3,'formatPosterUrl']])
Z(z[32])
Z(z[22])
Z([[7],[3,'pixelRatio']])
Z([[7],[3,'projectType']])
Z(z[348])
Z([3,'show-operation game-show-operation game-project'])
Z([3,'collect-btn-wrapper'])
Z(z[132])
Z(z[133])
Z(z[134])
Z(z[41])
Z([3,'login-template'])
Z(z[86])
Z([3,'collect-img collect-img-red'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/show/collect-red.png'])
Z([[2,'!'],[[7],[3,'isCollect']]])
Z([3,'collect-img collect-img-white'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/show/collect-white.png'])
Z([a,[[2,'?:'],[[7],[3,'isCollect']],[1,'已想看'],[1,'想看']]])
Z([3,'show-operation-btn collect'])
Z(z[137])
Z([[8],'isCollect',[[7],[3,'isCollect']]])
Z(z[367])
Z([3,'getPhoneNumberCollectOn'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'userPhoneNumber']],[[7],[3,'resetPhoneNumDate']]],[1,'collect'],[1,'']])
Z(z[375])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'userPhoneNumber']]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]],[1,'getPhoneNumber'],[1,'']])
Z(z[150])
Z(z[377])
Z(z[367])
Z([3,'share-btn'])
Z([3,'toNextComment'])
Z([3,'show-operation-btn'])
Z([3,'shareBtn'])
Z(z[79])
Z([3,'share-img'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/icon-seen@3x.png'])
Z(z[391])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/icon-to-see@3x.png'])
Z([a,[[2,'?:'],[[2,'&&'],[[7],[3,'isLogin']],[[6],[[7],[3,'commentInfo']],[3,'commented']]],[1,'我的评价'],[1,'看过']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'commentInfo']],[[6],[[7],[3,'commentInfo']],[3,'scoreStatus']]],[[6],[[7],[3,'commentInfo']],[3,'score']]])
Z([[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[[6],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[3,'commentList']]])
Z([3,'comment-card'])
Z(z[348])
Z(z[80])
Z(z[28])
Z(z[82])
Z(z[83])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isGameProject']]],[[7],[3,'performanceInfo']]])
Z([3,'venue-address-wrapper'])
Z(z[45])
Z([3,'openGuideStatus'])
Z([3,'openMapStatus'])
Z(z[46])
Z(z[47])
Z(z[48])
Z(z[49])
Z(z[51])
Z(z[44])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isGameProject']]],[[7],[3,'serviceTitleList']]],[[2,'>'],[[6],[[7],[3,'serviceTitleList']],[3,'length']],[1,0]]])
Z([3,'sale-label'])
Z([3,'serviceTitleItem'])
Z([[7],[3,'serviceTitleList']])
Z([3,'type'])
Z(z[53])
Z([3,'sale-label-item'])
Z([[2,'==='],[[6],[[7],[3,'serviceTitleItem']],[3,'type']],[1,1]])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/hand-to-mouth-ico@3x.png'])
Z([[2,'==='],[[6],[[7],[3,'serviceTitleItem']],[3,'type']],[1,2]])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/selected-seat-ico@3x.png'])
Z([[2,'==='],[[6],[[7],[3,'serviceTitleItem']],[3,'type']],[1,3]])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/pick-ticket-ico@3x.png'])
Z([[2,'==='],[[6],[[7],[3,'serviceTitleItem']],[3,'type']],[1,4]])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/paper-ticket-ico@3x.png'])
Z([[2,'==='],[[6],[[7],[3,'serviceTitleItem']],[3,'type']],[1,5]])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/offical-ico@3x.png'])
Z([[2,'==='],[[6],[[7],[3,'serviceTitleItem']],[3,'type']],[1,6]])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/xianfuxianqiangico@3x.png'])
Z([[2,'==='],[[6],[[7],[3,'serviceTitleItem']],[3,'type']],[1,7]])
Z([3,'https://obj.pipi.cn/festatic/common/media/1645677130577-not-support-refund.png'])
Z([[2,'==='],[[6],[[7],[3,'serviceTitleItem']],[3,'type']],[1,8]])
Z([3,'https://obj.pipi.cn/festatic/common/image/f27f98bea327ec293c8a4670aefd9c23.png'])
Z([a,[[6],[[7],[3,'serviceTitleItem']],[3,'key']]])
Z([[2,'!'],[[7],[3,'isGameProject']]])
Z([3,'show-operation'])
Z(z[132])
Z(z[133])
Z(z[134])
Z(z[41])
Z(z[367])
Z(z[86])
Z(z[369])
Z(z[370])
Z(z[371])
Z(z[372])
Z(z[373])
Z([a,z[374][1]])
Z(z[375])
Z(z[137])
Z(z[377])
Z(z[367])
Z(z[379])
Z(z[380])
Z(z[375])
Z(z[382])
Z(z[150])
Z(z[377])
Z(z[367])
Z(z[386])
Z(z[387])
Z(z[388])
Z(z[389])
Z(z[79])
Z(z[391])
Z(z[392])
Z(z[391])
Z(z[394])
Z([a,z[395][1]])
Z([[6],[[7],[3,'performanceInfo']],[3,'theatreDetail']])
Z(z[474])
Z([3,'剧情介绍'])
Z([[2,'&&'],[[6],[[7],[3,'performanceInfo']],[3,'casts']],[[2,'>'],[[6],[[6],[[7],[3,'performanceInfo']],[3,'casts']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'performanceInfo']],[3,'casts']])
Z([[2,'&&'],[[7],[3,'isGameProject']],[[7],[3,'isShowVideoListComponent']]])
Z(z[249])
Z(z[250])
Z(z[251])
Z(z[243])
Z(z[253])
Z(z[254])
Z(z[255])
Z(z[348])
Z(z[256])
Z(z[257])
Z(z[258])
Z(z[259])
Z(z[89])
Z(z[90])
Z(z[91])
Z(z[92])
Z(z[93])
Z(z[94])
Z(z[95])
Z(z[96])
Z(z[94])
Z(z[98])
Z(z[99])
Z(z[94])
Z(z[101])
Z(z[102])
Z(z[94])
Z(z[104])
Z(z[105])
Z(z[94])
Z(z[107])
Z(z[108])
Z(z[109])
Z([[2,'&&'],[[7],[3,'buttonToast']],[[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,2]],[[2,'==='],[[7],[3,'saleStatus']],[1,4]]]])
Z([3,'sale-text'])
Z([3,'sale-text-box'])
Z([3,'sale-text-box-img'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/presale2@3x.png'])
Z([3,'sale-text-box-content'])
Z([a,[[7],[3,'buttonToast']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isFirstBuyFirstGetProject']]],[[2,'||'],[[2,'||'],[[6],[[7],[3,'performanceInfo']],[3,'needPreInput']],[[2,'&&'],[[7],[3,'isNeedOnSaleRemind']],[[2,'==='],[[7],[3,'saleStatus']],[1,1]]]],[[2,'&&'],[[2,'==='],[[7],[3,'projectType']],[1,1]],[[2,'==='],[[7],[3,'saleStatus']],[1,1]]]]],[[2,'!'],[[7],[3,'countDownEnd']]]])
Z(z[514])
Z(z[515])
Z([3,'sale-text-box-img qiangpiao'])
Z([3,'qiangpiao'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/qianggou2@3x.png'])
Z(z[518])
Z([[2,'&&'],[[2,'!'],[[7],[3,'countDownEnd']]],[[2,'==='],[[7],[3,'projectType']],[1,1]]])
Z([3,'content-box'])
Z([3,'point'])
Z([3,'content-box-text'])
Z(z[132])
Z(z[133])
Z(z[41])
Z(z[388])
Z(z[137])
Z([3,'privilege-buy'])
Z([3,'该项目为特权购项目，购买前需校验资格'])
Z([3,'getPhoneNumberAndGoprivilege'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'userPhoneNumber']],[[7],[3,'resetPhoneNumDate']]],[1,'openPrivilege'],[1,'']])
Z(z[388])
Z([3,'true'])
Z(z[382])
Z(z[150])
Z(z[536])
Z(z[537])
Z([3,'privilege-buy-button'])
Z([3,'去校验'])
Z([3,'privilege-buy-arrow'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/red-arrow@3x.png'])
Z([[2,'&&'],[[6],[[7],[3,'performanceInfo']],[3,'needPreInput']],[[2,'!'],[[7],[3,'countDownEnd']]]])
Z(z[528])
Z(z[529])
Z(z[530])
Z(z[132])
Z(z[133])
Z(z[134])
Z(z[41])
Z(z[388])
Z(z[137])
Z(z[550])
Z([3,'fillInfon'])
Z(z[550])
Z([3,'preInput'])
Z(z[28])
Z([3,'getPhoneNumberPreInput'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'userPhoneNumber']],[[7],[3,'resetPhoneNumDate']]],[1,'vistPreInputComponent'],[1,'']])
Z(z[388])
Z(z[382])
Z(z[150])
Z(z[550])
Z(z[561])
Z(z[550])
Z(z[563])
Z(z[28])
Z([[2,'&&'],[[7],[3,'isNeedOnSaleRemind']],[[2,'!'],[[7],[3,'countDownEnd']]]])
Z(z[528])
Z(z[529])
Z([3,'text'])
Z([3,'点下方按钮去预约抢票，开抢前第一时间通知您'])
Z(z[528])
Z(z[529])
Z(z[578])
Z([3,'抢票当天准时来哦，小喵祝您抢票成功！'])
Z(z[110])
Z(z[111])
Z(z[112])
Z(z[113])
Z(z[114])
Z(z[115])
Z(z[116])
Z(z[117])
Z(z[118])
Z(z[119])
Z(z[120])
Z(z[121])
Z(z[122])
Z(z[123])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[127])
Z(z[128])
Z(z[129])
Z(z[130])
Z(z[131])
Z(z[132])
Z(z[133])
Z(z[134])
Z(z[41])
Z(z[123])
Z(z[137])
Z(z[124])
Z(z[139])
Z(z[126])
Z(z[127])
Z(z[142])
Z(z[129])
Z(z[144])
Z(z[145])
Z(z[146])
Z(z[147])
Z(z[148])
Z(z[149])
Z(z[150])
Z(z[123])
Z(z[152])
Z(z[124])
Z(z[139])
Z(z[126])
Z(z[127])
Z(z[142])
Z(z[129])
Z(z[144])
Z(z[145])
Z(z[146])
Z(z[123])
Z(z[163])
Z(z[124])
Z(z[139])
Z(z[126])
Z(z[127])
Z(z[142])
Z(z[129])
Z(z[144])
Z(z[145])
Z(z[146])
Z(z[123])
Z(z[124])
Z([a,z[175][1]])
Z(z[126])
Z(z[127])
Z(z[178])
Z(z[129])
Z(z[180])
Z(z[123])
Z(z[124])
Z([a,z[183][1]])
Z(z[126])
Z(z[127])
Z(z[186])
Z(z[129])
Z(z[188])
Z(z[189])
Z(z[118])
Z(z[123])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[127])
Z(z[178])
Z(z[129])
Z(z[180])
Z(z[123])
Z(z[124])
Z(z[139])
Z(z[126])
Z(z[127])
Z(z[186])
Z(z[129])
Z(z[188])
Z(z[207])
Z(z[123])
Z(z[124])
Z(z[125])
Z(z[126])
Z(z[127])
Z(z[213])
Z(z[129])
Z(z[180])
Z(z[123])
Z(z[124])
Z(z[139])
Z(z[126])
Z(z[127])
Z(z[186])
Z(z[129])
Z([a,z[223][1],z[223][2]])
Z(z[129])
Z([a,z[225][1],z[225][2]])
Z(z[129])
Z(z[188])
Z([[2,'&&'],[[7],[3,'showCoupon']],[[2,'!'],[[7],[3,'isGameProject']]]])
Z(z[36])
Z(z[33])
Z(z[38])
Z(z[228])
Z(z[229])
Z(z[230])
Z(z[231])
Z(z[232])
Z(z[233])
Z(z[234])
Z(z[348])
Z(z[235])
Z(z[236])
Z(z[327])
Z(z[20])
Z(z[238])
Z(z[35])
Z([3,'project-discount'])
Z(z[720])
Z(z[36])
Z(z[33])
Z(z[22])
Z(z[38])
Z(z[285])
Z(z[286])
Z(z[287])
Z(z[287])
Z(z[285])
Z(z[290])
Z(z[291])
Z(z[292])
Z(z[293])
Z(z[294])
Z(z[295])
Z(z[296])
Z(z[297])
Z(z[298])
Z(z[299])
Z(z[300])
Z([a,z[301][1],z[301][2]])
Z(z[21])
Z(z[303])
Z(z[304])
Z([a,z[305][1],z[305][2],z[305][3]])
Z(z[306])
Z(z[307])
Z([a,z[239][1],z[239][2],z[239][3],[[2,'?:'],[[7],[3,'isNeedMoreInDetail']],[[2,'?:'],[[7],[3,'detailFoldStatus']],[1,'fold-mask-tip'],[1,'pb88']],[1,'']]])
Z(z[240])
Z(z[240])
Z([[7],[3,'isShowBrightPoint']])
Z(z[243])
Z(z[244])
Z(z[245])
Z(z[246])
Z(z[247])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isGameProject']]],[[7],[3,'isShowVideoListComponent']]])
Z(z[249])
Z(z[250])
Z(z[251])
Z(z[243])
Z(z[253])
Z(z[254])
Z(z[255])
Z(z[256])
Z(z[257])
Z(z[258])
Z(z[259])
Z(z[260])
Z(z[261])
Z(z[262])
Z(z[263])
Z([a,z[264][1]])
Z(z[265])
Z(z[266])
Z(z[267])
Z(z[268])
Z(z[243])
Z(z[270])
Z(z[271])
Z(z[272])
Z(z[273])
Z(z[243])
Z(z[275])
Z(z[276])
Z(z[277])
Z(z[21])
Z(z[279])
Z([[7],[3,'isNeedMoreInDetail']])
Z(z[281])
Z(z[282])
Z(z[28])
Z(z[21])
Z([3,'fold-tip'])
Z(z[309])
Z(z[309])
Z(z[311])
Z(z[243])
Z(z[313])
Z(z[314])
Z(z[315])
Z(z[316])
Z(z[328])
Z(z[328])
Z(z[22])
Z(z[331])
Z(z[332])
Z(z[51])
Z(z[334])
Z(z[335])
Z(z[336])
Z(z[337])
Z(z[243])
Z(z[339])
Z(z[340])
Z(z[341])
Z(z[342])
Z(z[343])
Z(z[344])
Z([a,z[308][1],z[239][2]])
Z(z[240])
Z(z[242])
Z(z[243])
Z(z[244])
Z(z[245])
Z(z[246])
Z(z[247])
Z(z[758])
Z(z[249])
Z(z[250])
Z(z[251])
Z(z[243])
Z(z[253])
Z(z[254])
Z(z[255])
Z(z[256])
Z(z[257])
Z(z[258])
Z(z[259])
Z(z[260])
Z(z[261])
Z(z[262])
Z(z[263])
Z([a,z[264][1]])
Z(z[265])
Z(z[266])
Z(z[267])
Z(z[268])
Z(z[243])
Z(z[270])
Z(z[271])
Z(z[272])
Z(z[273])
Z(z[243])
Z(z[275])
Z(z[276])
Z(z[277])
Z(z[21])
Z(z[279])
Z(z[285])
Z(z[286])
Z(z[287])
Z(z[285])
Z(z[290])
Z(z[291])
Z(z[292])
Z(z[293])
Z(z[294])
Z(z[295])
Z(z[296])
Z(z[297])
Z(z[298])
Z(z[299])
Z(z[300])
Z([a,z[301][1],z[301][2]])
Z(z[21])
Z(z[303])
Z(z[304])
Z([a,z[305][1],z[305][2],z[305][3]])
Z(z[306])
Z(z[307])
Z(z[795])
Z(z[309])
Z([[7],[3,'isShowNoteComponent']])
Z(z[243])
Z(z[319])
Z(z[320])
Z(z[277])
Z(z[322])
Z(z[335])
Z(z[22])
Z(z[331])
Z(z[332])
Z(z[51])
Z(z[334])
Z([3,'project-recommand'])
Z(z[336])
Z(z[337])
Z(z[243])
Z(z[339])
Z(z[340])
Z(z[341])
Z(z[342])
Z(z[343])
Z(z[344])
Z([[6],[[7],[3,'performanceInfo']],[3,'needRealNameView']])
Z(z[28])
Z([[7],[3,'showListModal']])
Z([3,'closePoolShowListModal'])
Z([[6],[[7],[3,'performanceInfo']],[3,'earlyOnSaleDay']])
Z(z[28])
Z([3,'ui-holding'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isShowBuyButton']],[[2,'!'],[[7],[3,'isPageLoading']]]],[[2,'!'],[[7],[3,'isLoadingPageError']]]])
Z([3,'onsale-end-button-bottom-container'])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,7]],[[2,'==='],[[7],[3,'saleStatus']],[1,8]]],[[2,'==='],[[7],[3,'saleStatus']],[1,9]]],[[2,'==='],[[7],[3,'saleStatus']],[1,10]]],[[2,'==='],[[7],[3,'saleStatus']],[1,11]]],[[2,'==='],[[7],[3,'saleStatus']],[1,12]]])
Z([3,'bomb-bottom'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'saleStatus']],[1,7]],[[6],[[7],[3,'firstBuyTimeInfo']],[3,'onSaleTime']]],[[2,'!'],[[7],[3,'isShowReminderPublic']]]],[[7],[3,'isNeedShowCountDownComponent']]],[[2,'>'],[[7],[3,'nowTime']],[[6],[[7],[3,'beforeSaleStatus']],[3,'countdownTime']]]])
Z([[7],[3,'firstBuyTimeInfo']])
Z([[7],[3,'currentTime']])
Z([3,'bomb'])
Z([[7],[3,'mistiming']])
Z([[7],[3,'saleStatus']])
Z([[7],[3,'bombShowStatus']])
Z([[2,'&&'],[[7],[3,'isShowReminderPublic']],[[2,'==='],[[7],[3,'saleStatus']],[1,7]]])
Z(z[919])
Z([[6],[[7],[3,'projectReserveVO']],[3,'copywriter']])
Z([[7],[3,'reminderPublicNumber']])
Z(z[924])
Z([[2,'&&'],[[2,'==='],[[7],[3,'btnType']],[1,'xianqiang_bunengqiang_youdaojishi']],[[6],[[7],[3,'firstGetTimeInfo']],[3,'onSaleTime']]])
Z([[7],[3,'firstGetTimeInfo']])
Z(z[920])
Z(z[921])
Z(z[922])
Z([3,'firstGet'])
Z(z[923])
Z(z[924])
Z(z[917])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'saleStatus']],[1,1]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'beforeSaleStatus']],[3,'onSaleTime']]]]],[[2,'!'],[[7],[3,'countDownEnd']]]],[[2,'!'],[[7],[3,'isShowReminderPublic']]]],[[7],[3,'isNeedShowCountDownComponent']]],[[2,'>'],[[7],[3,'nowTime']],[[6],[[7],[3,'beforeSaleStatus']],[3,'countdownTime']]]])
Z([[7],[3,'beforeSaleStatus']])
Z(z[920])
Z(z[921])
Z([[7],[3,'countDownEnd']])
Z(z[922])
Z(z[923])
Z(z[924])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isShowReminderPublic']],[[2,'==='],[[7],[3,'saleStatus']],[1,1]]],[[2,'!'],[[7],[3,'countDownEnd']]]])
Z(z[940])
Z(z[927])
Z(z[928])
Z(z[924])
Z([3,'buy-btn-wrapper'])
Z(z[30])
Z(z[85])
Z(z[86])
Z(z[916])
Z([3,'onsale-end-button-contain'])
Z(z[132])
Z(z[133])
Z(z[134])
Z(z[41])
Z([3,'sell-btn'])
Z(z[137])
Z([a,[[7],[3,'btnText']]])
Z([3,'getPhoneNumberAndButtonReaction'])
Z([3,'normalButtonReaction'])
Z(z[149])
Z(z[150])
Z(z[962])
Z(z[152])
Z([a,z[964][1]])
Z(z[962])
Z(z[163])
Z([a,z[964][1]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,1]],[[2,'==='],[[7],[3,'saleStatus']],[1,2]]],[[2,'==='],[[7],[3,'saleStatus']],[1,3]]],[[2,'==='],[[7],[3,'saleStatus']],[1,4]]],[[2,'==='],[[7],[3,'saleStatus']],[1,5]]],[[2,'==='],[[7],[3,'saleStatus']],[1,15]]],[[2,'==='],[[7],[3,'saleStatus']],[1,16]]],[[2,'==='],[[7],[3,'saleStatus']],[1,17]]])
Z([[7],[3,'isActivity']])
Z(z[957])
Z([3,'right'])
Z([[2,'==='],[[7],[3,'priorBuyStatus']],[1,1]])
Z(z[132])
Z(z[133])
Z(z[134])
Z(z[41])
Z([3,'prior-button-container'])
Z(z[137])
Z([3,'getPhoneNumberAndPriorBuy'])
Z([3,'priorBuy'])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'priority']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'priority']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[150])
Z(z[984])
Z(z[152])
Z(z[984])
Z(z[163])
Z([[2,'==='],[[7],[3,'isAssemble']],[1,1]])
Z([3,'assembleButtonHandler'])
Z([[6],[[7],[3,'assembleInfo']],[3,'discount']])
Z([3,'left'])
Z([[2,'==='],[[7],[3,'btnType']],[1,'lijiyuding']])
Z(z[132])
Z(z[133])
Z(z[134])
Z(z[41])
Z([3,'sell-btn-prior-buy'])
Z(z[137])
Z([a,z[964][1]])
Z(z[965])
Z(z[966])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'Reserve']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'Reserve']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[150])
Z(z[1003])
Z(z[152])
Z([a,z[964][1]])
Z(z[1003])
Z(z[163])
Z([a,z[964][1]])
Z([[2,'||'],[[2,'==='],[[7],[3,'btnType']],[1,'lijigoupiao']],[[2,'==='],[[7],[3,'btnType']],[1,'yanchubufenquxiaoyanq']]])
Z(z[132])
Z(z[133])
Z(z[134])
Z(z[41])
Z(z[1003])
Z(z[137])
Z([a,z[964][1]])
Z(z[965])
Z(z[966])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'order']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'order']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[150])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,15]],[[2,'==='],[[7],[3,'saleStatus']],[1,16]]],[[2,'==='],[[7],[3,'saleStatus']],[1,17]]])
Z(z[1003])
Z(z[152])
Z([3,'sell-btn-delay'])
Z([a,z[964][1]])
Z([3,'sell-btn-more'])
Z([3,'点击查看更多信息'])
Z(z[1003])
Z(z[152])
Z([a,z[964][1]])
Z(z[1028])
Z(z[1003])
Z(z[163])
Z(z[1031])
Z([a,z[964][1]])
Z(z[1033])
Z(z[1034])
Z(z[1003])
Z(z[163])
Z([a,z[964][1]])
Z([[2,'||'],[[2,'==='],[[7],[3,'btnType']],[1,'xuanzuogoupiao']],[[2,'==='],[[7],[3,'btnType']],[1,'yanchubufenquxiaoyanqseat']]])
Z(z[132])
Z(z[133])
Z(z[134])
Z(z[41])
Z(z[978])
Z(z[1003])
Z(z[137])
Z([a,z[964][1]])
Z(z[965])
Z(z[966])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'seatOrder']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'seatOrder']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[150])
Z(z[1028])
Z(z[1003])
Z(z[152])
Z(z[1031])
Z([a,z[964][1]])
Z(z[1033])
Z(z[1034])
Z(z[1003])
Z(z[152])
Z([a,z[964][1]])
Z(z[1028])
Z(z[1003])
Z(z[163])
Z(z[1031])
Z([a,z[964][1]])
Z(z[1033])
Z(z[1034])
Z(z[1003])
Z(z[163])
Z([a,z[964][1]])
Z([[2,'==='],[[7],[3,'btnType']],[1,'tixingwo']])
Z([[7],[3,'isNeedRemindWithPriceModal']])
Z([3,'willsell-remind-btn-priorbuy'])
Z([3,'showOnSaleRemindModalWithPriceTags'])
Z([[7],[3,'btnText']])
Z([[2,'&&'],[[7],[3,'isNeedShowCountDownComponent']],[[2,'>'],[[7],[3,'nowTime']],[[6],[[7],[3,'beforeSaleStatus']],[3,'countdownTime']]]])
Z([[7],[3,'onSaleTimeInfo']])
Z([[2,'!'],[[7],[3,'bombShowStatus']]])
Z(z[132])
Z(z[133])
Z(z[41])
Z(z[1085])
Z(z[1086])
Z(z[1087])
Z(z[1088])
Z(z[137])
Z(z[965])
Z(z[966])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'remind']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'remind']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[150])
Z(z[1085])
Z(z[1086])
Z(z[1087])
Z(z[1088])
Z(z[152])
Z(z[1085])
Z(z[1086])
Z(z[1087])
Z(z[1088])
Z(z[163])
Z([[2,'==='],[[7],[3,'btnType']],[1,'jijiangkaishou']])
Z([3,'presaleOnsaleTips'])
Z(z[1085])
Z(z[1086])
Z(z[1087])
Z(z[1088])
Z([[2,'==='],[[7],[3,'btnType']],[1,'jijiangyushou']])
Z(z[1112])
Z(z[1085])
Z(z[1086])
Z(z[1087])
Z(z[1088])
Z([[2,'!'],[[7],[3,'isActivity']]])
Z(z[957])
Z(z[998])
Z(z[132])
Z(z[133])
Z(z[134])
Z(z[41])
Z([a,[3,'sell-btn '],[[2,'?:'],[[2,'==='],[[7],[3,'btnText']],[[6],[[7],[3,'selloutEnums']],[3,'UNREGISTERED']]],[1,'sell-btn-disabled'],[1,'']]])
Z(z[137])
Z([a,z[964][1]])
Z(z[965])
Z(z[966])
Z(z[1008])
Z(z[150])
Z([a,z[1130][1],z[1130][2]])
Z(z[152])
Z([a,z[964][1]])
Z([a,z[1130][1],z[1130][2]])
Z(z[163])
Z([a,z[964][1]])
Z(z[1016])
Z(z[132])
Z(z[133])
Z(z[134])
Z(z[41])
Z([a,z[1130][1],z[1130][2]])
Z(z[137])
Z([a,z[964][1]])
Z(z[965])
Z(z[966])
Z(z[1026])
Z(z[150])
Z(z[1028])
Z(z[962])
Z(z[152])
Z(z[1031])
Z([a,z[964][1]])
Z(z[1033])
Z(z[1034])
Z([a,z[1130][1],z[1130][2]])
Z(z[152])
Z([a,z[964][1]])
Z(z[1028])
Z(z[962])
Z(z[163])
Z(z[1031])
Z([a,z[964][1]])
Z(z[1033])
Z(z[1034])
Z([a,z[1130][1],z[1130][2]])
Z(z[163])
Z([a,z[964][1]])
Z(z[1048])
Z(z[132])
Z(z[133])
Z(z[134])
Z(z[41])
Z([a,z[1130][1],z[1130][2]])
Z(z[137])
Z([a,z[964][1]])
Z(z[965])
Z(z[966])
Z(z[1059])
Z(z[150])
Z(z[1028])
Z(z[962])
Z(z[152])
Z(z[1031])
Z([a,z[964][1]])
Z(z[1033])
Z(z[1034])
Z([a,z[1130][1],z[1130][2]])
Z(z[152])
Z([a,z[964][1]])
Z(z[1028])
Z(z[962])
Z(z[163])
Z(z[1031])
Z([a,z[964][1]])
Z(z[1033])
Z(z[1034])
Z([a,z[1130][1],z[1130][2]])
Z(z[163])
Z([a,z[964][1]])
Z([[2,'||'],[[2,'==='],[[7],[3,'btnType']],[1,'tixingwo']],[[2,'==='],[[7],[3,'btnType']],[1,'yuyuepiaodang']]])
Z([3,'remind-noprior-container'])
Z(z[1082])
Z([3,'willsell-remind-btn'])
Z(z[1084])
Z(z[1085])
Z(z[1086])
Z(z[1087])
Z(z[1088])
Z(z[132])
Z(z[133])
Z(z[41])
Z(z[978])
Z(z[1210])
Z(z[137])
Z(z[1085])
Z(z[1086])
Z(z[1087])
Z(z[1088])
Z(z[965])
Z(z[966])
Z(z[1099])
Z(z[150])
Z(z[1210])
Z(z[152])
Z(z[1085])
Z(z[1086])
Z(z[1087])
Z(z[1088])
Z(z[1210])
Z(z[163])
Z(z[1085])
Z(z[1086])
Z(z[1087])
Z(z[1088])
Z(z[1111])
Z([3,'noremind-noprior-container'])
Z([3,'willsell-no-remind-btn'])
Z(z[1112])
Z(z[1085])
Z(z[1086])
Z(z[1087])
Z(z[1088])
Z(z[1117])
Z(z[1243])
Z(z[1244])
Z(z[1112])
Z(z[1085])
Z(z[1086])
Z(z[1087])
Z(z[1088])
Z([[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,6]],[[2,'==='],[[7],[3,'saleStatus']],[1,14]]])
Z(z[957])
Z([3,'sell-btn sell-btn-disabled'])
Z([a,z[964][1]])
Z([[2,'==='],[[7],[3,'saleStatus']],[1,13]])
Z([3,'addCollection'])
Z(z[957])
Z(z[962])
Z(z[1031])
Z([a,z[964][1]])
Z(z[1033])
Z(z[1034])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isPageLoading']]],[[2,'!'],[[2,'!'],[[7],[3,'isLoadingPageError']]]]])
Z([[2,'==='],[[7],[3,'pageErrorType']],[1,'expired']])
Z([3,'项目不存在或已下架'])
Z([[2,'==='],[[7],[3,'pageErrorType']],[1,'crowded']])
Z([3,'https://obj.pipi.cn/festatic/common/image/7dc06bb45380a660620025d9bca53aa6.png'])
Z([[2,'&&'],[[7],[3,'isShowHome']],[[7],[3,'isDisplayHome']]])
Z([3,'goBackClick'])
Z([3,'homeViewStats'])
Z([[7],[3,'displayShowList']])
Z([3,'closeShowModal'])
Z([3,'hintToSellEvent'])
Z(z[1263])
Z([3,'onShowItemClick'])
Z(z[28])
Z([[7],[3,'selectedShowId']])
Z([[7],[3,'showInfo']])
Z([[7],[3,'isNeedSoldOutRegister']])
Z([3,'closeOnSaleRemindModal'])
Z([[7],[3,'isShowReminderPublic']])
Z([[7],[3,'previousSuccessRemindNumber']])
Z([[7],[3,'showSalRemindModal']])
Z([3,'closeOnSaleRemindModalWithPriceTags'])
Z([3,'onSaleRemindModalWithPriceTagsInputChange'])
Z([3,'onPriceTagsSelected'])
Z([3,'onSaleRemindModalWithPriceTagsSubmit'])
Z([[7],[3,'isIphone']])
Z([[7],[3,'isIphoneSpecial']])
Z([[7],[3,'numberToBeRemind']])
Z([[7],[3,'showSaleRemindModalWithTags']])
Z([[7],[3,'remindTicketPriceList']])
Z([[7],[3,'showDiscountDetail']])
Z([3,'changeStatus'])
Z([3,'shutDiscountDetail'])
Z(z[28])
Z(z[38])
Z([[7],[3,'showServiceDetail']])
Z(z[118])
Z([3,'toggleServiceDetail'])
Z(z[28])
Z(z[418])
Z([[6],[[7],[3,'performanceInfo']],[3,'structureRefund']])
Z(z[7])
Z([3,'closeReminderPublicModal'])
Z([[7],[3,'reminderPublicModalSource']])
Z([[7],[3,'isShowCrowdedToast']])
Z([[7],[3,'crowdBgUrl']])
Z([3,'handleCrowdedModalClick'])
Z([3,'reload'])
Z([[7],[3,'crowdedContent']])
Z([[7],[3,'interval']])
Z([3,''])
Z([3,'crowded-toast'])
Z([[7],[3,'limitCount']])
Z([1,65])
Z(z[1314])
Z([[7],[3,'showCrowdedButtonText']])
Z([[7],[3,'crowdedType']])
Z([3,'my-loading'])
Z([[7],[3,'showDelayModal']])
Z([3,'closeDelayModal'])
Z([3,'openDelay'])
Z(z[28])
Z(z[21])
Z([[7],[3,'toSellToast']])
Z([3,'toast'])
Z([a,[[7],[3,'toSellText']]])
Z([3,'敬请期待'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_65=true;
var x=['./pages/show/detail/index.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["login-template"]=function(e,s,r,gg){
var z=gz$gwx16_XC_65_1()
var b=x[0]+':login-template'
r.wxVkey=b
gg.f=$gdc(f_["./pages/show/detail/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,368,e,s,gg)){oB.wxVkey=1
var oD=_mz(z,'image',['class',369,'src',1],[],e,s,gg)
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,371,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'image',['class',372,'src',1],[],e,s,gg)
_(xC,fE)
}
var cF=_n('text')
var hG=_oz(z,374,e,s,gg)
_(cF,hG)
_(r,cF)
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["login-template"]=function(e,s,r,gg){
var z=gz$gwx16_XC_65_1()
var b=x[0]+':login-template'
r.wxVkey=b
gg.f=$gdc(f_["./pages/show/detail/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,446,e,s,gg)){oB.wxVkey=1
var oD=_mz(z,'image',['class',447,'src',1],[],e,s,gg)
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,449,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'image',['class',450,'src',1],[],e,s,gg)
_(xC,fE)
}
var cF=_n('text')
var hG=_oz(z,452,e,s,gg)
_(cF,hG)
_(r,cF)
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_65_1()
var tIRB=e_[x[0]].j
var tWRB=_mz(z,'customnavigation',['navBgImage',-1,'showBackImage',-1,'customNavigtaionClass',0,'customBack',1,'customBtns',1,'customStyle',2,'id',3,'navBgColor',4,'navigationText',5],[],e,s,gg)
_(r,tWRB)
var eJRB=_v()
_(r,eJRB)
if(_oz(z,7,e,s,gg)){eJRB.wxVkey=1
var eXRB=_n('view')
_rz(z,eXRB,'style',8,e,s,gg)
var bYRB=_mz(z,'canvas',['canvasId',9,'style',1],[],e,s,gg)
_(eXRB,bYRB)
_(eJRB,eXRB)
}
var bKRB=_v()
_(r,bKRB)
if(_oz(z,11,e,s,gg)){bKRB.wxVkey=1
var oZRB=_mz(z,'view',['animation',12,'class',1],[],e,s,gg)
var x1RB=_mz(z,'anchor',['anchors',14,'bind:scrollToViewFn',1,'selected',2],[],e,s,gg)
_(oZRB,x1RB)
_(bKRB,oZRB)
}
var oLRB=_v()
_(r,oLRB)
if(_oz(z,17,e,s,gg)){oLRB.wxVkey=1
var o2RB=_mz(z,'view',['bindtap',18,'class',1,'id',2,'scrollY',3],[],e,s,gg)
var f3RB=_v()
_(o2RB,f3RB)
if(_oz(z,22,e,s,gg)){f3RB.wxVkey=1
var c7RB=_mz(z,'share-modal',['bind:close',23,'bind:drawImage',1,'bind:saveImage',2,'bind:shareReport',3,'performance',4,'shareId',5,'showFlag',6],[],e,s,gg)
_(f3RB,c7RB)
}
var c4RB=_v()
_(o2RB,c4RB)
if(_oz(z,30,e,s,gg)){c4RB.wxVkey=1
var cHSB=_n('view')
_rz(z,cHSB,'class',31,e,s,gg)
var cKSB=_mz(z,'basic-info',['bind:statsView',32,'bindpopupDiscountDetail',1,'performanceInfo',2],[],e,s,gg)
_(cHSB,cKSB)
var hISB=_v()
_(cHSB,hISB)
if(_oz(z,35,e,s,gg)){hISB.wxVkey=1
var oLSB=_mz(z,'discount',['bind:statsView',36,'bindpopupDiscountDetail',1,'promotional',2],[],e,s,gg)
_(hISB,oLSB)
}
var lMSB=_mz(z,'show-time',['bind:buttonClick',39,'canClick',1,'isLogin',2,'performanceDuration',3,'performanceId',4,'showTimeRange',5],[],e,s,gg)
_(cHSB,lMSB)
var aNSB=_mz(z,'show-adress',['address',45,'cityName',1,'guideInfo',2,'lat',3,'lng',4,'performanceId',5,'shopName',6],[],e,s,gg)
_(cHSB,aNSB)
var oJSB=_v()
_(cHSB,oJSB)
if(_oz(z,52,e,s,gg)){oJSB.wxVkey=1
var tOSB=_mz(z,'service-title',['bind:click',53,'performanceId',1,'serviceTitleList',2],[],e,s,gg)
_(oJSB,tOSB)
}
hISB.wxXCkey=1
hISB.wxXCkey=3
oJSB.wxXCkey=1
oJSB.wxXCkey=3
_(c4RB,cHSB)
var o8RB=_v()
_(c4RB,o8RB)
if(_oz(z,56,e,s,gg)){o8RB.wxVkey=1
var ePSB=_mz(z,'group-buying',['bind:getGroupBuy',57,'bind:onCountDownFinish',1,'cityId',2,'list',3,'performanceId',4],[],e,s,gg)
_(o8RB,ePSB)
}
var l9RB=_v()
_(c4RB,l9RB)
if(_oz(z,62,e,s,gg)){l9RB.wxVkey=1
var bQSB=_n('pre-sale')
_(l9RB,bQSB)
}
var a0RB=_v()
_(c4RB,a0RB)
if(_oz(z,63,e,s,gg)){a0RB.wxVkey=1
var oRSB=_mz(z,'privilege',['bind:btnClick',64,'isLogin',1,'validateResult',2],[],e,s,gg)
_(a0RB,oRSB)
}
var tASB=_v()
_(c4RB,tASB)
if(_oz(z,67,e,s,gg)){tASB.wxVkey=1
var xSSB=_mz(z,'grab-ticket',['categoryId',68,'modelStyle',1,'needPreInput',2,'needPreSelect',3,'prefillCompleted',4,'projectId',5],[],e,s,gg)
_(tASB,xSSB)
}
var eBSB=_v()
_(c4RB,eBSB)
if(_oz(z,74,e,s,gg)){eBSB.wxVkey=1
var oTSB=_mz(z,'comment',['bind:postComment',75,'bind:toMyCommentList',1,'commentInfo',2,'commentList',3,'isSeen',4,'isShowComment',5,'projectId',6,'scoreInfo',7,'tabCounts',8],[],e,s,gg)
_(eBSB,oTSB)
}
var bCSB=_v()
_(c4RB,bCSB)
if(_oz(z,84,e,s,gg)){bCSB.wxVkey=1
var fUSB=_mz(z,'want-to-see',['bind:onCollect',85,'isCollect',1,'userAvatarList',2,'wantToSeeCount',3],[],e,s,gg)
_(bCSB,fUSB)
}
var oDSB=_v()
_(c4RB,oDSB)
if(_oz(z,89,e,s,gg)){oDSB.wxVkey=1
var cVSB=_n('see-label')
_rz(z,cVSB,'relievedTagVO',90,e,s,gg)
_(oDSB,cVSB)
}
var xESB=_v()
_(c4RB,xESB)
if(_oz(z,91,e,s,gg)){xESB.wxVkey=1
var hWSB=_n('view')
_rz(z,hWSB,'class',92,e,s,gg)
var oXSB=_v()
_(hWSB,oXSB)
if(_oz(z,93,e,s,gg)){oXSB.wxVkey=1
var t3SB=_mz(z,'image',['class',94,'src',1],[],e,s,gg)
_(oXSB,t3SB)
}
var cYSB=_v()
_(hWSB,cYSB)
if(_oz(z,96,e,s,gg)){cYSB.wxVkey=1
var e4SB=_mz(z,'image',['class',97,'src',1],[],e,s,gg)
_(cYSB,e4SB)
}
var oZSB=_v()
_(hWSB,oZSB)
if(_oz(z,99,e,s,gg)){oZSB.wxVkey=1
var b5SB=_mz(z,'image',['class',100,'src',1],[],e,s,gg)
_(oZSB,b5SB)
}
var l1SB=_v()
_(hWSB,l1SB)
if(_oz(z,102,e,s,gg)){l1SB.wxVkey=1
var o6SB=_mz(z,'image',['class',103,'src',1],[],e,s,gg)
_(l1SB,o6SB)
}
var a2SB=_v()
_(hWSB,a2SB)
if(_oz(z,105,e,s,gg)){a2SB.wxVkey=1
var x7SB=_mz(z,'image',['class',106,'src',1],[],e,s,gg)
_(a2SB,x7SB)
}
var o8SB=_mz(z,'delay-notice',['class',108,'projectHandleVO',1],[],e,s,gg)
_(hWSB,o8SB)
oXSB.wxXCkey=1
cYSB.wxXCkey=1
oZSB.wxXCkey=1
l1SB.wxXCkey=1
a2SB.wxXCkey=1
_(xESB,hWSB)
}
var oFSB=_v()
_(c4RB,oFSB)
if(_oz(z,110,e,s,gg)){oFSB.wxVkey=1
var f9SB=_n('view')
_rz(z,f9SB,'class',111,e,s,gg)
var c0SB=_n('view')
_rz(z,c0SB,'class',112,e,s,gg)
var hATB=_n('view')
_rz(z,hATB,'class',113,e,s,gg)
var oBTB=_n('view')
_rz(z,oBTB,'class',114,e,s,gg)
var cCTB=_mz(z,'image',['class',115,'mode',1,'src',2],[],e,s,gg)
_(oBTB,cCTB)
_(hATB,oBTB)
var oDTB=_mz(z,'view',['bindtap',118,'class',1],[],e,s,gg)
var lETB=_oz(z,120,e,s,gg)
_(oDTB,lETB)
_(hATB,oDTB)
_(c0SB,hATB)
var aFTB=_n('view')
_rz(z,aFTB,'class',121,e,s,gg)
var tGTB=_v()
_(aFTB,tGTB)
if(_oz(z,122,e,s,gg)){tGTB.wxVkey=1
var oJTB=_n('view')
var oLTB=_n('view')
_rz(z,oLTB,'class',123,e,s,gg)
var fMTB=_n('view')
_rz(z,fMTB,'class',124,e,s,gg)
var cNTB=_oz(z,125,e,s,gg)
_(fMTB,cNTB)
_(oLTB,fMTB)
var hOTB=_n('view')
_rz(z,hOTB,'class',126,e,s,gg)
var oPTB=_n('view')
_rz(z,oPTB,'class',127,e,s,gg)
var cQTB=_oz(z,128,e,s,gg)
_(oPTB,cQTB)
_(hOTB,oPTB)
var oRTB=_n('view')
_rz(z,oRTB,'class',129,e,s,gg)
var lSTB=_oz(z,130,e,s,gg)
_(oRTB,lSTB)
_(hOTB,oRTB)
_(oLTB,hOTB)
_(oJTB,oLTB)
var xKTB=_v()
_(oJTB,xKTB)
if(_oz(z,131,e,s,gg)){xKTB.wxVkey=1
var aTTB=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',132,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var tUTB=_mz(z,'view',['class',136,'slot',1],[],e,s,gg)
var eVTB=_n('view')
_rz(z,eVTB,'class',138,e,s,gg)
var bWTB=_oz(z,139,e,s,gg)
_(eVTB,bWTB)
_(tUTB,eVTB)
var oXTB=_n('view')
_rz(z,oXTB,'class',140,e,s,gg)
var xYTB=_n('view')
_rz(z,xYTB,'class',141,e,s,gg)
var oZTB=_oz(z,142,e,s,gg)
_(xYTB,oZTB)
_(oXTB,xYTB)
var f1TB=_n('view')
_rz(z,f1TB,'class',143,e,s,gg)
var c2TB=_oz(z,144,e,s,gg)
_(f1TB,c2TB)
var h3TB=_n('span')
_rz(z,h3TB,'class',145,e,s,gg)
var o4TB=_oz(z,146,e,s,gg)
_(h3TB,o4TB)
_(f1TB,h3TB)
_(oXTB,f1TB)
_(tUTB,oXTB)
_(aTTB,tUTB)
var c5TB=_mz(z,'getphone-button',['bind:getPhoneNumber',147,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var o6TB=_mz(z,'view',['class',151,'slot',1],[],e,s,gg)
var l7TB=_n('view')
_rz(z,l7TB,'class',153,e,s,gg)
var a8TB=_oz(z,154,e,s,gg)
_(l7TB,a8TB)
_(o6TB,l7TB)
var t9TB=_n('view')
_rz(z,t9TB,'class',155,e,s,gg)
var e0TB=_n('view')
_rz(z,e0TB,'class',156,e,s,gg)
var bAUB=_oz(z,157,e,s,gg)
_(e0TB,bAUB)
_(t9TB,e0TB)
var oBUB=_n('view')
_rz(z,oBUB,'class',158,e,s,gg)
var xCUB=_oz(z,159,e,s,gg)
_(oBUB,xCUB)
var oDUB=_n('span')
_rz(z,oDUB,'class',160,e,s,gg)
var fEUB=_oz(z,161,e,s,gg)
_(oDUB,fEUB)
_(oBUB,oDUB)
_(t9TB,oBUB)
_(o6TB,t9TB)
_(c5TB,o6TB)
var cFUB=_mz(z,'view',['class',162,'slot',1],[],e,s,gg)
var hGUB=_n('view')
_rz(z,hGUB,'class',164,e,s,gg)
var oHUB=_oz(z,165,e,s,gg)
_(hGUB,oHUB)
_(cFUB,hGUB)
var cIUB=_n('view')
_rz(z,cIUB,'class',166,e,s,gg)
var oJUB=_n('view')
_rz(z,oJUB,'class',167,e,s,gg)
var lKUB=_oz(z,168,e,s,gg)
_(oJUB,lKUB)
_(cIUB,oJUB)
var aLUB=_n('view')
_rz(z,aLUB,'class',169,e,s,gg)
var tMUB=_oz(z,170,e,s,gg)
_(aLUB,tMUB)
var eNUB=_n('span')
_rz(z,eNUB,'class',171,e,s,gg)
var bOUB=_oz(z,172,e,s,gg)
_(eNUB,bOUB)
_(aLUB,eNUB)
_(cIUB,aLUB)
_(cFUB,cIUB)
_(c5TB,cFUB)
_(aTTB,c5TB)
_(xKTB,aTTB)
}
var oPUB=_n('view')
_rz(z,oPUB,'class',173,e,s,gg)
var xQUB=_n('view')
_rz(z,xQUB,'class',174,e,s,gg)
var oRUB=_oz(z,175,e,s,gg)
_(xQUB,oRUB)
_(oPUB,xQUB)
var fSUB=_n('view')
_rz(z,fSUB,'class',176,e,s,gg)
var cTUB=_n('view')
_rz(z,cTUB,'class',177,e,s,gg)
var hUUB=_oz(z,178,e,s,gg)
_(cTUB,hUUB)
_(fSUB,cTUB)
var oVUB=_n('view')
_rz(z,oVUB,'class',179,e,s,gg)
var cWUB=_oz(z,180,e,s,gg)
_(oVUB,cWUB)
_(fSUB,oVUB)
_(oPUB,fSUB)
_(oJTB,oPUB)
var oXUB=_n('view')
_rz(z,oXUB,'class',181,e,s,gg)
var lYUB=_n('view')
_rz(z,lYUB,'class',182,e,s,gg)
var aZUB=_oz(z,183,e,s,gg)
_(lYUB,aZUB)
_(oXUB,lYUB)
var t1UB=_n('view')
_rz(z,t1UB,'class',184,e,s,gg)
var e2UB=_n('view')
_rz(z,e2UB,'class',185,e,s,gg)
var b3UB=_oz(z,186,e,s,gg)
_(e2UB,b3UB)
_(t1UB,e2UB)
var o4UB=_n('view')
_rz(z,o4UB,'class',187,e,s,gg)
var x5UB=_oz(z,188,e,s,gg)
_(o4UB,x5UB)
_(t1UB,o4UB)
_(oXUB,t1UB)
_(oJTB,oXUB)
xKTB.wxXCkey=1
xKTB.wxXCkey=3
_(tGTB,oJTB)
}
var eHTB=_v()
_(aFTB,eHTB)
if(_oz(z,189,e,s,gg)){eHTB.wxVkey=1
var o6UB=_n('view')
var f7UB=_mz(z,'view',['bidntap',190,'class',1],[],e,s,gg)
var c8UB=_n('view')
_rz(z,c8UB,'class',192,e,s,gg)
var h9UB=_oz(z,193,e,s,gg)
_(c8UB,h9UB)
_(f7UB,c8UB)
var o0UB=_n('view')
_rz(z,o0UB,'class',194,e,s,gg)
var cAVB=_n('view')
_rz(z,cAVB,'class',195,e,s,gg)
var oBVB=_oz(z,196,e,s,gg)
_(cAVB,oBVB)
_(o0UB,cAVB)
var lCVB=_n('view')
_rz(z,lCVB,'class',197,e,s,gg)
var aDVB=_oz(z,198,e,s,gg)
_(lCVB,aDVB)
_(o0UB,lCVB)
_(f7UB,o0UB)
_(o6UB,f7UB)
var tEVB=_n('view')
_rz(z,tEVB,'class',199,e,s,gg)
var eFVB=_n('view')
_rz(z,eFVB,'class',200,e,s,gg)
var bGVB=_oz(z,201,e,s,gg)
_(eFVB,bGVB)
_(tEVB,eFVB)
var oHVB=_n('view')
_rz(z,oHVB,'class',202,e,s,gg)
var xIVB=_n('view')
_rz(z,xIVB,'class',203,e,s,gg)
var oJVB=_oz(z,204,e,s,gg)
_(xIVB,oJVB)
_(oHVB,xIVB)
var fKVB=_n('view')
_rz(z,fKVB,'class',205,e,s,gg)
var cLVB=_oz(z,206,e,s,gg)
_(fKVB,cLVB)
_(oHVB,fKVB)
_(tEVB,oHVB)
_(o6UB,tEVB)
_(eHTB,o6UB)
}
var bITB=_v()
_(aFTB,bITB)
if(_oz(z,207,e,s,gg)){bITB.wxVkey=1
var hMVB=_n('view')
var oNVB=_n('view')
_rz(z,oNVB,'class',208,e,s,gg)
var cOVB=_n('view')
_rz(z,cOVB,'class',209,e,s,gg)
var oPVB=_oz(z,210,e,s,gg)
_(cOVB,oPVB)
_(oNVB,cOVB)
var lQVB=_n('view')
_rz(z,lQVB,'class',211,e,s,gg)
var aRVB=_n('view')
_rz(z,aRVB,'class',212,e,s,gg)
var tSVB=_oz(z,213,e,s,gg)
_(aRVB,tSVB)
_(lQVB,aRVB)
var eTVB=_n('view')
_rz(z,eTVB,'class',214,e,s,gg)
var bUVB=_oz(z,215,e,s,gg)
_(eTVB,bUVB)
_(lQVB,eTVB)
_(oNVB,lQVB)
_(hMVB,oNVB)
var oVVB=_n('view')
_rz(z,oVVB,'class',216,e,s,gg)
var xWVB=_n('view')
_rz(z,xWVB,'class',217,e,s,gg)
var oXVB=_oz(z,218,e,s,gg)
_(xWVB,oXVB)
_(oVVB,xWVB)
var fYVB=_n('view')
_rz(z,fYVB,'class',219,e,s,gg)
var cZVB=_n('view')
_rz(z,cZVB,'class',220,e,s,gg)
var h1VB=_oz(z,221,e,s,gg)
_(cZVB,h1VB)
_(fYVB,cZVB)
var o2VB=_n('view')
_rz(z,o2VB,'class',222,e,s,gg)
var c3VB=_oz(z,223,e,s,gg)
_(o2VB,c3VB)
_(fYVB,o2VB)
var o4VB=_n('view')
_rz(z,o4VB,'class',224,e,s,gg)
var l5VB=_oz(z,225,e,s,gg)
_(o4VB,l5VB)
_(fYVB,o4VB)
var a6VB=_n('view')
_rz(z,a6VB,'class',226,e,s,gg)
var t7VB=_oz(z,227,e,s,gg)
_(a6VB,t7VB)
_(fYVB,a6VB)
_(oVVB,fYVB)
_(hMVB,oVVB)
_(bITB,hMVB)
}
tGTB.wxXCkey=1
tGTB.wxXCkey=3
eHTB.wxXCkey=1
bITB.wxXCkey=1
_(c0SB,aFTB)
_(f9SB,c0SB)
_(oFSB,f9SB)
}
var fGSB=_v()
_(c4RB,fGSB)
if(_oz(z,228,e,s,gg)){fGSB.wxVkey=1
var e8VB=_n('view')
_rz(z,e8VB,'class',229,e,s,gg)
var b9VB=_mz(z,'view',['bindtap',230,'class',1],[],e,s,gg)
var o0VB=_mz(z,'image',['class',232,'mode',1,'src',2],[],e,s,gg)
_(b9VB,o0VB)
_(e8VB,b9VB)
_(fGSB,e8VB)
}
var xAWB=_mz(z,'index-tab',['fixedTop',235,'id',1,'scrollWrapperId',2,'tabList',3],[],e,s,gg)
var fCWB=_mz(z,'view',['class',239,'id',1,'slot',2],[],e,s,gg)
var cDWB=_v()
_(fCWB,cDWB)
if(_oz(z,242,e,s,gg)){cDWB.wxVkey=1
var lIWB=_mz(z,'light',['bind:ready',243,'bind:statsView',1,'brightName',2,'componentId',3,'lightList',4],[],e,s,gg)
_(cDWB,lIWB)
}
var hEWB=_v()
_(fCWB,hEWB)
if(_oz(z,248,e,s,gg)){hEWB.wxVkey=1
var aJWB=_mz(z,'video-list',['bind:goToPhoto',249,'bind:goToVideo',1,'bind:previewPhotoStats',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'isAntiShake',6,'photoNum',7,'photoStageList',8,'videoList',9,'videoStageName',10],[],e,s,gg)
_(hEWB,aJWB)
}
var oFWB=_v()
_(fCWB,oFWB)
if(_oz(z,260,e,s,gg)){oFWB.wxVkey=1
var tKWB=_n('view')
_rz(z,tKWB,'class',261,e,s,gg)
var eLWB=_n('view')
_rz(z,eLWB,'class',262,e,s,gg)
var bMWB=_n('text')
_rz(z,bMWB,'class',263,e,s,gg)
var oNWB=_oz(z,264,e,s,gg)
_(bMWB,oNWB)
_(eLWB,bMWB)
_(tKWB,eLWB)
var xOWB=_n('view')
_rz(z,xOWB,'class',265,e,s,gg)
var oPWB=_mz(z,'kugou-music',['artistAvatar',266,'artistName',1,'bind:goToMusic',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'musicList',6],[],e,s,gg)
_(xOWB,oPWB)
_(tKWB,xOWB)
_(oFWB,tKWB)
}
var cGWB=_v()
_(fCWB,cGWB)
if(_oz(z,273,e,s,gg)){cGWB.wxVkey=1
var fQWB=_mz(z,'show-rich-text',['bind:ready',274,'componentId',1,'detail',2,'isRichTextSupported',3,'isShow',4,'title',5],[],e,s,gg)
_(cGWB,fQWB)
}
var oHWB=_v()
_(fCWB,oHWB)
if(_oz(z,280,e,s,gg)){oHWB.wxVkey=1
var cRWB=_mz(z,'fold-mask',['bind:toggleFoldMask',281,'foldStatus',1,'id',2,'isDetail',3],[],e,s,gg)
_(oHWB,cRWB)
}
cDWB.wxXCkey=1
cDWB.wxXCkey=3
hEWB.wxXCkey=1
hEWB.wxXCkey=3
oFWB.wxXCkey=1
oFWB.wxXCkey=3
cGWB.wxXCkey=1
cGWB.wxXCkey=3
oHWB.wxXCkey=1
oHWB.wxXCkey=3
_(xAWB,fCWB)
var oBWB=_v()
_(xAWB,oBWB)
if(_oz(z,285,e,s,gg)){oBWB.wxVkey=1
var hSWB=_mz(z,'view',['componentId',286,'id',1,'slot',2],[],e,s,gg)
var oTWB=_v()
_(hSWB,oTWB)
if(_oz(z,289,e,s,gg)){oTWB.wxVkey=1
var cUWB=_n('view')
_rz(z,cUWB,'class',290,e,s,gg)
var oVWB=_n('view')
_rz(z,oVWB,'class',291,e,s,gg)
var aXWB=_n('span')
_rz(z,aXWB,'class',292,e,s,gg)
var tYWB=_oz(z,293,e,s,gg)
_(aXWB,tYWB)
_(oVWB,aXWB)
var lWWB=_v()
_(oVWB,lWWB)
if(_oz(z,294,e,s,gg)){lWWB.wxVkey=1
var eZWB=_mz(z,'view',['bindtap',295,'class',1],[],e,s,gg)
var b1WB=_oz(z,297,e,s,gg)
_(eZWB,b1WB)
_(lWWB,eZWB)
}
lWWB.wxXCkey=1
_(cUWB,oVWB)
var o2WB=_v()
_(cUWB,o2WB)
var x3WB=function(f5WB,o4WB,c6WB,gg){
var o8WB=_mz(z,'comment-item',['bind:statsHandler',299,'commentData',1,'key',2,'noTopWarn',3],[],f5WB,o4WB,gg)
_(c6WB,o8WB)
return c6WB
}
o2WB.wxXCkey=4
_2z(z,298,x3WB,e,s,gg,o2WB,'item','index','')
var c9WB=_n('view')
_rz(z,c9WB,'class',303,e,s,gg)
var o0WB=_n('span')
_rz(z,o0WB,'bindtap',304,e,s,gg)
var lAXB=_oz(z,305,e,s,gg)
_(o0WB,lAXB)
_(c9WB,o0WB)
var aBXB=_mz(z,'image',['class',306,'src',1],[],e,s,gg)
_(c9WB,aBXB)
_(cUWB,c9WB)
_(oTWB,cUWB)
}
oTWB.wxXCkey=1
oTWB.wxXCkey=3
_(oBWB,hSWB)
}
var tCXB=_mz(z,'view',['class',308,'id',1,'slot',2],[],e,s,gg)
var eDXB=_v()
_(tCXB,eDXB)
if(_oz(z,311,e,s,gg)){eDXB.wxVkey=1
var xGXB=_mz(z,'buy-instruction',['bind:ready',312,'bind:showBuyInstructionClickStats',1,'bind:showBuyInstructionViewStats',2,'class',3,'ticketNotes',4],[],e,s,gg)
_(eDXB,xGXB)
}
var bEXB=_v()
_(tCXB,bEXB)
if(_oz(z,317,e,s,gg)){bEXB.wxVkey=1
var oHXB=_mz(z,'show-rich-text',['bind:ready',318,'componentId',1,'detail',2,'isRichTextSupported',3,'title',4],[],e,s,gg)
_(bEXB,oHXB)
}
var oFXB=_v()
_(tCXB,oFXB)
if(_oz(z,323,e,s,gg)){oFXB.wxVkey=1
var fIXB=_mz(z,'fold-mask',['bind:toggleFoldMask',324,'foldStatus',1,'id',2,'isDetail',3],[],e,s,gg)
_(oFXB,fIXB)
}
eDXB.wxXCkey=1
eDXB.wxXCkey=3
bEXB.wxXCkey=1
bEXB.wxXCkey=3
oFXB.wxXCkey=1
oFXB.wxXCkey=3
_(xAWB,tCXB)
var cJXB=_mz(z,'view',['id',328,'slot',1],[],e,s,gg)
var oLXB=_n('view')
var cMXB=_v()
_(oLXB,cMXB)
if(_oz(z,330,e,s,gg)){cMXB.wxVkey=1
var oNXB=_mz(z,'goods-list',['payload',331,'projectName',1,'shopName',2],[],e,s,gg)
_(cMXB,oNXB)
}
cMXB.wxXCkey=1
cMXB.wxXCkey=3
_(cJXB,oLXB)
var lOXB=_mz(z,'view',['class',334,'id',1],[],e,s,gg)
var aPXB=_v()
_(lOXB,aPXB)
if(_oz(z,336,e,s,gg)){aPXB.wxVkey=1
var tQXB=_mz(z,'recommand-for-u',['bind:goItemDetailStats',337,'bind:ready',1,'bind:statsView',2,'componentId',3,'recommendPerformances',4,'redir',5],[],e,s,gg)
_(aPXB,tQXB)
}
aPXB.wxXCkey=1
aPXB.wxXCkey=3
_(cJXB,lOXB)
var hKXB=_v()
_(cJXB,hKXB)
if(_oz(z,343,e,s,gg)){hKXB.wxVkey=1
var eRXB=_n('view')
_rz(z,eRXB,'class',344,e,s,gg)
_(hKXB,eRXB)
}
hKXB.wxXCkey=1
_(xAWB,cJXB)
oBWB.wxXCkey=1
oBWB.wxXCkey=3
_(c4RB,xAWB)
o8RB.wxXCkey=1
o8RB.wxXCkey=3
l9RB.wxXCkey=1
l9RB.wxXCkey=3
a0RB.wxXCkey=1
a0RB.wxXCkey=3
tASB.wxXCkey=1
tASB.wxXCkey=3
eBSB.wxXCkey=1
eBSB.wxXCkey=3
bCSB.wxXCkey=1
bCSB.wxXCkey=3
oDSB.wxXCkey=1
oDSB.wxXCkey=3
xESB.wxXCkey=1
xESB.wxXCkey=3
oFSB.wxXCkey=1
oFSB.wxXCkey=3
fGSB.wxXCkey=1
}
var h5RB=_v()
_(o2RB,h5RB)
if(_oz(z,345,e,s,gg)){h5RB.wxVkey=1
var c1XB=_mz(z,'view',['class',346,'id',1],[],e,s,gg)
var o2XB=_v()
_(c1XB,o2XB)
if(_oz(z,348,e,s,gg)){o2XB.wxVkey=1
var l3XB=_mz(z,'image',['class',349,'src',1],[],e,s,gg)
_(o2XB,l3XB)
}
else{o2XB.wxVkey=2
var a4XB=_n('view')
_rz(z,a4XB,'class',351,e,s,gg)
_(o2XB,a4XB)
}
var t5XB=_n('view')
_rz(z,t5XB,'class',352,e,s,gg)
var hCYB=_mz(z,'image',['bindtap',353,'class',1,'src',2],[],e,s,gg)
_(t5XB,hCYB)
var oDYB=_mz(z,'header-info',['bind:statsView',356,'performance',1,'pixelRatio',2,'projectType',3],[],e,s,gg)
var cEYB=_v()
_(oDYB,cEYB)
if(_oz(z,360,e,s,gg)){cEYB.wxVkey=1
var oFYB=_n('view')
_rz(z,oFYB,'class',361,e,s,gg)
var lGYB=_n('view')
_rz(z,lGYB,'class',362,e,s,gg)
var aHYB=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',363,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var tIYB=_mz(z,'view',['class',375,'slot',1],[],e,s,gg)
var eJYB=_v()
_(tIYB,eJYB)
var bKYB=_oz(z,378,e,s,gg)
var oLYB=_gd(x[0],bKYB,e_,d_)
if(oLYB){
var xMYB=_1z(z,377,e,s,gg) || {}
var cur_globalf=gg.f
eJYB.wxXCkey=3
oLYB(xMYB,xMYB,eJYB,gg)
gg.f=cur_globalf
}
else _w(bKYB,x[0],1,16133)
_(aHYB,tIYB)
var oNYB=_mz(z,'button',['bindgetphonenumber',379,'bindtap',1,'class',2,'openType',3,'slot',4],[],e,s,gg)
var fOYB=_v()
_(oNYB,fOYB)
var cPYB=_oz(z,385,e,s,gg)
var hQYB=_gd(x[0],cPYB,e_,d_)
if(hQYB){
var oRYB=_1z(z,384,e,s,gg) || {}
var cur_globalf=gg.f
fOYB.wxXCkey=3
hQYB(oRYB,oRYB,fOYB,gg)
gg.f=cur_globalf
}
else _w(cPYB,x[0],1,16440)
_(aHYB,oNYB)
_(lGYB,aHYB)
_(oFYB,lGYB)
var cSYB=_n('view')
_rz(z,cSYB,'class',386,e,s,gg)
var oTYB=_mz(z,'button',['bindtap',387,'class',1,'data-name',2],[],e,s,gg)
var lUYB=_v()
_(oTYB,lUYB)
if(_oz(z,390,e,s,gg)){lUYB.wxVkey=1
var aVYB=_mz(z,'image',['class',391,'src',1],[],e,s,gg)
_(lUYB,aVYB)
}
else{lUYB.wxVkey=2
var tWYB=_mz(z,'image',['class',393,'src',1],[],e,s,gg)
_(lUYB,tWYB)
}
var eXYB=_n('text')
var bYYB=_oz(z,395,e,s,gg)
_(eXYB,bYYB)
_(oTYB,eXYB)
lUYB.wxXCkey=1
_(cSYB,oTYB)
_(oFYB,cSYB)
_(cEYB,oFYB)
}
cEYB.wxXCkey=1
cEYB.wxXCkey=3
_(t5XB,oDYB)
var e6XB=_v()
_(t5XB,e6XB)
if(_oz(z,396,e,s,gg)){e6XB.wxVkey=1
var oZYB=_mz(z,'comment-score-card',['commentList',397,'id',1,'isGameProject',2,'isShowComment',3,'projectId',4,'scoreInfo',5,'tabCounts',6],[],e,s,gg)
_(e6XB,oZYB)
}
var b7XB=_v()
_(t5XB,b7XB)
if(_oz(z,404,e,s,gg)){b7XB.wxVkey=1
var x1YB=_n('view')
_rz(z,x1YB,'class',405,e,s,gg)
var o2YB=_mz(z,'venue-address',['address',406,'bind:statsOpenGuide',1,'bind:statsOpenMap',2,'city',3,'guideInfo',4,'latitude',5,'longitude',6,'name',7,'showTime',8],[],e,s,gg)
_(x1YB,o2YB)
_(b7XB,x1YB)
}
var o8XB=_v()
_(t5XB,o8XB)
if(_oz(z,415,e,s,gg)){o8XB.wxVkey=1
var f3YB=_n('view')
_rz(z,f3YB,'class',416,e,s,gg)
var c4YB=_v()
_(f3YB,c4YB)
var h5YB=function(c7YB,o6YB,o8YB,gg){
var a0YB=_mz(z,'view',['bindtap',420,'class',1],[],c7YB,o6YB,gg)
var tAZB=_v()
_(a0YB,tAZB)
if(_oz(z,422,c7YB,o6YB,gg)){tAZB.wxVkey=1
var hIZB=_n('image')
_rz(z,hIZB,'src',423,c7YB,o6YB,gg)
_(tAZB,hIZB)
}
var eBZB=_v()
_(a0YB,eBZB)
if(_oz(z,424,c7YB,o6YB,gg)){eBZB.wxVkey=1
var oJZB=_n('image')
_rz(z,oJZB,'src',425,c7YB,o6YB,gg)
_(eBZB,oJZB)
}
var bCZB=_v()
_(a0YB,bCZB)
if(_oz(z,426,c7YB,o6YB,gg)){bCZB.wxVkey=1
var cKZB=_n('image')
_rz(z,cKZB,'src',427,c7YB,o6YB,gg)
_(bCZB,cKZB)
}
var oDZB=_v()
_(a0YB,oDZB)
if(_oz(z,428,c7YB,o6YB,gg)){oDZB.wxVkey=1
var oLZB=_n('image')
_rz(z,oLZB,'src',429,c7YB,o6YB,gg)
_(oDZB,oLZB)
}
var xEZB=_v()
_(a0YB,xEZB)
if(_oz(z,430,c7YB,o6YB,gg)){xEZB.wxVkey=1
var lMZB=_n('image')
_rz(z,lMZB,'src',431,c7YB,o6YB,gg)
_(xEZB,lMZB)
}
var oFZB=_v()
_(a0YB,oFZB)
if(_oz(z,432,c7YB,o6YB,gg)){oFZB.wxVkey=1
var aNZB=_n('image')
_rz(z,aNZB,'src',433,c7YB,o6YB,gg)
_(oFZB,aNZB)
}
var fGZB=_v()
_(a0YB,fGZB)
if(_oz(z,434,c7YB,o6YB,gg)){fGZB.wxVkey=1
var tOZB=_n('image')
_rz(z,tOZB,'src',435,c7YB,o6YB,gg)
_(fGZB,tOZB)
}
var cHZB=_v()
_(a0YB,cHZB)
if(_oz(z,436,c7YB,o6YB,gg)){cHZB.wxVkey=1
var ePZB=_n('image')
_rz(z,ePZB,'src',437,c7YB,o6YB,gg)
_(cHZB,ePZB)
}
var bQZB=_n('text')
var oRZB=_oz(z,438,c7YB,o6YB,gg)
_(bQZB,oRZB)
_(a0YB,bQZB)
tAZB.wxXCkey=1
eBZB.wxXCkey=1
bCZB.wxXCkey=1
oDZB.wxXCkey=1
xEZB.wxXCkey=1
oFZB.wxXCkey=1
fGZB.wxXCkey=1
cHZB.wxXCkey=1
_(o8YB,a0YB)
return o8YB
}
c4YB.wxXCkey=2
_2z(z,418,h5YB,e,s,gg,c4YB,'serviceTitleItem','index','type')
_(o8XB,f3YB)
}
var x9XB=_v()
_(t5XB,x9XB)
if(_oz(z,439,e,s,gg)){x9XB.wxVkey=1
var xSZB=_n('view')
_rz(z,xSZB,'class',440,e,s,gg)
var oTZB=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',441,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var fUZB=_mz(z,'view',['class',453,'slot',1],[],e,s,gg)
var cVZB=_v()
_(fUZB,cVZB)
var hWZB=_oz(z,456,e,s,gg)
var oXZB=_gd(x[0],hWZB,e_,d_)
if(oXZB){
var cYZB=_1z(z,455,e,s,gg) || {}
var cur_globalf=gg.f
cVZB.wxXCkey=3
oXZB(cYZB,cYZB,cVZB,gg)
gg.f=cur_globalf
}
else _w(hWZB,x[0],1,19837)
_(oTZB,fUZB)
var oZZB=_mz(z,'button',['bindgetphonenumber',457,'bindtap',1,'class',2,'openType',3,'slot',4],[],e,s,gg)
var l1ZB=_v()
_(oZZB,l1ZB)
var a2ZB=_oz(z,463,e,s,gg)
var t3ZB=_gd(x[0],a2ZB,e_,d_)
if(t3ZB){
var e4ZB=_1z(z,462,e,s,gg) || {}
var cur_globalf=gg.f
l1ZB.wxXCkey=3
t3ZB(e4ZB,e4ZB,l1ZB,gg)
gg.f=cur_globalf
}
else _w(a2ZB,x[0],1,20144)
_(oTZB,oZZB)
_(xSZB,oTZB)
var b5ZB=_n('view')
_rz(z,b5ZB,'class',464,e,s,gg)
var o6ZB=_mz(z,'button',['bindtap',465,'class',1,'data-name',2],[],e,s,gg)
var x7ZB=_v()
_(o6ZB,x7ZB)
if(_oz(z,468,e,s,gg)){x7ZB.wxVkey=1
var o8ZB=_mz(z,'image',['class',469,'src',1],[],e,s,gg)
_(x7ZB,o8ZB)
}
else{x7ZB.wxVkey=2
var f9ZB=_mz(z,'image',['class',471,'src',1],[],e,s,gg)
_(x7ZB,f9ZB)
}
var c0ZB=_n('text')
var hA1B=_oz(z,473,e,s,gg)
_(c0ZB,hA1B)
_(o6ZB,c0ZB)
x7ZB.wxXCkey=1
_(b5ZB,o6ZB)
_(xSZB,b5ZB)
_(x9XB,xSZB)
}
var o0XB=_v()
_(t5XB,o0XB)
if(_oz(z,474,e,s,gg)){o0XB.wxVkey=1
var oB1B=_mz(z,'fold-card',['contentTxt',475,'label',1],[],e,s,gg)
_(o0XB,oB1B)
}
var fAYB=_v()
_(t5XB,fAYB)
if(_oz(z,477,e,s,gg)){fAYB.wxVkey=1
var cC1B=_n('npc-list')
_rz(z,cC1B,'list',478,e,s,gg)
_(fAYB,cC1B)
}
var cBYB=_v()
_(t5XB,cBYB)
if(_oz(z,479,e,s,gg)){cBYB.wxVkey=1
var oD1B=_mz(z,'video-list',['bind:goToPhoto',480,'bind:goToVideo',1,'bind:previewPhotoStats',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'isAntiShake',6,'isGameProject',7,'photoNum',8,'photoStageList',9,'videoList',10,'videoStageName',11],[],e,s,gg)
_(cBYB,oD1B)
}
e6XB.wxXCkey=1
e6XB.wxXCkey=3
b7XB.wxXCkey=1
b7XB.wxXCkey=3
o8XB.wxXCkey=1
x9XB.wxXCkey=1
x9XB.wxXCkey=3
o0XB.wxXCkey=1
o0XB.wxXCkey=3
fAYB.wxXCkey=1
fAYB.wxXCkey=3
cBYB.wxXCkey=1
cBYB.wxXCkey=3
_(c1XB,t5XB)
o2XB.wxXCkey=1
_(h5RB,c1XB)
var bSXB=_v()
_(h5RB,bSXB)
if(_oz(z,492,e,s,gg)){bSXB.wxVkey=1
var lE1B=_n('see-label')
_rz(z,lE1B,'relievedTagVO',493,e,s,gg)
_(bSXB,lE1B)
}
var oTXB=_v()
_(h5RB,oTXB)
if(_oz(z,494,e,s,gg)){oTXB.wxVkey=1
var aF1B=_n('view')
_rz(z,aF1B,'class',495,e,s,gg)
var tG1B=_v()
_(aF1B,tG1B)
if(_oz(z,496,e,s,gg)){tG1B.wxVkey=1
var oL1B=_mz(z,'image',['class',497,'src',1],[],e,s,gg)
_(tG1B,oL1B)
}
var eH1B=_v()
_(aF1B,eH1B)
if(_oz(z,499,e,s,gg)){eH1B.wxVkey=1
var fM1B=_mz(z,'image',['class',500,'src',1],[],e,s,gg)
_(eH1B,fM1B)
}
var bI1B=_v()
_(aF1B,bI1B)
if(_oz(z,502,e,s,gg)){bI1B.wxVkey=1
var cN1B=_mz(z,'image',['class',503,'src',1],[],e,s,gg)
_(bI1B,cN1B)
}
var oJ1B=_v()
_(aF1B,oJ1B)
if(_oz(z,505,e,s,gg)){oJ1B.wxVkey=1
var hO1B=_mz(z,'image',['class',506,'src',1],[],e,s,gg)
_(oJ1B,hO1B)
}
var xK1B=_v()
_(aF1B,xK1B)
if(_oz(z,508,e,s,gg)){xK1B.wxVkey=1
var oP1B=_mz(z,'image',['class',509,'src',1],[],e,s,gg)
_(xK1B,oP1B)
}
var cQ1B=_mz(z,'delay-notice',['class',511,'projectHandleVO',1],[],e,s,gg)
_(aF1B,cQ1B)
tG1B.wxXCkey=1
eH1B.wxXCkey=1
bI1B.wxXCkey=1
oJ1B.wxXCkey=1
xK1B.wxXCkey=1
_(oTXB,aF1B)
}
var xUXB=_v()
_(h5RB,xUXB)
if(_oz(z,513,e,s,gg)){xUXB.wxVkey=1
var oR1B=_n('view')
_rz(z,oR1B,'class',514,e,s,gg)
var lS1B=_n('view')
_rz(z,lS1B,'class',515,e,s,gg)
var aT1B=_n('view')
_rz(z,aT1B,'class',516,e,s,gg)
var tU1B=_n('image')
_rz(z,tU1B,'src',517,e,s,gg)
_(aT1B,tU1B)
_(lS1B,aT1B)
var eV1B=_n('view')
_rz(z,eV1B,'class',518,e,s,gg)
var bW1B=_oz(z,519,e,s,gg)
_(eV1B,bW1B)
_(lS1B,eV1B)
_(oR1B,lS1B)
_(xUXB,oR1B)
}
var oVXB=_v()
_(h5RB,oVXB)
if(_oz(z,520,e,s,gg)){oVXB.wxVkey=1
var oX1B=_n('view')
_rz(z,oX1B,'class',521,e,s,gg)
var xY1B=_n('view')
_rz(z,xY1B,'class',522,e,s,gg)
var oZ1B=_n('view')
_rz(z,oZ1B,'class',523,e,s,gg)
var f11B=_mz(z,'image',['class',524,'src',1],[],e,s,gg)
_(oZ1B,f11B)
_(xY1B,oZ1B)
var c21B=_n('view')
_rz(z,c21B,'class',526,e,s,gg)
var h31B=_v()
_(c21B,h31B)
if(_oz(z,527,e,s,gg)){h31B.wxVkey=1
var o61B=_n('view')
_rz(z,o61B,'class',528,e,s,gg)
var l71B=_n('view')
_rz(z,l71B,'class',529,e,s,gg)
var a81B=_n('view')
_(l71B,a81B)
_(o61B,l71B)
var t91B=_n('view')
_rz(z,t91B,'class',530,e,s,gg)
var e01B=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',531,'class',1,'isLogin',2],[],e,s,gg)
var bA2B=_mz(z,'view',['class',534,'slot',1],[],e,s,gg)
var oB2B=_n('view')
_rz(z,oB2B,'class',536,e,s,gg)
var xC2B=_oz(z,537,e,s,gg)
_(oB2B,xC2B)
_(bA2B,oB2B)
_(e01B,bA2B)
var oD2B=_mz(z,'button',['bindgetphonenumber',538,'bindtap',1,'class',2,'data-beforeSale',3,'openType',4,'slot',5],[],e,s,gg)
var fE2B=_n('view')
_rz(z,fE2B,'class',544,e,s,gg)
var cF2B=_oz(z,545,e,s,gg)
_(fE2B,cF2B)
var hG2B=_n('text')
_rz(z,hG2B,'class',546,e,s,gg)
var oH2B=_oz(z,547,e,s,gg)
_(hG2B,oH2B)
_(fE2B,hG2B)
var cI2B=_mz(z,'image',['class',548,'src',1],[],e,s,gg)
_(fE2B,cI2B)
_(oD2B,fE2B)
_(e01B,oD2B)
_(t91B,e01B)
_(o61B,t91B)
_(h31B,o61B)
}
var o41B=_v()
_(c21B,o41B)
if(_oz(z,550,e,s,gg)){o41B.wxVkey=1
var oJ2B=_n('view')
_rz(z,oJ2B,'class',551,e,s,gg)
var lK2B=_n('view')
_rz(z,lK2B,'class',552,e,s,gg)
var aL2B=_n('view')
_(lK2B,aL2B)
_(oJ2B,lK2B)
var tM2B=_n('view')
_rz(z,tM2B,'class',553,e,s,gg)
var eN2B=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',554,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var bO2B=_mz(z,'view',['class',558,'slot',1],[],e,s,gg)
var oP2B=_v()
_(bO2B,oP2B)
if(_oz(z,560,e,s,gg)){oP2B.wxVkey=1
var xQ2B=_mz(z,'fill-info',['bind:statsView',561,'flag',1,'id',2,'pid',3],[],e,s,gg)
_(oP2B,xQ2B)
}
oP2B.wxXCkey=1
oP2B.wxXCkey=3
_(eN2B,bO2B)
var oR2B=_mz(z,'button',['bindgetphonenumber',565,'bindtap',1,'class',2,'openType',3,'slot',4],[],e,s,gg)
var fS2B=_v()
_(oR2B,fS2B)
if(_oz(z,570,e,s,gg)){fS2B.wxVkey=1
var cT2B=_mz(z,'fill-info',['bind:statsView',571,'flag',1,'id',2,'pid',3],[],e,s,gg)
_(fS2B,cT2B)
}
fS2B.wxXCkey=1
fS2B.wxXCkey=3
_(eN2B,oR2B)
_(tM2B,eN2B)
_(oJ2B,tM2B)
_(o41B,oJ2B)
}
var c51B=_v()
_(c21B,c51B)
if(_oz(z,575,e,s,gg)){c51B.wxVkey=1
var hU2B=_n('view')
_rz(z,hU2B,'class',576,e,s,gg)
var oV2B=_n('view')
_rz(z,oV2B,'class',577,e,s,gg)
var cW2B=_n('view')
_(oV2B,cW2B)
_(hU2B,oV2B)
var oX2B=_n('view')
_rz(z,oX2B,'class',578,e,s,gg)
var lY2B=_oz(z,579,e,s,gg)
_(oX2B,lY2B)
_(hU2B,oX2B)
_(c51B,hU2B)
}
var aZ2B=_n('view')
_rz(z,aZ2B,'class',580,e,s,gg)
var t12B=_n('view')
_rz(z,t12B,'class',581,e,s,gg)
var e22B=_n('view')
_(t12B,e22B)
_(aZ2B,t12B)
var b32B=_n('view')
_rz(z,b32B,'class',582,e,s,gg)
var o42B=_oz(z,583,e,s,gg)
_(b32B,o42B)
_(aZ2B,b32B)
_(c21B,aZ2B)
h31B.wxXCkey=1
h31B.wxXCkey=3
o41B.wxXCkey=1
o41B.wxXCkey=3
c51B.wxXCkey=1
_(xY1B,c21B)
_(oX1B,xY1B)
_(oVXB,oX1B)
}
var fWXB=_v()
_(h5RB,fWXB)
if(_oz(z,584,e,s,gg)){fWXB.wxVkey=1
var x52B=_n('view')
_rz(z,x52B,'class',585,e,s,gg)
var o62B=_n('view')
_rz(z,o62B,'class',586,e,s,gg)
var f72B=_n('view')
_rz(z,f72B,'class',587,e,s,gg)
var c82B=_n('view')
_rz(z,c82B,'class',588,e,s,gg)
var h92B=_mz(z,'image',['class',589,'mode',1,'src',2],[],e,s,gg)
_(c82B,h92B)
_(f72B,c82B)
var o02B=_mz(z,'view',['bindtap',592,'class',1],[],e,s,gg)
var cA3B=_oz(z,594,e,s,gg)
_(o02B,cA3B)
_(f72B,o02B)
_(o62B,f72B)
var oB3B=_n('view')
_rz(z,oB3B,'class',595,e,s,gg)
var lC3B=_v()
_(oB3B,lC3B)
if(_oz(z,596,e,s,gg)){lC3B.wxVkey=1
var eF3B=_n('view')
var oH3B=_n('view')
_rz(z,oH3B,'class',597,e,s,gg)
var xI3B=_n('view')
_rz(z,xI3B,'class',598,e,s,gg)
var oJ3B=_oz(z,599,e,s,gg)
_(xI3B,oJ3B)
_(oH3B,xI3B)
var fK3B=_n('view')
_rz(z,fK3B,'class',600,e,s,gg)
var cL3B=_n('view')
_rz(z,cL3B,'class',601,e,s,gg)
var hM3B=_oz(z,602,e,s,gg)
_(cL3B,hM3B)
_(fK3B,cL3B)
var oN3B=_n('view')
_rz(z,oN3B,'class',603,e,s,gg)
var cO3B=_oz(z,604,e,s,gg)
_(oN3B,cO3B)
_(fK3B,oN3B)
_(oH3B,fK3B)
_(eF3B,oH3B)
var bG3B=_v()
_(eF3B,bG3B)
if(_oz(z,605,e,s,gg)){bG3B.wxVkey=1
var oP3B=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',606,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var lQ3B=_mz(z,'view',['class',610,'slot',1],[],e,s,gg)
var aR3B=_n('view')
_rz(z,aR3B,'class',612,e,s,gg)
var tS3B=_oz(z,613,e,s,gg)
_(aR3B,tS3B)
_(lQ3B,aR3B)
var eT3B=_n('view')
_rz(z,eT3B,'class',614,e,s,gg)
var bU3B=_n('view')
_rz(z,bU3B,'class',615,e,s,gg)
var oV3B=_oz(z,616,e,s,gg)
_(bU3B,oV3B)
_(eT3B,bU3B)
var xW3B=_n('view')
_rz(z,xW3B,'class',617,e,s,gg)
var oX3B=_oz(z,618,e,s,gg)
_(xW3B,oX3B)
var fY3B=_n('span')
_rz(z,fY3B,'class',619,e,s,gg)
var cZ3B=_oz(z,620,e,s,gg)
_(fY3B,cZ3B)
_(xW3B,fY3B)
_(eT3B,xW3B)
_(lQ3B,eT3B)
_(oP3B,lQ3B)
var h13B=_mz(z,'getphone-button',['bind:getPhoneNumber',621,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var o23B=_mz(z,'view',['class',625,'slot',1],[],e,s,gg)
var c33B=_n('view')
_rz(z,c33B,'class',627,e,s,gg)
var o43B=_oz(z,628,e,s,gg)
_(c33B,o43B)
_(o23B,c33B)
var l53B=_n('view')
_rz(z,l53B,'class',629,e,s,gg)
var a63B=_n('view')
_rz(z,a63B,'class',630,e,s,gg)
var t73B=_oz(z,631,e,s,gg)
_(a63B,t73B)
_(l53B,a63B)
var e83B=_n('view')
_rz(z,e83B,'class',632,e,s,gg)
var b93B=_oz(z,633,e,s,gg)
_(e83B,b93B)
var o03B=_n('span')
_rz(z,o03B,'class',634,e,s,gg)
var xA4B=_oz(z,635,e,s,gg)
_(o03B,xA4B)
_(e83B,o03B)
_(l53B,e83B)
_(o23B,l53B)
_(h13B,o23B)
var oB4B=_mz(z,'view',['class',636,'slot',1],[],e,s,gg)
var fC4B=_n('view')
_rz(z,fC4B,'class',638,e,s,gg)
var cD4B=_oz(z,639,e,s,gg)
_(fC4B,cD4B)
_(oB4B,fC4B)
var hE4B=_n('view')
_rz(z,hE4B,'class',640,e,s,gg)
var oF4B=_n('view')
_rz(z,oF4B,'class',641,e,s,gg)
var cG4B=_oz(z,642,e,s,gg)
_(oF4B,cG4B)
_(hE4B,oF4B)
var oH4B=_n('view')
_rz(z,oH4B,'class',643,e,s,gg)
var lI4B=_oz(z,644,e,s,gg)
_(oH4B,lI4B)
var aJ4B=_n('span')
_rz(z,aJ4B,'class',645,e,s,gg)
var tK4B=_oz(z,646,e,s,gg)
_(aJ4B,tK4B)
_(oH4B,aJ4B)
_(hE4B,oH4B)
_(oB4B,hE4B)
_(h13B,oB4B)
_(oP3B,h13B)
_(bG3B,oP3B)
}
var eL4B=_n('view')
_rz(z,eL4B,'class',647,e,s,gg)
var bM4B=_n('view')
_rz(z,bM4B,'class',648,e,s,gg)
var oN4B=_oz(z,649,e,s,gg)
_(bM4B,oN4B)
_(eL4B,bM4B)
var xO4B=_n('view')
_rz(z,xO4B,'class',650,e,s,gg)
var oP4B=_n('view')
_rz(z,oP4B,'class',651,e,s,gg)
var fQ4B=_oz(z,652,e,s,gg)
_(oP4B,fQ4B)
_(xO4B,oP4B)
var cR4B=_n('view')
_rz(z,cR4B,'class',653,e,s,gg)
var hS4B=_oz(z,654,e,s,gg)
_(cR4B,hS4B)
_(xO4B,cR4B)
_(eL4B,xO4B)
_(eF3B,eL4B)
var oT4B=_n('view')
_rz(z,oT4B,'class',655,e,s,gg)
var cU4B=_n('view')
_rz(z,cU4B,'class',656,e,s,gg)
var oV4B=_oz(z,657,e,s,gg)
_(cU4B,oV4B)
_(oT4B,cU4B)
var lW4B=_n('view')
_rz(z,lW4B,'class',658,e,s,gg)
var aX4B=_n('view')
_rz(z,aX4B,'class',659,e,s,gg)
var tY4B=_oz(z,660,e,s,gg)
_(aX4B,tY4B)
_(lW4B,aX4B)
var eZ4B=_n('view')
_rz(z,eZ4B,'class',661,e,s,gg)
var b14B=_oz(z,662,e,s,gg)
_(eZ4B,b14B)
_(lW4B,eZ4B)
_(oT4B,lW4B)
_(eF3B,oT4B)
bG3B.wxXCkey=1
bG3B.wxXCkey=3
_(lC3B,eF3B)
}
var aD3B=_v()
_(oB3B,aD3B)
if(_oz(z,663,e,s,gg)){aD3B.wxVkey=1
var o24B=_n('view')
var x34B=_mz(z,'view',['bidntap',664,'class',1],[],e,s,gg)
var o44B=_n('view')
_rz(z,o44B,'class',666,e,s,gg)
var f54B=_oz(z,667,e,s,gg)
_(o44B,f54B)
_(x34B,o44B)
var c64B=_n('view')
_rz(z,c64B,'class',668,e,s,gg)
var h74B=_n('view')
_rz(z,h74B,'class',669,e,s,gg)
var o84B=_oz(z,670,e,s,gg)
_(h74B,o84B)
_(c64B,h74B)
var c94B=_n('view')
_rz(z,c94B,'class',671,e,s,gg)
var o04B=_oz(z,672,e,s,gg)
_(c94B,o04B)
_(c64B,c94B)
_(x34B,c64B)
_(o24B,x34B)
var lA5B=_n('view')
_rz(z,lA5B,'class',673,e,s,gg)
var aB5B=_n('view')
_rz(z,aB5B,'class',674,e,s,gg)
var tC5B=_oz(z,675,e,s,gg)
_(aB5B,tC5B)
_(lA5B,aB5B)
var eD5B=_n('view')
_rz(z,eD5B,'class',676,e,s,gg)
var bE5B=_n('view')
_rz(z,bE5B,'class',677,e,s,gg)
var oF5B=_oz(z,678,e,s,gg)
_(bE5B,oF5B)
_(eD5B,bE5B)
var xG5B=_n('view')
_rz(z,xG5B,'class',679,e,s,gg)
var oH5B=_oz(z,680,e,s,gg)
_(xG5B,oH5B)
_(eD5B,xG5B)
_(lA5B,eD5B)
_(o24B,lA5B)
_(aD3B,o24B)
}
var tE3B=_v()
_(oB3B,tE3B)
if(_oz(z,681,e,s,gg)){tE3B.wxVkey=1
var fI5B=_n('view')
var cJ5B=_n('view')
_rz(z,cJ5B,'class',682,e,s,gg)
var hK5B=_n('view')
_rz(z,hK5B,'class',683,e,s,gg)
var oL5B=_oz(z,684,e,s,gg)
_(hK5B,oL5B)
_(cJ5B,hK5B)
var cM5B=_n('view')
_rz(z,cM5B,'class',685,e,s,gg)
var oN5B=_n('view')
_rz(z,oN5B,'class',686,e,s,gg)
var lO5B=_oz(z,687,e,s,gg)
_(oN5B,lO5B)
_(cM5B,oN5B)
var aP5B=_n('view')
_rz(z,aP5B,'class',688,e,s,gg)
var tQ5B=_oz(z,689,e,s,gg)
_(aP5B,tQ5B)
_(cM5B,aP5B)
_(cJ5B,cM5B)
_(fI5B,cJ5B)
var eR5B=_n('view')
_rz(z,eR5B,'class',690,e,s,gg)
var bS5B=_n('view')
_rz(z,bS5B,'class',691,e,s,gg)
var oT5B=_oz(z,692,e,s,gg)
_(bS5B,oT5B)
_(eR5B,bS5B)
var xU5B=_n('view')
_rz(z,xU5B,'class',693,e,s,gg)
var oV5B=_n('view')
_rz(z,oV5B,'class',694,e,s,gg)
var fW5B=_oz(z,695,e,s,gg)
_(oV5B,fW5B)
_(xU5B,oV5B)
var cX5B=_n('view')
_rz(z,cX5B,'class',696,e,s,gg)
var hY5B=_oz(z,697,e,s,gg)
_(cX5B,hY5B)
_(xU5B,cX5B)
var oZ5B=_n('view')
_rz(z,oZ5B,'class',698,e,s,gg)
var c15B=_oz(z,699,e,s,gg)
_(oZ5B,c15B)
_(xU5B,oZ5B)
var o25B=_n('view')
_rz(z,o25B,'class',700,e,s,gg)
var l35B=_oz(z,701,e,s,gg)
_(o25B,l35B)
_(xU5B,o25B)
_(eR5B,xU5B)
_(fI5B,eR5B)
_(tE3B,fI5B)
}
lC3B.wxXCkey=1
lC3B.wxXCkey=3
aD3B.wxXCkey=1
tE3B.wxXCkey=1
_(o62B,oB3B)
_(x52B,o62B)
_(fWXB,x52B)
}
var cXXB=_v()
_(h5RB,cXXB)
if(_oz(z,702,e,s,gg)){cXXB.wxVkey=1
var a45B=_mz(z,'discount-information',['bind:statsView',703,'bindpopupDiscountDetail',1,'promotional',2],[],e,s,gg)
_(cXXB,a45B)
}
var hYXB=_v()
_(h5RB,hYXB)
if(_oz(z,706,e,s,gg)){hYXB.wxVkey=1
var t55B=_n('view')
_rz(z,t55B,'class',707,e,s,gg)
var e65B=_mz(z,'view',['bindtap',708,'class',1],[],e,s,gg)
var b75B=_mz(z,'image',['class',710,'mode',1,'src',2],[],e,s,gg)
_(e65B,b75B)
_(t55B,e65B)
_(hYXB,t55B)
}
var oZXB=_v()
_(h5RB,oZXB)
if(_oz(z,713,e,s,gg)){oZXB.wxVkey=1
var o85B=_mz(z,'index-tab',['fixedTop',714,'id',1,'isNewDetail',2,'scrollWrapperId',3,'tabList',4],[],e,s,gg)
var x95B=_v()
_(o85B,x95B)
if(_oz(z,719,e,s,gg)){x95B.wxVkey=1
var fA6B=_mz(z,'view',['id',720,'slot',1],[],e,s,gg)
var cB6B=_mz(z,'discount-information',['bind:statsView',722,'bindpopupDiscountDetail',1,'performanceInfo',2,'promotional',3],[],e,s,gg)
_(fA6B,cB6B)
_(x95B,fA6B)
}
var o05B=_v()
_(o85B,o05B)
if(_oz(z,726,e,s,gg)){o05B.wxVkey=1
var hC6B=_mz(z,'view',['componentId',727,'id',1,'slot',2],[],e,s,gg)
var oD6B=_v()
_(hC6B,oD6B)
if(_oz(z,730,e,s,gg)){oD6B.wxVkey=1
var cE6B=_n('view')
_rz(z,cE6B,'class',731,e,s,gg)
var oF6B=_n('view')
_rz(z,oF6B,'class',732,e,s,gg)
var aH6B=_n('span')
_rz(z,aH6B,'class',733,e,s,gg)
var tI6B=_oz(z,734,e,s,gg)
_(aH6B,tI6B)
_(oF6B,aH6B)
var lG6B=_v()
_(oF6B,lG6B)
if(_oz(z,735,e,s,gg)){lG6B.wxVkey=1
var eJ6B=_mz(z,'view',['bindtap',736,'class',1],[],e,s,gg)
var bK6B=_oz(z,738,e,s,gg)
_(eJ6B,bK6B)
_(lG6B,eJ6B)
}
lG6B.wxXCkey=1
_(cE6B,oF6B)
var oL6B=_v()
_(cE6B,oL6B)
var xM6B=function(fO6B,oN6B,cP6B,gg){
var oR6B=_mz(z,'comment-item',['bind:statsHandler',740,'commentData',1,'key',2,'noTopWarn',3],[],fO6B,oN6B,gg)
_(cP6B,oR6B)
return cP6B
}
oL6B.wxXCkey=4
_2z(z,739,xM6B,e,s,gg,oL6B,'item','index','')
var cS6B=_n('view')
_rz(z,cS6B,'class',744,e,s,gg)
var oT6B=_n('span')
_rz(z,oT6B,'bindtap',745,e,s,gg)
var lU6B=_oz(z,746,e,s,gg)
_(oT6B,lU6B)
_(cS6B,oT6B)
var aV6B=_mz(z,'image',['class',747,'src',1],[],e,s,gg)
_(cS6B,aV6B)
_(cE6B,cS6B)
_(oD6B,cE6B)
}
oD6B.wxXCkey=1
oD6B.wxXCkey=3
_(o05B,hC6B)
}
var tW6B=_mz(z,'view',['class',749,'id',1,'slot',2],[],e,s,gg)
var eX6B=_v()
_(tW6B,eX6B)
if(_oz(z,752,e,s,gg)){eX6B.wxVkey=1
var f36B=_mz(z,'light',['bind:ready',753,'bind:statsView',1,'brightName',2,'componentId',3,'lightList',4],[],e,s,gg)
_(eX6B,f36B)
}
var bY6B=_v()
_(tW6B,bY6B)
if(_oz(z,758,e,s,gg)){bY6B.wxVkey=1
var c46B=_mz(z,'video-list',['bind:goToPhoto',759,'bind:goToVideo',1,'bind:previewPhotoStats',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'isAntiShake',6,'photoNum',7,'photoStageList',8,'videoList',9,'videoStageName',10],[],e,s,gg)
_(bY6B,c46B)
}
var oZ6B=_v()
_(tW6B,oZ6B)
if(_oz(z,770,e,s,gg)){oZ6B.wxVkey=1
var h56B=_n('view')
_rz(z,h56B,'class',771,e,s,gg)
var o66B=_n('view')
_rz(z,o66B,'class',772,e,s,gg)
var c76B=_n('text')
_rz(z,c76B,'class',773,e,s,gg)
var o86B=_oz(z,774,e,s,gg)
_(c76B,o86B)
_(o66B,c76B)
_(h56B,o66B)
var l96B=_n('view')
_rz(z,l96B,'class',775,e,s,gg)
var a06B=_mz(z,'kugou-music',['artistAvatar',776,'artistName',1,'bind:goToMusic',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'musicList',6],[],e,s,gg)
_(l96B,a06B)
_(h56B,l96B)
_(oZ6B,h56B)
}
var x16B=_v()
_(tW6B,x16B)
if(_oz(z,783,e,s,gg)){x16B.wxVkey=1
var tA7B=_mz(z,'show-rich-text',['bind:ready',784,'componentId',1,'detail',2,'isRichTextSupported',3,'isShow',4,'title',5],[],e,s,gg)
_(x16B,tA7B)
}
var o26B=_v()
_(tW6B,o26B)
if(_oz(z,790,e,s,gg)){o26B.wxVkey=1
var eB7B=_mz(z,'fold-mask',['bind:toggleFoldMask',791,'foldStatus',1,'id',2,'isDetail',3],[],e,s,gg)
_(o26B,eB7B)
}
eX6B.wxXCkey=1
eX6B.wxXCkey=3
bY6B.wxXCkey=1
bY6B.wxXCkey=3
oZ6B.wxXCkey=1
oZ6B.wxXCkey=3
x16B.wxXCkey=1
x16B.wxXCkey=3
o26B.wxXCkey=1
o26B.wxXCkey=3
_(o85B,tW6B)
var bC7B=_mz(z,'view',['class',795,'id',1,'slot',2],[],e,s,gg)
var oD7B=_v()
_(bC7B,oD7B)
if(_oz(z,798,e,s,gg)){oD7B.wxVkey=1
var xE7B=_mz(z,'buy-instruction',['bind:ready',799,'bind:showBuyInstructionClickStats',1,'bind:showBuyInstructionViewStats',2,'class',3,'ticketNotes',4],[],e,s,gg)
_(oD7B,xE7B)
}
oD7B.wxXCkey=1
oD7B.wxXCkey=3
_(o85B,bC7B)
var oF7B=_mz(z,'view',['id',804,'slot',1],[],e,s,gg)
var fG7B=_n('view')
var cH7B=_v()
_(fG7B,cH7B)
if(_oz(z,806,e,s,gg)){cH7B.wxVkey=1
var hI7B=_mz(z,'goods-list',['payload',807,'projectName',1,'shopName',2],[],e,s,gg)
_(cH7B,hI7B)
}
cH7B.wxXCkey=1
cH7B.wxXCkey=3
_(oF7B,fG7B)
var oJ7B=_mz(z,'view',['class',810,'id',1],[],e,s,gg)
var cK7B=_v()
_(oJ7B,cK7B)
if(_oz(z,812,e,s,gg)){cK7B.wxVkey=1
var lM7B=_mz(z,'recommand-for-u',['bind:goItemDetailStats',813,'bind:ready',1,'bind:statsView',2,'componentId',3,'recommendPerformances',4,'redir',5],[],e,s,gg)
_(cK7B,lM7B)
}
var oL7B=_v()
_(oJ7B,oL7B)
if(_oz(z,819,e,s,gg)){oL7B.wxVkey=1
var aN7B=_n('view')
_rz(z,aN7B,'class',820,e,s,gg)
_(oL7B,aN7B)
}
cK7B.wxXCkey=1
cK7B.wxXCkey=3
oL7B.wxXCkey=1
_(oF7B,oJ7B)
_(o85B,oF7B)
x95B.wxXCkey=1
x95B.wxXCkey=3
o05B.wxXCkey=1
o05B.wxXCkey=3
_(oZXB,o85B)
}
else{oZXB.wxVkey=2
var eP7B=_mz(z,'view',['class',821,'id',1],[],e,s,gg)
var bQ7B=_v()
_(eP7B,bQ7B)
if(_oz(z,823,e,s,gg)){bQ7B.wxVkey=1
var fU7B=_mz(z,'light',['bind:ready',824,'bind:statsView',1,'brightName',2,'componentId',3,'lightList',4],[],e,s,gg)
_(bQ7B,fU7B)
}
var oR7B=_v()
_(eP7B,oR7B)
if(_oz(z,829,e,s,gg)){oR7B.wxVkey=1
var cV7B=_mz(z,'video-list',['bind:goToPhoto',830,'bind:goToVideo',1,'bind:previewPhotoStats',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'isAntiShake',6,'photoNum',7,'photoStageList',8,'videoList',9,'videoStageName',10],[],e,s,gg)
_(oR7B,cV7B)
}
var xS7B=_v()
_(eP7B,xS7B)
if(_oz(z,841,e,s,gg)){xS7B.wxVkey=1
var hW7B=_n('view')
_rz(z,hW7B,'class',842,e,s,gg)
var oX7B=_n('view')
_rz(z,oX7B,'class',843,e,s,gg)
var cY7B=_n('text')
_rz(z,cY7B,'class',844,e,s,gg)
var oZ7B=_oz(z,845,e,s,gg)
_(cY7B,oZ7B)
_(oX7B,cY7B)
_(hW7B,oX7B)
var l17B=_n('view')
_rz(z,l17B,'class',846,e,s,gg)
var a27B=_mz(z,'kugou-music',['artistAvatar',847,'artistName',1,'bind:goToMusic',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'musicList',6],[],e,s,gg)
_(l17B,a27B)
_(hW7B,l17B)
_(xS7B,hW7B)
}
var oT7B=_v()
_(eP7B,oT7B)
if(_oz(z,854,e,s,gg)){oT7B.wxVkey=1
var t37B=_mz(z,'show-rich-text',['bind:ready',855,'componentId',1,'detail',2,'isRichTextSupported',3,'isShow',4,'title',5],[],e,s,gg)
_(oT7B,t37B)
}
bQ7B.wxXCkey=1
bQ7B.wxXCkey=3
oR7B.wxXCkey=1
oR7B.wxXCkey=3
xS7B.wxXCkey=1
xS7B.wxXCkey=3
oT7B.wxXCkey=1
oT7B.wxXCkey=3
_(oZXB,eP7B)
var tO7B=_v()
_(oZXB,tO7B)
if(_oz(z,861,e,s,gg)){tO7B.wxVkey=1
var e47B=_mz(z,'view',['componentId',862,'id',1],[],e,s,gg)
var b57B=_v()
_(e47B,b57B)
if(_oz(z,864,e,s,gg)){b57B.wxVkey=1
var o67B=_n('view')
_rz(z,o67B,'class',865,e,s,gg)
var x77B=_n('view')
_rz(z,x77B,'class',866,e,s,gg)
var f97B=_n('span')
_rz(z,f97B,'class',867,e,s,gg)
var c07B=_oz(z,868,e,s,gg)
_(f97B,c07B)
_(x77B,f97B)
var o87B=_v()
_(x77B,o87B)
if(_oz(z,869,e,s,gg)){o87B.wxVkey=1
var hA8B=_mz(z,'view',['bindtap',870,'class',1],[],e,s,gg)
var oB8B=_oz(z,872,e,s,gg)
_(hA8B,oB8B)
_(o87B,hA8B)
}
o87B.wxXCkey=1
_(o67B,x77B)
var cC8B=_v()
_(o67B,cC8B)
var oD8B=function(aF8B,lE8B,tG8B,gg){
var bI8B=_mz(z,'comment-item',['bind:statsHandler',874,'commentData',1,'key',2,'noTopWarn',3],[],aF8B,lE8B,gg)
_(tG8B,bI8B)
return tG8B
}
cC8B.wxXCkey=4
_2z(z,873,oD8B,e,s,gg,cC8B,'item','index','')
var oJ8B=_n('view')
_rz(z,oJ8B,'class',878,e,s,gg)
var xK8B=_n('span')
_rz(z,xK8B,'bindtap',879,e,s,gg)
var oL8B=_oz(z,880,e,s,gg)
_(xK8B,oL8B)
_(oJ8B,xK8B)
var fM8B=_mz(z,'image',['class',881,'src',1],[],e,s,gg)
_(oJ8B,fM8B)
_(o67B,oJ8B)
_(b57B,o67B)
}
b57B.wxXCkey=1
b57B.wxXCkey=3
_(tO7B,e47B)
}
var cN8B=_mz(z,'view',['class',883,'id',1],[],e,s,gg)
var hO8B=_v()
_(cN8B,hO8B)
if(_oz(z,885,e,s,gg)){hO8B.wxVkey=1
var oP8B=_mz(z,'show-rich-text',['bind:ready',886,'componentId',1,'detail',2,'isRichTextSupported',3,'title',4],[],e,s,gg)
_(hO8B,oP8B)
}
hO8B.wxXCkey=1
hO8B.wxXCkey=3
_(oZXB,cN8B)
var cQ8B=_n('view')
_rz(z,cQ8B,'id',891,e,s,gg)
var oR8B=_v()
_(cQ8B,oR8B)
if(_oz(z,892,e,s,gg)){oR8B.wxVkey=1
var lS8B=_mz(z,'goods-list',['payload',893,'projectName',1,'shopName',2],[],e,s,gg)
_(oR8B,lS8B)
}
oR8B.wxXCkey=1
oR8B.wxXCkey=3
_(oZXB,cQ8B)
var aT8B=_mz(z,'view',['class',896,'id',1],[],e,s,gg)
var tU8B=_v()
_(aT8B,tU8B)
if(_oz(z,898,e,s,gg)){tU8B.wxVkey=1
var bW8B=_mz(z,'recommand-for-u',['bind:goItemDetailStats',899,'bind:ready',1,'bind:statsView',2,'componentId',3,'recommendPerformances',4,'redir',5],[],e,s,gg)
_(tU8B,bW8B)
}
var eV8B=_v()
_(aT8B,eV8B)
if(_oz(z,905,e,s,gg)){eV8B.wxVkey=1
var oX8B=_n('view')
_rz(z,oX8B,'class',906,e,s,gg)
_(eV8B,oX8B)
}
tU8B.wxXCkey=1
tU8B.wxXCkey=3
eV8B.wxXCkey=1
_(oZXB,aT8B)
tO7B.wxXCkey=1
tO7B.wxXCkey=3
}
bSXB.wxXCkey=1
bSXB.wxXCkey=3
oTXB.wxXCkey=1
oTXB.wxXCkey=3
xUXB.wxXCkey=1
oVXB.wxXCkey=1
oVXB.wxXCkey=3
fWXB.wxXCkey=1
fWXB.wxXCkey=3
cXXB.wxXCkey=1
cXXB.wxXCkey=3
hYXB.wxXCkey=1
oZXB.wxXCkey=1
oZXB.wxXCkey=3
oZXB.wxXCkey=3
}
var xY8B=_mz(z,'announcement',['needRealName',907,'projectId',1],[],e,s,gg)
_(o2RB,xY8B)
var o6RB=_v()
_(o2RB,o6RB)
if(_oz(z,909,e,s,gg)){o6RB.wxVkey=1
var oZ8B=_mz(z,'show-list-modal',['bindcloseModal',910,'earlyOnSaleDay',1,'projectId',2],[],e,s,gg)
_(o6RB,oZ8B)
}
var f18B=_n('view')
_rz(z,f18B,'class',913,e,s,gg)
_(o2RB,f18B)
f3RB.wxXCkey=1
f3RB.wxXCkey=3
c4RB.wxXCkey=1
c4RB.wxXCkey=3
h5RB.wxXCkey=1
h5RB.wxXCkey=3
o6RB.wxXCkey=1
o6RB.wxXCkey=3
_(oLRB,o2RB)
}
var xMRB=_v()
_(r,xMRB)
if(_oz(z,914,e,s,gg)){xMRB.wxVkey=1
var c28B=_n('view')
_rz(z,c28B,'class',915,e,s,gg)
var h38B=_v()
_(c28B,h38B)
if(_oz(z,916,e,s,gg)){h38B.wxVkey=1
var o48B=_n('view')
_rz(z,o48B,'class',917,e,s,gg)
var c58B=_v()
_(o48B,c58B)
if(_oz(z,918,e,s,gg)){c58B.wxVkey=1
var a88B=_mz(z,'bomb',['beforeSaleStatus',919,'currentTime',1,'id',2,'mistiming',3,'saleStatus',4,'show',5],[],e,s,gg)
_(c58B,a88B)
}
var o68B=_v()
_(o48B,o68B)
if(_oz(z,925,e,s,gg)){o68B.wxVkey=1
var t98B=_n('view')
var e08B=_mz(z,'reminder-public',['beforeSaleStatus',926,'floatLabel',1,'number',2,'show',3],[],e,s,gg)
_(t98B,e08B)
_(o68B,t98B)
}
var l78B=_v()
_(o48B,l78B)
if(_oz(z,930,e,s,gg)){l78B.wxVkey=1
var bA9B=_mz(z,'bomb',['beforeSaleStatus',931,'currentTime',1,'id',2,'mistiming',3,'mode',4,'saleStatus',5,'show',6],[],e,s,gg)
_(l78B,bA9B)
}
c58B.wxXCkey=1
c58B.wxXCkey=3
o68B.wxXCkey=1
o68B.wxXCkey=3
l78B.wxXCkey=1
l78B.wxXCkey=3
_(h38B,o48B)
}
else{h38B.wxVkey=2
var oB9B=_n('view')
_rz(z,oB9B,'class',938,e,s,gg)
var xC9B=_v()
_(oB9B,xC9B)
if(_oz(z,939,e,s,gg)){xC9B.wxVkey=1
var fE9B=_mz(z,'bomb',['beforeSaleStatus',940,'currentTime',1,'id',2,'isCountDownEnd',3,'mistiming',4,'saleStatus',5,'show',6],[],e,s,gg)
_(xC9B,fE9B)
}
var oD9B=_v()
_(oB9B,oD9B)
if(_oz(z,947,e,s,gg)){oD9B.wxVkey=1
var cF9B=_n('view')
var hG9B=_mz(z,'reminder-public',['beforeSaleStatus',948,'floatLabel',1,'number',2,'show',3],[],e,s,gg)
_(cF9B,hG9B)
_(oD9B,cF9B)
}
xC9B.wxXCkey=1
xC9B.wxXCkey=3
oD9B.wxXCkey=1
oD9B.wxXCkey=3
_(h38B,oB9B)
}
var oH9B=_n('view')
_rz(z,oH9B,'class',952,e,s,gg)
var cI9B=_v()
_(oH9B,cI9B)
if(_oz(z,953,e,s,gg)){cI9B.wxVkey=1
var eN9B=_mz(z,'project-collect-button',['bind:onCollect',954,'isCollect',1],[],e,s,gg)
_(cI9B,eN9B)
}
var oJ9B=_v()
_(oH9B,oJ9B)
if(_oz(z,956,e,s,gg)){oJ9B.wxVkey=1
var bO9B=_n('view')
_rz(z,bO9B,'class',957,e,s,gg)
var oP9B=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',958,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var xQ9B=_mz(z,'view',['class',962,'slot',1],[],e,s,gg)
var oR9B=_oz(z,964,e,s,gg)
_(xQ9B,oR9B)
_(oP9B,xQ9B)
var fS9B=_mz(z,'getphone-button',['bind:getPhoneNumber',965,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var cT9B=_mz(z,'view',['class',969,'slot',1],[],e,s,gg)
var hU9B=_oz(z,971,e,s,gg)
_(cT9B,hU9B)
_(fS9B,cT9B)
var oV9B=_mz(z,'view',['class',972,'slot',1],[],e,s,gg)
var cW9B=_oz(z,974,e,s,gg)
_(oV9B,cW9B)
_(fS9B,oV9B)
_(oP9B,fS9B)
_(bO9B,oP9B)
_(oJ9B,bO9B)
}
var lK9B=_v()
_(oH9B,lK9B)
if(_oz(z,975,e,s,gg)){lK9B.wxVkey=1
var oX9B=_v()
_(lK9B,oX9B)
if(_oz(z,976,e,s,gg)){oX9B.wxVkey=1
var aZ9B=_n('view')
_rz(z,aZ9B,'class',977,e,s,gg)
var t19B=_n('compose-button')
var e29B=_n('view')
_rz(z,e29B,'slot',978,e,s,gg)
var b39B=_v()
_(e29B,b39B)
if(_oz(z,979,e,s,gg)){b39B.wxVkey=1
var x59B=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',980,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var o69B=_mz(z,'view',['class',984,'slot',1],[],e,s,gg)
var f79B=_n('prior-button')
_(o69B,f79B)
_(x59B,o69B)
var c89B=_mz(z,'getphone-button',['bind:getPhoneNumber',986,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var h99B=_mz(z,'view',['class',990,'slot',1],[],e,s,gg)
var o09B=_n('prior-button')
_(h99B,o09B)
_(c89B,h99B)
var cA0B=_mz(z,'view',['class',992,'slot',1],[],e,s,gg)
var oB0B=_n('prior-button')
_(cA0B,oB0B)
_(c89B,cA0B)
_(x59B,c89B)
_(b39B,x59B)
}
var o49B=_v()
_(e29B,o49B)
if(_oz(z,994,e,s,gg)){o49B.wxVkey=1
var lC0B=_mz(z,'assemble-button',['bindtap',995,'discount',1],[],e,s,gg)
_(o49B,lC0B)
}
b39B.wxXCkey=1
b39B.wxXCkey=3
o49B.wxXCkey=1
o49B.wxXCkey=3
_(t19B,e29B)
var aD0B=_n('view')
_rz(z,aD0B,'slot',997,e,s,gg)
var tE0B=_v()
_(aD0B,tE0B)
if(_oz(z,998,e,s,gg)){tE0B.wxVkey=1
var fK0B=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',999,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var cL0B=_mz(z,'view',['class',1003,'slot',1],[],e,s,gg)
var hM0B=_oz(z,1005,e,s,gg)
_(cL0B,hM0B)
_(fK0B,cL0B)
var oN0B=_mz(z,'getphone-button',['bind:getPhoneNumber',1006,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var cO0B=_mz(z,'view',['class',1010,'slot',1],[],e,s,gg)
var oP0B=_oz(z,1012,e,s,gg)
_(cO0B,oP0B)
_(oN0B,cO0B)
var lQ0B=_mz(z,'view',['class',1013,'slot',1],[],e,s,gg)
var aR0B=_oz(z,1015,e,s,gg)
_(lQ0B,aR0B)
_(oN0B,lQ0B)
_(fK0B,oN0B)
_(tE0B,fK0B)
}
var eF0B=_v()
_(aD0B,eF0B)
if(_oz(z,1016,e,s,gg)){eF0B.wxVkey=1
var tS0B=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',1017,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var eT0B=_mz(z,'view',['class',1021,'slot',1],[],e,s,gg)
var bU0B=_oz(z,1023,e,s,gg)
_(eT0B,bU0B)
_(tS0B,eT0B)
var oV0B=_mz(z,'getphone-button',['bind:getPhoneNumber',1024,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var xW0B=_v()
_(oV0B,xW0B)
if(_oz(z,1028,e,s,gg)){xW0B.wxVkey=1
var fY0B=_mz(z,'view',['class',1029,'slot',1],[],e,s,gg)
var cZ0B=_n('text')
_rz(z,cZ0B,'class',1031,e,s,gg)
var h10B=_oz(z,1032,e,s,gg)
_(cZ0B,h10B)
_(fY0B,cZ0B)
var o20B=_n('text')
_rz(z,o20B,'class',1033,e,s,gg)
var c30B=_oz(z,1034,e,s,gg)
_(o20B,c30B)
_(fY0B,o20B)
_(xW0B,fY0B)
}
else{xW0B.wxVkey=2
var o40B=_mz(z,'view',['class',1035,'slot',1],[],e,s,gg)
var l50B=_oz(z,1037,e,s,gg)
_(o40B,l50B)
_(xW0B,o40B)
}
var oX0B=_v()
_(oV0B,oX0B)
if(_oz(z,1038,e,s,gg)){oX0B.wxVkey=1
var a60B=_mz(z,'view',['class',1039,'slot',1],[],e,s,gg)
var t70B=_n('text')
_rz(z,t70B,'class',1041,e,s,gg)
var e80B=_oz(z,1042,e,s,gg)
_(t70B,e80B)
_(a60B,t70B)
var b90B=_n('text')
_rz(z,b90B,'class',1043,e,s,gg)
var o00B=_oz(z,1044,e,s,gg)
_(b90B,o00B)
_(a60B,b90B)
_(oX0B,a60B)
}
else{oX0B.wxVkey=2
var xAAC=_mz(z,'view',['class',1045,'slot',1],[],e,s,gg)
var oBAC=_oz(z,1047,e,s,gg)
_(xAAC,oBAC)
_(oX0B,xAAC)
}
xW0B.wxXCkey=1
oX0B.wxXCkey=1
_(tS0B,oV0B)
_(eF0B,tS0B)
}
var bG0B=_v()
_(aD0B,bG0B)
if(_oz(z,1048,e,s,gg)){bG0B.wxVkey=1
var fCAC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',1049,'class',1,'data-val_bid',2,'isLogin',3,'slot',4],[],e,s,gg)
var cDAC=_mz(z,'view',['class',1054,'slot',1],[],e,s,gg)
var hEAC=_oz(z,1056,e,s,gg)
_(cDAC,hEAC)
_(fCAC,cDAC)
var oFAC=_mz(z,'getphone-button',['bind:getPhoneNumber',1057,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var cGAC=_v()
_(oFAC,cGAC)
if(_oz(z,1061,e,s,gg)){cGAC.wxVkey=1
var lIAC=_mz(z,'view',['class',1062,'slot',1],[],e,s,gg)
var aJAC=_n('text')
_rz(z,aJAC,'class',1064,e,s,gg)
var tKAC=_oz(z,1065,e,s,gg)
_(aJAC,tKAC)
_(lIAC,aJAC)
var eLAC=_n('text')
_rz(z,eLAC,'class',1066,e,s,gg)
var bMAC=_oz(z,1067,e,s,gg)
_(eLAC,bMAC)
_(lIAC,eLAC)
_(cGAC,lIAC)
}
else{cGAC.wxVkey=2
var oNAC=_mz(z,'view',['class',1068,'slot',1],[],e,s,gg)
var xOAC=_oz(z,1070,e,s,gg)
_(oNAC,xOAC)
_(cGAC,oNAC)
}
var oHAC=_v()
_(oFAC,oHAC)
if(_oz(z,1071,e,s,gg)){oHAC.wxVkey=1
var oPAC=_mz(z,'view',['class',1072,'slot',1],[],e,s,gg)
var fQAC=_n('text')
_rz(z,fQAC,'class',1074,e,s,gg)
var cRAC=_oz(z,1075,e,s,gg)
_(fQAC,cRAC)
_(oPAC,fQAC)
var hSAC=_n('text')
_rz(z,hSAC,'class',1076,e,s,gg)
var oTAC=_oz(z,1077,e,s,gg)
_(hSAC,oTAC)
_(oPAC,hSAC)
_(oHAC,oPAC)
}
else{oHAC.wxVkey=2
var cUAC=_mz(z,'view',['class',1078,'slot',1],[],e,s,gg)
var oVAC=_oz(z,1080,e,s,gg)
_(cUAC,oVAC)
_(oHAC,cUAC)
}
cGAC.wxXCkey=1
oHAC.wxXCkey=1
_(fCAC,oFAC)
_(bG0B,fCAC)
}
var oH0B=_v()
_(aD0B,oH0B)
if(_oz(z,1081,e,s,gg)){oH0B.wxVkey=1
var lWAC=_v()
_(oH0B,lWAC)
if(_oz(z,1082,e,s,gg)){lWAC.wxVkey=1
var aXAC=_n('view')
_rz(z,aXAC,'class',1083,e,s,gg)
var tYAC=_mz(z,'willsell-remind-btn',['bind:tap',1084,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(aXAC,tYAC)
_(lWAC,aXAC)
}
else{lWAC.wxVkey=2
var eZAC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',1089,'class',1,'isLogin',2],[],e,s,gg)
var b1AC=_mz(z,'willsell-remind-btn',['btnText',1092,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3,'slot',4],[],e,s,gg)
_(eZAC,b1AC)
var o2AC=_mz(z,'getphone-button',['bind:getPhoneNumber',1097,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var x3AC=_mz(z,'willsell-remind-btn',['btnText',1101,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3,'slot',4],[],e,s,gg)
_(o2AC,x3AC)
var o4AC=_mz(z,'willsell-remind-btn',['btnText',1106,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3,'slot',4],[],e,s,gg)
_(o2AC,o4AC)
_(eZAC,o2AC)
_(lWAC,eZAC)
}
lWAC.wxXCkey=1
lWAC.wxXCkey=3
lWAC.wxXCkey=3
}
var xI0B=_v()
_(aD0B,xI0B)
if(_oz(z,1111,e,s,gg)){xI0B.wxVkey=1
var f5AC=_mz(z,'willsell-noremind-btn',['bind:buttonTap',1112,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(xI0B,f5AC)
}
var oJ0B=_v()
_(aD0B,oJ0B)
if(_oz(z,1117,e,s,gg)){oJ0B.wxVkey=1
var c6AC=_mz(z,'willsell-noremind-btn',['bind:buttonTap',1118,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(oJ0B,c6AC)
}
tE0B.wxXCkey=1
tE0B.wxXCkey=3
eF0B.wxXCkey=1
eF0B.wxXCkey=3
bG0B.wxXCkey=1
bG0B.wxXCkey=3
oH0B.wxXCkey=1
oH0B.wxXCkey=3
xI0B.wxXCkey=1
xI0B.wxXCkey=3
oJ0B.wxXCkey=1
oJ0B.wxXCkey=3
_(t19B,aD0B)
_(aZ9B,t19B)
_(oX9B,aZ9B)
}
var lY9B=_v()
_(lK9B,lY9B)
if(_oz(z,1123,e,s,gg)){lY9B.wxVkey=1
var h7AC=_n('view')
_rz(z,h7AC,'class',1124,e,s,gg)
var o8AC=_v()
_(h7AC,o8AC)
if(_oz(z,1125,e,s,gg)){o8AC.wxVkey=1
var eDBC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',1126,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var bEBC=_mz(z,'view',['class',1130,'slot',1],[],e,s,gg)
var oFBC=_oz(z,1132,e,s,gg)
_(bEBC,oFBC)
_(eDBC,bEBC)
var xGBC=_mz(z,'getphone-button',['bind:getPhoneNumber',1133,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var oHBC=_mz(z,'view',['class',1137,'slot',1],[],e,s,gg)
var fIBC=_oz(z,1139,e,s,gg)
_(oHBC,fIBC)
_(xGBC,oHBC)
var cJBC=_mz(z,'view',['class',1140,'slot',1],[],e,s,gg)
var hKBC=_oz(z,1142,e,s,gg)
_(cJBC,hKBC)
_(xGBC,cJBC)
_(eDBC,xGBC)
_(o8AC,eDBC)
}
var c9AC=_v()
_(h7AC,c9AC)
if(_oz(z,1143,e,s,gg)){c9AC.wxVkey=1
var oLBC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',1144,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var cMBC=_mz(z,'view',['class',1148,'slot',1],[],e,s,gg)
var oNBC=_oz(z,1150,e,s,gg)
_(cMBC,oNBC)
_(oLBC,cMBC)
var lOBC=_mz(z,'getphone-button',['bind:getPhoneNumber',1151,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var aPBC=_v()
_(lOBC,aPBC)
if(_oz(z,1155,e,s,gg)){aPBC.wxVkey=1
var eRBC=_mz(z,'view',['class',1156,'slot',1],[],e,s,gg)
var bSBC=_n('text')
_rz(z,bSBC,'class',1158,e,s,gg)
var oTBC=_oz(z,1159,e,s,gg)
_(bSBC,oTBC)
_(eRBC,bSBC)
var xUBC=_n('text')
_rz(z,xUBC,'class',1160,e,s,gg)
var oVBC=_oz(z,1161,e,s,gg)
_(xUBC,oVBC)
_(eRBC,xUBC)
_(aPBC,eRBC)
}
else{aPBC.wxVkey=2
var fWBC=_mz(z,'view',['class',1162,'slot',1],[],e,s,gg)
var cXBC=_oz(z,1164,e,s,gg)
_(fWBC,cXBC)
_(aPBC,fWBC)
}
var tQBC=_v()
_(lOBC,tQBC)
if(_oz(z,1165,e,s,gg)){tQBC.wxVkey=1
var hYBC=_mz(z,'view',['class',1166,'slot',1],[],e,s,gg)
var oZBC=_n('text')
_rz(z,oZBC,'class',1168,e,s,gg)
var c1BC=_oz(z,1169,e,s,gg)
_(oZBC,c1BC)
_(hYBC,oZBC)
var o2BC=_n('text')
_rz(z,o2BC,'class',1170,e,s,gg)
var l3BC=_oz(z,1171,e,s,gg)
_(o2BC,l3BC)
_(hYBC,o2BC)
_(tQBC,hYBC)
}
else{tQBC.wxVkey=2
var a4BC=_mz(z,'view',['class',1172,'slot',1],[],e,s,gg)
var t5BC=_oz(z,1174,e,s,gg)
_(a4BC,t5BC)
_(tQBC,a4BC)
}
aPBC.wxXCkey=1
tQBC.wxXCkey=1
_(oLBC,lOBC)
_(c9AC,oLBC)
}
var o0AC=_v()
_(h7AC,o0AC)
if(_oz(z,1175,e,s,gg)){o0AC.wxVkey=1
var e6BC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',1176,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var b7BC=_mz(z,'view',['class',1180,'slot',1],[],e,s,gg)
var o8BC=_oz(z,1182,e,s,gg)
_(b7BC,o8BC)
_(e6BC,b7BC)
var x9BC=_mz(z,'getphone-button',['bind:getPhoneNumber',1183,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var o0BC=_v()
_(x9BC,o0BC)
if(_oz(z,1187,e,s,gg)){o0BC.wxVkey=1
var cBCC=_mz(z,'view',['class',1188,'slot',1],[],e,s,gg)
var hCCC=_n('text')
_rz(z,hCCC,'class',1190,e,s,gg)
var oDCC=_oz(z,1191,e,s,gg)
_(hCCC,oDCC)
_(cBCC,hCCC)
var cECC=_n('text')
_rz(z,cECC,'class',1192,e,s,gg)
var oFCC=_oz(z,1193,e,s,gg)
_(cECC,oFCC)
_(cBCC,cECC)
_(o0BC,cBCC)
}
else{o0BC.wxVkey=2
var lGCC=_mz(z,'view',['class',1194,'slot',1],[],e,s,gg)
var aHCC=_oz(z,1196,e,s,gg)
_(lGCC,aHCC)
_(o0BC,lGCC)
}
var fACC=_v()
_(x9BC,fACC)
if(_oz(z,1197,e,s,gg)){fACC.wxVkey=1
var tICC=_mz(z,'view',['class',1198,'slot',1],[],e,s,gg)
var eJCC=_n('text')
_rz(z,eJCC,'class',1200,e,s,gg)
var bKCC=_oz(z,1201,e,s,gg)
_(eJCC,bKCC)
_(tICC,eJCC)
var oLCC=_n('text')
_rz(z,oLCC,'class',1202,e,s,gg)
var xMCC=_oz(z,1203,e,s,gg)
_(oLCC,xMCC)
_(tICC,oLCC)
_(fACC,tICC)
}
else{fACC.wxVkey=2
var oNCC=_mz(z,'view',['class',1204,'slot',1],[],e,s,gg)
var fOCC=_oz(z,1206,e,s,gg)
_(oNCC,fOCC)
_(fACC,oNCC)
}
o0BC.wxXCkey=1
fACC.wxXCkey=1
_(e6BC,x9BC)
_(o0AC,e6BC)
}
var lABC=_v()
_(h7AC,lABC)
if(_oz(z,1207,e,s,gg)){lABC.wxVkey=1
var cPCC=_n('view')
_rz(z,cPCC,'class',1208,e,s,gg)
var hQCC=_v()
_(cPCC,hQCC)
if(_oz(z,1209,e,s,gg)){hQCC.wxVkey=1
var oRCC=_n('view')
_rz(z,oRCC,'class',1210,e,s,gg)
var cSCC=_mz(z,'willsell-remind-btn',['bind:tap',1211,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(oRCC,cSCC)
_(hQCC,oRCC)
}
else{hQCC.wxVkey=2
var oTCC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',1216,'class',1,'isLogin',2,'slot',3],[],e,s,gg)
var lUCC=_mz(z,'view',['class',1220,'slot',1],[],e,s,gg)
var aVCC=_mz(z,'willsell-remind-btn',['btnText',1222,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3],[],e,s,gg)
_(lUCC,aVCC)
_(oTCC,lUCC)
var tWCC=_mz(z,'getphone-button',['bind:getPhoneNumber',1226,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var eXCC=_mz(z,'view',['class',1230,'slot',1],[],e,s,gg)
var bYCC=_mz(z,'willsell-remind-btn',['btnText',1232,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3],[],e,s,gg)
_(eXCC,bYCC)
_(tWCC,eXCC)
var oZCC=_mz(z,'view',['class',1236,'slot',1],[],e,s,gg)
var x1CC=_mz(z,'willsell-remind-btn',['btnText',1238,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3],[],e,s,gg)
_(oZCC,x1CC)
_(tWCC,oZCC)
_(oTCC,tWCC)
_(hQCC,oTCC)
}
hQCC.wxXCkey=1
hQCC.wxXCkey=3
hQCC.wxXCkey=3
_(lABC,cPCC)
}
var aBBC=_v()
_(h7AC,aBBC)
if(_oz(z,1242,e,s,gg)){aBBC.wxVkey=1
var o2CC=_n('view')
_rz(z,o2CC,'class',1243,e,s,gg)
var f3CC=_n('view')
_rz(z,f3CC,'class',1244,e,s,gg)
var c4CC=_mz(z,'willsell-noremind-btn',['bind:buttonTap',1245,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(f3CC,c4CC)
_(o2CC,f3CC)
_(aBBC,o2CC)
}
var tCBC=_v()
_(h7AC,tCBC)
if(_oz(z,1250,e,s,gg)){tCBC.wxVkey=1
var h5CC=_n('view')
_rz(z,h5CC,'class',1251,e,s,gg)
var o6CC=_n('view')
_rz(z,o6CC,'class',1252,e,s,gg)
var c7CC=_mz(z,'willsell-noremind-btn',['bind:buttonTap',1253,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(o6CC,c7CC)
_(h5CC,o6CC)
_(tCBC,h5CC)
}
o8AC.wxXCkey=1
o8AC.wxXCkey=3
c9AC.wxXCkey=1
c9AC.wxXCkey=3
o0AC.wxXCkey=1
o0AC.wxXCkey=3
lABC.wxXCkey=1
lABC.wxXCkey=3
aBBC.wxXCkey=1
aBBC.wxXCkey=3
tCBC.wxXCkey=1
tCBC.wxXCkey=3
_(lY9B,h7AC)
}
oX9B.wxXCkey=1
oX9B.wxXCkey=3
lY9B.wxXCkey=1
lY9B.wxXCkey=3
}
var aL9B=_v()
_(oH9B,aL9B)
if(_oz(z,1258,e,s,gg)){aL9B.wxVkey=1
var o8CC=_n('view')
_rz(z,o8CC,'class',1259,e,s,gg)
var l9CC=_n('view')
_rz(z,l9CC,'class',1260,e,s,gg)
var a0CC=_oz(z,1261,e,s,gg)
_(l9CC,a0CC)
_(o8CC,l9CC)
_(aL9B,o8CC)
}
var tM9B=_v()
_(oH9B,tM9B)
if(_oz(z,1262,e,s,gg)){tM9B.wxVkey=1
var tADC=_mz(z,'view',['bindtap',1263,'class',1],[],e,s,gg)
var eBDC=_n('view')
_rz(z,eBDC,'class',1265,e,s,gg)
var bCDC=_n('text')
_rz(z,bCDC,'class',1266,e,s,gg)
var oDDC=_oz(z,1267,e,s,gg)
_(bCDC,oDDC)
_(eBDC,bCDC)
var xEDC=_n('text')
_rz(z,xEDC,'class',1268,e,s,gg)
var oFDC=_oz(z,1269,e,s,gg)
_(xEDC,oFDC)
_(eBDC,xEDC)
_(tADC,eBDC)
_(tM9B,tADC)
}
cI9B.wxXCkey=1
cI9B.wxXCkey=3
oJ9B.wxXCkey=1
oJ9B.wxXCkey=3
lK9B.wxXCkey=1
lK9B.wxXCkey=3
aL9B.wxXCkey=1
tM9B.wxXCkey=1
_(c28B,oH9B)
h38B.wxXCkey=1
h38B.wxXCkey=3
h38B.wxXCkey=3
_(xMRB,c28B)
}
var oNRB=_v()
_(r,oNRB)
if(_oz(z,1270,e,s,gg)){oNRB.wxVkey=1
var fGDC=_v()
_(oNRB,fGDC)
if(_oz(z,1271,e,s,gg)){fGDC.wxVkey=1
var hIDC=_n('err-page')
var oJDC=_n('view')
var cKDC=_oz(z,1272,e,s,gg)
_(oJDC,cKDC)
_(hIDC,oJDC)
_(fGDC,hIDC)
}
var cHDC=_v()
_(oNRB,cHDC)
if(_oz(z,1273,e,s,gg)){cHDC.wxVkey=1
var oLDC=_n('err-page')
_rz(z,oLDC,'bgUrl',1274,e,s,gg)
_(cHDC,oLDC)
}
fGDC.wxXCkey=1
fGDC.wxXCkey=3
cHDC.wxXCkey=1
cHDC.wxXCkey=3
}
var fORB=_v()
_(r,fORB)
if(_oz(z,1275,e,s,gg)){fORB.wxVkey=1
var lMDC=_mz(z,'home',['bind:statsClick',1276,'bind:statsView',1],[],e,s,gg)
_(fORB,lMDC)
}
var cPRB=_v()
_(r,cPRB)
if(_oz(z,1278,e,s,gg)){cPRB.wxVkey=1
var aNDC=_mz(z,'session-list',['bind:close',1279,'bind:hintToSellEvent',1,'bind:openShowDelay',2,'bind:tapsession',3,'performanceId',4,'selected',5,'sessions',6,'stockout',7],[],e,s,gg)
_(cPRB,aNDC)
}
var tODC=_mz(z,'remind-modal',['bind:closeRemind',1287,'isShowReminderPublic',1,'mobile',2,'show',3],[],e,s,gg)
_(r,tODC)
var ePDC=_mz(z,'remind-modal-with-price',['bind:close',1291,'bind:inputchange',1,'bind:priceselect',2,'bind:submit',3,'isIphone',4,'isIphoneX',5,'phoneNumber',6,'show',7,'tags',8],[],e,s,gg)
_(r,ePDC)
var hQRB=_v()
_(r,hQRB)
if(_oz(z,1300,e,s,gg)){hQRB.wxVkey=1
var bQDC=_mz(z,'discount-detail',['bind:changeCouponStatus',1301,'bindshutDiscountDetail',1,'performanceId',2,'promotional',3],[],e,s,gg)
_(hQRB,bQDC)
}
var oRRB=_v()
_(r,oRRB)
if(_oz(z,1305,e,s,gg)){oRRB.wxVkey=1
var oRDC=_mz(z,'service-detail',['bind:goFbFgRulesPage',1306,'bind:toggleServiceDetail',1,'performanceId',2,'serviceTitleList',3,'structureRefund',4],[],e,s,gg)
_(oRRB,oRDC)
}
var cSRB=_v()
_(r,cSRB)
if(_oz(z,1311,e,s,gg)){cSRB.wxVkey=1
var xSDC=_mz(z,'reminder-public-modal',['bind:closeModalEvent',1312,'data',1],[],e,s,gg)
_(cSRB,xSDC)
}
var oTRB=_v()
_(r,oTRB)
if(_oz(z,1314,e,s,gg)){oTRB.wxVkey=1
var oTDC=_mz(z,'crowded-toast',['bgUrl',1315,'bind:close',1,'bind:customClick',2,'content',3,'count',4,'hasCountTime',5,'id',6,'limitCount',7,'navigtaionTop',8,'show',9,'showButtonText',10,'type',11],[],e,s,gg)
_(oTRB,oTDC)
}
var fUDC=_n('loading')
_rz(z,fUDC,'id',1327,e,s,gg)
_(r,fUDC)
var lURB=_v()
_(r,lURB)
if(_oz(z,1328,e,s,gg)){lURB.wxVkey=1
var cVDC=_mz(z,'delay-modal',['bind:closeDelayModal',1329,'bind:openDelay',1,'performanceId',2,'showIsCollect',3],[],e,s,gg)
_(lURB,cVDC)
}
var aVRB=_v()
_(r,aVRB)
if(_oz(z,1333,e,s,gg)){aVRB.wxVkey=1
var hWDC=_n('view')
_rz(z,hWDC,'class',1334,e,s,gg)
var oXDC=_n('view')
var cYDC=_oz(z,1335,e,s,gg)
_(oXDC,cYDC)
_(hWDC,oXDC)
var oZDC=_n('view')
var l1DC=_oz(z,1336,e,s,gg)
_(oZDC,l1DC)
_(hWDC,oZDC)
_(aVRB,hWDC)
}
_ic(x[1],e_,x[0],e,s,r,gg);
eJRB.wxXCkey=1
bKRB.wxXCkey=1
bKRB.wxXCkey=3
oLRB.wxXCkey=1
oLRB.wxXCkey=3
xMRB.wxXCkey=1
xMRB.wxXCkey=3
oNRB.wxXCkey=1
oNRB.wxXCkey=3
fORB.wxXCkey=1
fORB.wxXCkey=3
cPRB.wxXCkey=1
cPRB.wxXCkey=3
hQRB.wxXCkey=1
hQRB.wxXCkey=3
oRRB.wxXCkey=1
oRRB.wxXCkey=3
cSRB.wxXCkey=1
cSRB.wxXCkey=3
oTRB.wxXCkey=1
oTRB.wxXCkey=3
lURB.wxXCkey=1
lURB.wxXCkey=3
aVRB.wxXCkey=1
tIRB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/index.wxml'] = [$gwx16_XC_65, './pages/show/detail/index.wxml'];else __wxAppCode__['pages/show/detail/index.wxml'] = $gwx16_XC_65( './pages/show/detail/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/index.wxss'] = setCssToHead([[2,"./pages/show/detail/template/_fbfg.wxss"],".",[1],"show-detail-height{height:",[0,82],"!important}\n.",[1],"new_detail_page{box-sizing:border-box;width:",[0,750],"}\n.",[1],"anchor-padding{padding-top:",[0,82],"}\n.",[1],"anchor-container{left:0;opacity:0;position:fixed;top:-80px;z-index:999}\n.",[1],"ui-holding{background-color:#fff;height:",[0,128],";padding-bottom:env(safe-area-inset-bottom);width:100%}\n.",[1],"noscroll{height:100%;left:0;overflow:hidden;position:fixed;top:0;z-index:0}\n.",[1],"bottom-button-operation-btn{background:0 0!important}\n.",[1],"bottom-button-operation-btn:after{border:none;border-radius:",[0,0],"}\n.",[1],"presell-noprior-operation-btn{background:0 0!important;border-radius:0!important;line-height:1!important;padding:0!important}\n.",[1],"presell-noprior-operation-btn:after{border:none;border-radius:",[0,0],"}\n.",[1],"presell-prior-operation-btn{background:0 0!important;border-radius:0!important;line-height:1!important;padding:0!important}\n.",[1],"presell-prior-operation-btn:after{border:none;border-radius:",[0,0],"}\n.",[1],"show-operation-btn{background:hsla(0,0%,100%,.058)!important;height:100%;padding-left:0;padding-right:0;width:100%}\n.",[1],"show-operation-btn::after{border:none;border-radius:",[0,0],"}\n.",[1],"venue-address-wrapper{margin-top:",[0,20],"}\n.",[1],"game-project.",[1],"show-header{background:#181727;padding:",[0,30]," ",[0,30]," ",[0,84],"}\n.",[1],"game-project .",[1],"game-show-header-background{height:",[0,980],";left:0;position:absolute;right:0;top:0;width:100%}\n.",[1],"show-header{background-blend-mode:darken;box-sizing:border-box;color:#fff;padding:",[0,30]," ",[0,30]," ",[0,40],";position:relative}\n.",[1],"show-header,.",[1],"show-header .",[1],"show-header-background{background-image:url(https://s0.pipi.cn/wxapp/images/show/newDetail/bg@3x.jpg);background-size:100% 100%;overflow:hidden;width:100%}\n.",[1],"show-header .",[1],"show-header-background{height:",[0,1036],";left:0;position:absolute;top:0;z-index:-1}\n.",[1],"show-header .",[1],"show-img{background:url(https://s0.pipi.cn/wxapp/images/show/newDetail/defalut-cover@2x.png)no-repeat 50%/",[0,208]," ",[0,276],";border-radius:",[0,12],";float:left;height:",[0,276],";width:",[0,208],"}\n.",[1],"show-header .",[1],"show-header-content{position:relative}\n.",[1],"show-header .",[1],"show-operation{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,26]," auto ",[0,8],";width:100%}\n.",[1],"show-header .",[1],"show-operation.",[1],"game-show-operation{margin:",[0,34]," 0 0}\n.",[1],"show-header .",[1],"show-operation.",[1],"game-show-operation .",[1],"show-operation-btn{width:",[0,220],";width:100%}\n.",[1],"show-header .",[1],"show-operation.",[1],"game-show-operation .",[1],"collect-btn-wrapper,.",[1],"show-header .",[1],"show-operation.",[1],"game-show-operation .",[1],"share-btn{-webkit-flex:1;flex:1}\n.",[1],"show-header .",[1],"show-operation .",[1],"show-operation-btn{-webkit-align-items:center;align-items:center;border-radius:",[0,12],";color:#fff;display:-webkit-flex;display:flex;font-size:",[0,26],";font-weight:400;height:",[0,70],";-webkit-justify-content:center;justify-content:center;text-align:center;width:",[0,320],"}\n.",[1],"show-header .",[1],"show-operation .",[1],"collect-img{height:",[0,30],";margin-right:",[0,18],";width:",[0,30],"}\n@-webkit-keyframes redCollect{0%{-webkit-transform:scale3d(0,0,0);transform:scale3d(0,0,0)}\n20%{-webkit-transform:scale3d(1,1,1);transform:scale3d(1,1,1)}\n40%{-webkit-transform:scale3d(.9,.9,.9);transform:scale3d(.9,.9,.9)}\n60%{-webkit-transform:scale3d(1.1,1.1,1.1);transform:scale3d(1.1,1.1,1.1)}\n100%{-webkit-transform:scale3d(1,1,1);transform:scale3d(1,1,1)}\n}@keyframes redCollect{0%{-webkit-transform:scale3d(0,0,0);transform:scale3d(0,0,0)}\n20%{-webkit-transform:scale3d(1,1,1);transform:scale3d(1,1,1)}\n40%{-webkit-transform:scale3d(.9,.9,.9);transform:scale3d(.9,.9,.9)}\n60%{-webkit-transform:scale3d(1.1,1.1,1.1);transform:scale3d(1.1,1.1,1.1)}\n100%{-webkit-transform:scale3d(1,1,1);transform:scale3d(1,1,1)}\n}@-webkit-keyframes whiteCollect{0%{-webkit-transform:scale3d(0,0,0);transform:scale3d(0,0,0)}\n100%{-webkit-transform:scale3d(1,1,1);transform:scale3d(1,1,1)}\n}@keyframes whiteCollect{0%{-webkit-transform:scale3d(0,0,0);transform:scale3d(0,0,0)}\n100%{-webkit-transform:scale3d(1,1,1);transform:scale3d(1,1,1)}\n}.",[1],"show-header .",[1],"show-operation .",[1],"collect-img-red{-webkit-animation:redCollect 1s;animation:redCollect 1s}\n.",[1],"show-header .",[1],"show-operation .",[1],"collect-img-white{-webkit-animation:whiteCollect .5s;animation:whiteCollect .5s}\n.",[1],"show-header .",[1],"show-operation .",[1],"share-btn{margin-left:",[0,30],"}\n.",[1],"show-header .",[1],"show-operation .",[1],"share-btn .",[1],"share-img{height:",[0,36],";margin-right:",[0,18],";width:",[0,36],"}\n.",[1],"show-header .",[1],"sell-tag-in-header{bottom:0;left:0;position:absolute}\n.",[1],"show-header .",[1],"sale-label{color:#f1cba0;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;font-size:",[0,22],";font-weight:400;line-height:",[0,48],";overflow:hidden;padding:",[0,26]," ",[0,24]," ",[0,0],"}\n.",[1],"show-header .",[1],"sale-label-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-right:21px}\n.",[1],"show-header .",[1],"sale-label-item wx-text{opacity:.8}\n.",[1],"show-header .",[1],"sale-label wx-image{height:",[0,24],";margin:",[0,-2]," ",[0,6]," 0 0;width:",[0,24],"}\n.",[1],"sale-text{background:#fff;padding:",[0,30],"}\n.",[1],"sale-text-box{background:linear-gradient(322deg,#f3f3f3,#fcfcfc);border-radius:",[0,12],";padding:",[0,40],";text-align:left}\n.",[1],"sale-text-box-img,.",[1],"sale-text-box-img wx-image{height:",[0,40],";width:",[0,192],"}\n.",[1],"sale-text-box .",[1],"qiangpiao{width:",[0,152],"!important}\n.",[1],"sale-text-box-content{color:#666;font-size:",[0,26],";font-weight:400;margin-top:",[0,10],"}\n.",[1],"sale-text-box-content .",[1],"content-box{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"sale-text-box-content .",[1],"content-box-text wx-button{line-height:",[0,40],"}\n.",[1],"sale-text-box-content .",[1],"content-box .",[1],"point{display:inline-block;height:",[0,40],";margin-right:",[0,12],";position:relative;width:",[0,6],"}\n.",[1],"sale-text-box-content .",[1],"content-box .",[1],"point\x3ewx-view{background:#666;border-radius:",[0,6],";display:block;height:",[0,6],";left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,6],"}\n.",[1],"fold-mask-tip{height:",[0,800],";overflow:hidden;padding-bottom:",[0,140],"}\n.",[1],"fold-mask-tip.",[1],"detail{height:",[0,2896],"}\n.",[1],"pb88{padding-bottom:",[0,88],"}\n.",[1],"fold-tip,.",[1],"sell-btn{position:relative}\n.",[1],"sell-btn{background-image:linear-gradient(-137deg,#fa3a3d,#f03d37);border-radius:",[0,200],";color:#fff;font-size:",[0,30],";font-weight:500;height:",[0,88],";line-height:",[0,88],";margin:0 auto;overflow:hidden;text-align:center;vertical-align:middle;width:100%}\n.",[1],"sell-btn.",[1],"with-yueban{border-radius:0 ",[0,200]," ",[0,200]," 0}\n.",[1],"yueban-share-btn{background-image:linear-gradient(90deg,#ffe2c8,#ffccac);border-radius:",[0,200]," 0 0 ",[0,200],";color:#7c2522;font-size:",[0,30],";font-weight:500;height:",[0,88],";line-height:",[0,88],";margin:0 auto;overflow:hidden;vertical-align:middle;width:100%}\n.",[1],"yueban-share-btn .",[1],"yueban-icon{bottom:0;height:",[0,106],";left:0;position:absolute;width:",[0,126],"}\n.",[1],"yueban-share-btn .",[1],"yueban-txt{margin-left:",[0,134],"}\n.",[1],"sell-btn-disabled{background-color:#ccc;background-image:none}\n.",[1],"iphoneX-padding{padding-bottom:",[0,34],"}\n.",[1],"willsell-no-remind-btn,.",[1],"willsell-remind-btn{border-radius:",[0,200],";margin:0 auto;overflow:hidden;width:100%}\n.",[1],"willsell-no-remind-btn.",[1],"with-yueban,.",[1],"willsell-remind-btn.",[1],"with-yueban{border-radius:0 ",[0,200]," ",[0,200]," 0}\n.",[1],"willsell-remind-btn-priorbuy{height:100%;width:100%}\n.",[1],"sell-tag-in-header-image{bottom:0;height:",[0,62],";left:0;position:absolute;width:",[0,202],"}\n.",[1],"sell-tag-in-header-image wx-image{height:100%;width:100%}\n.",[1],"onsale-end-button-contain{-webkit-align-items:center;align-items:center;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-justify-content:center;justify-content:center;-webkit-transform:translate3d(0,0,0);transform:translate3d(0,0,0);z-index:1}\n.",[1],"onsale-end-button-bottom-container{background:#fff;border-radius:",[0,24]," ",[0,24]," 0 0;bottom:0;box-shadow:0 ",[0,-4]," ",[0,36]," 0 rgba(0,0,0,.05);box-sizing:initial;left:0;padding:",[0,20]," ",[0,32],";position:fixed;right:0;z-index:5}\n.",[1],"buy-btn-wrapper{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;padding-bottom:env(safe-area-inset-bottom);width:100%}\n.",[1],"login-button-class,.",[1],"noremind-noprior-container,.",[1],"remind-noprior-container{width:100%}\n.",[1],"sell-btn-prior-buy{background-image:linear-gradient(-137deg,#fa3a3d,#f03d37);color:#fff;font-size:",[0,30],";font-weight:500;line-height:",[0,88],";text-align:center;vertical-align:middle}\n.",[1],"prior-button-container,.",[1],"sell-btn-prior-buy{height:",[0,88],";width:100%}\n.",[1],"crowded-text{margin-bottom:",[0,10],"}\n.",[1],"mb10{margin-bottom:",[0,20],"}\n.",[1],"mb10,.",[1],"mb8{position:relative}\n.",[1],"mb8{margin-bottom:",[0,16],"}\n.",[1],"detail-anchor,.",[1],"light-anchor,.",[1],"notice-anchor{height:",[0,100],";left:0;position:absolute;top:0;width:",[0,750],"}\n.",[1],"bomb-container{margin-bottom:",[0,8],";position:relative;width:100%}\n.",[1],"bomb-bottom{bottom:",[0,120],";left:0;margin:0 auto;padding-bottom:env(safe-area-inset-bottom);position:absolute;right:0;width:100%}\n.",[1],"showRecommand{margin-top:",[0,16],"}\n.",[1],"detail_ad_container{background-color:#fff;height:",[0,200],";margin-bottom:",[0,16],";overflow:hidden;padding:",[0,30]," 0;width:100%}\n.",[1],"detail_ad{height:",[0,200],";margin:0 auto;width:",[0,690],"}\n.",[1],"detail_ad_image{width:100%}\n.",[1],"privilege-buy{color:#666;display:inline-block;font-size:",[0,26],";font-weight:400;line-height:",[0,40],"}\n.",[1],"privilege-buy-button{color:#f93a3c;font-weight:500;margin-left:",[0,10],";position:relative}\n.",[1],"privilege-buy-arrow{display:inline-block;height:",[0,20],";margin-left:",[0,10],";width:",[0,12],"}\n.",[1],"sell-btn-delay{display:block;margin-top:",[0,-15],"}\n.",[1],"sell-btn-more{display:block;font-size:",[0,24],";margin-top:",[0,-50],"}\n.",[1],"detail-notice{margin:",[0,28],";position:relative}\n.",[1],"detail-notice-title{height:",[0,130],";margin-bottom:",[0,-50],";width:100%}\n.",[1],"detail-notice-content{margin-top:",[0,-28],"}\n.",[1],"music{background:#fff;border-bottom:none;border-top:none;padding-bottom:",[0,20],"}\n.",[1],"music,.",[1],"music-title{box-sizing:border-box;color:#333}\n.",[1],"music-title{-webkit-align-items:center;align-items:center;border:0;clear:both;display:-webkit-flex;display:flex;font-size:",[0,30],";font-weight:700;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,26]," ",[0,30]," 0}\n.",[1],"music-title-text{color:#333;font-size:",[0,34],";font-weight:700}\n.",[1],"music .",[1],"kugou-music-wrap{padding:",[0,20]," ",[0,40]," 0}\n.",[1],"comments-wrapper{background:#fff;margin-bottom:",[0,16],";padding:",[0,50]," ",[0,30]," 0}\n.",[1],"comments-wrapper .",[1],"title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-weight:500;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"comments-wrapper .",[1],"title .",[1],"title_word{color:#333;font-size:",[0,34],";font-weight:700;line-height:",[0,48],"}\n.",[1],"comments-wrapper .",[1],"title .",[1],"title_post_comment{background-image:linear-gradient(94deg,#ff6256,#ff332b 96%);border-radius:16px;box-sizing:border-box;color:#fff;font-size:13px;height:28px;line-height:28px;text-align:center;width:72px}\n.",[1],"comments-wrapper .",[1],"comments-more{-webkit-align-items:center;align-items:center;color:#f03d37;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;height:44px;-webkit-justify-content:center;justify-content:center;width:100%}\n.",[1],"comments-wrapper .",[1],"comments-more .",[1],"comments-more-icon{height:",[0,28],";margin-left:",[0,4],";width:",[0,18],"}\n.",[1],"game-project .",[1],"share_button{margin-left:",[0,16],"}\n.",[1],"game-project .",[1],"collect-img,.",[1],"game-project .",[1],"share-img{height:",[0,36],"!important;width:",[0,36],"!important}\n.",[1],"game-project .",[1],"show-operation-btn{font-weight:700!important}\n.",[1],"game-project .",[1],"share-btn{margin-left:",[0,16],"!important}\n.",[1],"baseInfoCon{background:url(https://obj.pipi.cn/festatic/common/media/1661173031303-basic-bg.png)#fff no-repeat top;background-size:100% ",[0,140],";margin-bottom:",[0,16],";overflow:hidden;padding:",[0,32]," ",[0,32]," 0;position:relative;z-index:2}\n.",[1],"baseInfoCon.",[1],"hasWonderFulScene{background:#fff;border-radius:",[0,24]," ",[0,24]," 0 0;margin-top:",[0,-20],";padding:",[0,32]," ",[0,32]," 0}\n.",[1],"noRecommandBlock{height:",[0,60],";width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/index.wxss:1:6920)",{path:"./pages/show/detail/index.wxss"});
}$gwx16_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_66 || [];
function gz$gwx16_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'license-info-page'])
Z([3,'title'])
Z([3,'企业名称'])
Z([3,'content'])
Z([a,[[6],[[7],[3,'cutomer']],[3,'name']]])
Z(z[1])
Z([3,'统一社会信用代码'])
Z(z[3])
Z([a,[[6],[[7],[3,'cutomer']],[3,'qualificationCode']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_66=true;
var x=['./pages/show/detail/license-info-page/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_66_1()
var t3DC=e_[x[0]].j
var e4DC=_n('view')
_rz(z,e4DC,'class',0,e,s,gg)
var b5DC=_n('view')
_rz(z,b5DC,'class',1,e,s,gg)
var o6DC=_oz(z,2,e,s,gg)
_(b5DC,o6DC)
_(e4DC,b5DC)
var x7DC=_n('view')
_rz(z,x7DC,'class',3,e,s,gg)
var o8DC=_oz(z,4,e,s,gg)
_(x7DC,o8DC)
_(e4DC,x7DC)
var f9DC=_n('view')
_rz(z,f9DC,'class',5,e,s,gg)
var c0DC=_oz(z,6,e,s,gg)
_(f9DC,c0DC)
_(e4DC,f9DC)
var hAEC=_n('view')
_rz(z,hAEC,'class',7,e,s,gg)
var oBEC=_oz(z,8,e,s,gg)
_(hAEC,oBEC)
_(e4DC,hAEC)
_(r,e4DC)
_ic(x[1],e_,x[0],e,s,r,gg);
t3DC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/license-info-page/index.wxml'] = [$gwx16_XC_66, './pages/show/detail/license-info-page/index.wxml'];else __wxAppCode__['pages/show/detail/license-info-page/index.wxml'] = $gwx16_XC_66( './pages/show/detail/license-info-page/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/license-info-page/index.wxss'] = setCssToHead([".",[1],"license-info-page{background:url(https://p0.pipi.cn/rock/prod/common/image/702b6110381d0c558f6ff88ca24ad615.png?imageMogr2/thumbnail/2500x2500%3E);background-color:#fff;background-repeat:no-repeat;height:100vh;padding:",[0,40],";width:100vw}\n.",[1],"content{color:#222;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;margin-bottom:",[0,40],"}\n.",[1],"title{color:#666;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;margin-bottom:",[0,18],"}\n",],undefined,{path:"./pages/show/detail/license-info-page/index.wxss"});
}$gwx16_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_67 || [];
function gz$gwx16_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ticket-strategy-page'])
Z([3,'header'])
Z([3,'prefix'])
Z([3,'https://obj.pipi.cn/festatic/common/image/bfbc5be1b82b340432b116ed298f3063.png'])
Z([3,'title'])
Z([3,'https://obj.pipi.cn/festatic/common/image/6be721641aeecdbc143d0942cdc24cef.png'])
Z([3,'tips'])
Z([3,'抢票决战瞬息万变，万全准备助你成功'])
Z([[7],[3,'steps']])
Z([3,'content'])
Z([3,'item'])
Z([[7],[3,'stepsArray']])
Z([3,'index'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'item']],[1,'remind']],[[6],[[7],[3,'steps']],[3,'remind']]])
Z([3,'step'])
Z([3,'flex'])
Z([3,'step-tips'])
Z([a,[3,'STEP '],[[2,'+'],[[7],[3,'index']],[1,1]]])
Z([3,'step-title'])
Z([a,[[2,'?:'],[[7],[3,'needPreTicket']],[1,'预约想看的场次票档'],[1,'预约抢票']]])
Z([3,'popupVisible'])
Z([[2,'?:'],[[2,'!'],[[6],[[6],[[7],[3,'steps']],[3,'remind']],[3,'completed']]],[1,'step-btn'],[1,'complete-btn']])
Z([[6],[[6],[[7],[3,'steps']],[3,'remind']],[3,'completed']])
Z([1,0])
Z([a,[[2,'?:'],[[6],[[6],[[7],[3,'steps']],[3,'remind']],[3,'completed']],[1,'已预约'],[1,'去预约']]])
Z([3,'step-subTitle'])
Z([3,'建议使用猫眼App最新版本，开售前第一时间提醒您'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'item']],[1,'address']],[[6],[[7],[3,'steps']],[3,'address']]])
Z(z[14])
Z(z[15])
Z(z[16])
Z([a,z[17][1],z[17][2]])
Z(z[18])
Z([3,'填写收货地址'])
Z(z[20])
Z([[2,'?:'],[[2,'!'],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'completed']]],[1,'step-btn'],[1,'complete-btn']])
Z([3,'true'])
Z([1,2])
Z([a,[[2,'?:'],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'completed']],[1,'修改'],[1,'去填写']]])
Z(z[25])
Z([3,'该项目支持快递送票，可提前填写收货地址'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'related']],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'completed']]])
Z([3,'step-detail'])
Z([3,'step-name'])
Z([a,[[6],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'related']],[3,'recipientName']]])
Z([3,'step-info'])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'related']],[3,'provinceName']],[[6],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'related']],[3,'cityName']]],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[6],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'related']],[3,'provinceName']],[1,' ']],[[6],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'related']],[3,'qqDistrictName']]],[1,' ']],[[6],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'related']],[3,'poiName']]],[1,' ']],[[2,'||'],[[6],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'related']],[3,'houseNumber']],[1,'']]],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[6],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'related']],[3,'provinceName']],[1,' ']],[[2,'||'],[[6],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'related']],[3,'cityName']],[1,'']]],[1,' ']],[[6],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'related']],[3,'qqDistrictName']]],[1,' ']],[[6],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'related']],[3,'poiName']]],[1,' ']],[[2,'||'],[[6],[[6],[[6],[[7],[3,'steps']],[3,'address']],[3,'related']],[3,'houseNumber']],[1,'']]]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'item']],[1,'projectBuyerVO']],[[6],[[7],[3,'steps']],[3,'projectBuyerVO']]])
Z(z[14])
Z(z[15])
Z(z[16])
Z([a,z[17][1],z[17][2]])
Z(z[18])
Z([3,'填写购票人信息'])
Z(z[20])
Z([[2,'?:'],[[2,'!'],[[6],[[6],[[7],[3,'steps']],[3,'projectBuyerVO']],[3,'completed']]],[1,'step-btn'],[1,'complete-btn']])
Z(z[36])
Z([1,3])
Z([a,[[2,'?:'],[[6],[[6],[[7],[3,'steps']],[3,'projectBuyerVO']],[3,'completed']],[1,'修改'],[1,'去填写']]])
Z(z[25])
Z([3,'勾选1位购票人姓名、手机号即可'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'steps']],[3,'projectBuyerVO']],[3,'related']],[[6],[[6],[[7],[3,'steps']],[3,'projectBuyerVO']],[3,'completed']]])
Z(z[42])
Z(z[43])
Z([a,[[6],[[6],[[6],[[7],[3,'steps']],[3,'projectBuyerVO']],[3,'related']],[3,'userName']]])
Z(z[45])
Z([a,[3,'手机号 '],[[6],[[6],[[6],[[7],[3,'steps']],[3,'projectBuyerVO']],[3,'related']],[3,'areaCode']],[3,'-'],[[6],[[6],[[6],[[7],[3,'steps']],[3,'projectBuyerVO']],[3,'related']],[3,'mobile']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'item']],[1,'realname']],[[6],[[7],[3,'steps']],[3,'realname']]])
Z(z[14])
Z(z[15])
Z(z[16])
Z([a,z[17][1],z[17][2]])
Z(z[18])
Z([3,'填写实名制证件信息'])
Z(z[20])
Z([[2,'?:'],[[2,'!'],[[6],[[6],[[7],[3,'steps']],[3,'realname']],[3,'completed']]],[1,'step-btn'],[1,'complete-btn']])
Z(z[36])
Z([1,1])
Z([a,[[2,'?:'],[[6],[[6],[[7],[3,'steps']],[3,'realname']],[3,'completed']],[1,'修改'],[1,'去填写']]])
Z([[7],[3,'maxBuyLimitPerUser']])
Z(z[25])
Z([3,'该项目需要实名购票\n 最多可选'])
Z([3,'red'])
Z([a,[[7],[3,'maxBuyLimitPerUser']]])
Z([a,[3,'个实名信息，具体规则见演出详情\n 证件支持：'],[[6],[[6],[[7],[3,'steps']],[3,'realname']],[3,'idTypeNames']]])
Z([[6],[[6],[[7],[3,'steps']],[3,'realname']],[3,'related']])
Z(z[12])
Z([[2,'&&'],[[6],[[6],[[7],[3,'steps']],[3,'realname']],[3,'related']],[[6],[[6],[[7],[3,'steps']],[3,'realname']],[3,'completed']]])
Z(z[42])
Z(z[43])
Z([a,[[6],[[7],[3,'item']],[3,'userName']]])
Z(z[45])
Z([a,[[6],[[7],[3,'item']],[3,'idName']],[3,' '],[[6],[[7],[3,'item']],[3,'idNumber']]])
Z([3,'step-help'])
Z([3,'抢票当天准时来哦，小喵预祝您抢票顺利！'])
Z([3,'handleSubscribe'])
Z([[7],[3,'phone']])
Z([[7],[3,'projectId']])
Z([[7],[3,'showSubscribe']])
Z([[7],[3,'realnameVisible']])
Z([3,'selectRealname'])
Z(z[20])
Z(z[77])
Z(z[79])
Z(z[97])
Z([[7],[3,'addressVisible']])
Z([3,'selectAddress'])
Z(z[20])
Z(z[37])
Z(z[97])
Z([[7],[3,'buyerInfoVisible']])
Z([3,'selectBuyerInfo'])
Z(z[20])
Z(z[57])
Z(z[97])
Z([[2,'&&'],[[7],[3,'steps']],[[7],[3,'openCommunityGuide']]])
Z([3,'jumpToUrlPage'])
Z([3,'community-wrapper'])
Z([3,'img-1'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/bf0588ebb6a417b5fe7e511e6bd11ec1.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([[7],[3,'isGreatShow']])
Z([3,'text-1'])
Z([3,'加群第一时间获取'])
Z([3,'text-2'])
Z([3,'抢票资讯'])
Z(z[121])
Z([3,'加群领取'])
Z(z[123])
Z([3,'优惠福利'])
Z([3,'img-2'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/049b091641f65c3dee23bf9cef3cee0c.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([[7],[3,'showBackButton']])
Z([3,'footer'])
Z([3,'onBack'])
Z([3,'back-btn'])
Z([3,'搞定！继续浏览'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_67=true;
var x=['./pages/show/detail/ticket-strategy/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_67_1()
var oDEC=e_[x[0]].j
var lEEC=_n('view')
_rz(z,lEEC,'class',0,e,s,gg)
var bIEC=_n('view')
_rz(z,bIEC,'class',1,e,s,gg)
var oJEC=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(bIEC,oJEC)
var xKEC=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(bIEC,xKEC)
var oLEC=_n('view')
_rz(z,oLEC,'class',6,e,s,gg)
var fMEC=_oz(z,7,e,s,gg)
_(oLEC,fMEC)
_(bIEC,oLEC)
_(lEEC,bIEC)
var aFEC=_v()
_(lEEC,aFEC)
if(_oz(z,8,e,s,gg)){aFEC.wxVkey=1
var cNEC=_n('view')
_rz(z,cNEC,'class',9,e,s,gg)
var oREC=_v()
_(cNEC,oREC)
var lSEC=function(tUEC,aTEC,eVEC,gg){
var oXEC=_v()
_(eVEC,oXEC)
if(_oz(z,13,tUEC,aTEC,gg)){oXEC.wxVkey=1
var c2EC=_n('view')
_rz(z,c2EC,'class',14,tUEC,aTEC,gg)
var h3EC=_n('view')
_rz(z,h3EC,'class',15,tUEC,aTEC,gg)
var o4EC=_n('view')
var c5EC=_n('view')
_rz(z,c5EC,'class',16,tUEC,aTEC,gg)
var o6EC=_oz(z,17,tUEC,aTEC,gg)
_(c5EC,o6EC)
_(o4EC,c5EC)
var l7EC=_n('view')
_rz(z,l7EC,'class',18,tUEC,aTEC,gg)
var a8EC=_oz(z,19,tUEC,aTEC,gg)
_(l7EC,a8EC)
_(o4EC,l7EC)
_(h3EC,o4EC)
var t9EC=_mz(z,'view',['bindtap',20,'class',1,'data-completed',2,'data-index',3],[],tUEC,aTEC,gg)
var e0EC=_oz(z,24,tUEC,aTEC,gg)
_(t9EC,e0EC)
_(h3EC,t9EC)
_(c2EC,h3EC)
var bAFC=_n('view')
_rz(z,bAFC,'class',25,tUEC,aTEC,gg)
var oBFC=_oz(z,26,tUEC,aTEC,gg)
_(bAFC,oBFC)
_(c2EC,bAFC)
_(oXEC,c2EC)
}
var xYEC=_v()
_(eVEC,xYEC)
if(_oz(z,27,tUEC,aTEC,gg)){xYEC.wxVkey=1
var xCFC=_n('view')
_rz(z,xCFC,'class',28,tUEC,aTEC,gg)
var oDFC=_n('view')
_rz(z,oDFC,'class',29,tUEC,aTEC,gg)
var fEFC=_n('view')
var cFFC=_n('view')
_rz(z,cFFC,'class',30,tUEC,aTEC,gg)
var hGFC=_oz(z,31,tUEC,aTEC,gg)
_(cFFC,hGFC)
_(fEFC,cFFC)
var oHFC=_n('view')
_rz(z,oHFC,'class',32,tUEC,aTEC,gg)
var cIFC=_oz(z,33,tUEC,aTEC,gg)
_(oHFC,cIFC)
_(fEFC,oHFC)
_(oDFC,fEFC)
var oJFC=_mz(z,'view',['bindtap',34,'class',1,'data-completed',2,'data-index',3],[],tUEC,aTEC,gg)
var lKFC=_oz(z,38,tUEC,aTEC,gg)
_(oJFC,lKFC)
_(oDFC,oJFC)
_(xCFC,oDFC)
var aLFC=_n('view')
_rz(z,aLFC,'class',39,tUEC,aTEC,gg)
var eNFC=_oz(z,40,tUEC,aTEC,gg)
_(aLFC,eNFC)
var tMFC=_v()
_(aLFC,tMFC)
if(_oz(z,41,tUEC,aTEC,gg)){tMFC.wxVkey=1
var bOFC=_n('view')
_rz(z,bOFC,'class',42,tUEC,aTEC,gg)
var oPFC=_n('view')
_rz(z,oPFC,'class',43,tUEC,aTEC,gg)
var xQFC=_oz(z,44,tUEC,aTEC,gg)
_(oPFC,xQFC)
_(bOFC,oPFC)
var oRFC=_n('view')
_rz(z,oRFC,'class',45,tUEC,aTEC,gg)
var fSFC=_oz(z,46,tUEC,aTEC,gg)
_(oRFC,fSFC)
_(bOFC,oRFC)
_(tMFC,bOFC)
}
tMFC.wxXCkey=1
_(xCFC,aLFC)
_(xYEC,xCFC)
}
var oZEC=_v()
_(eVEC,oZEC)
if(_oz(z,47,tUEC,aTEC,gg)){oZEC.wxVkey=1
var cTFC=_n('view')
_rz(z,cTFC,'class',48,tUEC,aTEC,gg)
var hUFC=_n('view')
_rz(z,hUFC,'class',49,tUEC,aTEC,gg)
var oVFC=_n('view')
var cWFC=_n('view')
_rz(z,cWFC,'class',50,tUEC,aTEC,gg)
var oXFC=_oz(z,51,tUEC,aTEC,gg)
_(cWFC,oXFC)
_(oVFC,cWFC)
var lYFC=_n('view')
_rz(z,lYFC,'class',52,tUEC,aTEC,gg)
var aZFC=_oz(z,53,tUEC,aTEC,gg)
_(lYFC,aZFC)
_(oVFC,lYFC)
_(hUFC,oVFC)
var t1FC=_mz(z,'view',['bindtap',54,'class',1,'data-completed',2,'data-index',3],[],tUEC,aTEC,gg)
var e2FC=_oz(z,58,tUEC,aTEC,gg)
_(t1FC,e2FC)
_(hUFC,t1FC)
_(cTFC,hUFC)
var b3FC=_n('view')
_rz(z,b3FC,'class',59,tUEC,aTEC,gg)
var x5FC=_oz(z,60,tUEC,aTEC,gg)
_(b3FC,x5FC)
var o6FC=_n('br')
_(b3FC,o6FC)
var o4FC=_v()
_(b3FC,o4FC)
if(_oz(z,61,tUEC,aTEC,gg)){o4FC.wxVkey=1
var f7FC=_n('view')
_rz(z,f7FC,'class',62,tUEC,aTEC,gg)
var c8FC=_n('view')
_rz(z,c8FC,'class',63,tUEC,aTEC,gg)
var h9FC=_oz(z,64,tUEC,aTEC,gg)
_(c8FC,h9FC)
_(f7FC,c8FC)
var o0FC=_n('view')
_rz(z,o0FC,'class',65,tUEC,aTEC,gg)
var cAGC=_oz(z,66,tUEC,aTEC,gg)
_(o0FC,cAGC)
_(f7FC,o0FC)
_(o4FC,f7FC)
}
o4FC.wxXCkey=1
_(cTFC,b3FC)
_(oZEC,cTFC)
}
var f1EC=_v()
_(eVEC,f1EC)
if(_oz(z,67,tUEC,aTEC,gg)){f1EC.wxVkey=1
var oBGC=_n('view')
_rz(z,oBGC,'class',68,tUEC,aTEC,gg)
var aDGC=_n('view')
_rz(z,aDGC,'class',69,tUEC,aTEC,gg)
var tEGC=_n('view')
var eFGC=_n('view')
_rz(z,eFGC,'class',70,tUEC,aTEC,gg)
var bGGC=_oz(z,71,tUEC,aTEC,gg)
_(eFGC,bGGC)
_(tEGC,eFGC)
var oHGC=_n('view')
_rz(z,oHGC,'class',72,tUEC,aTEC,gg)
var xIGC=_oz(z,73,tUEC,aTEC,gg)
_(oHGC,xIGC)
_(tEGC,oHGC)
_(aDGC,tEGC)
var oJGC=_mz(z,'view',['bindtap',74,'class',1,'data-completed',2,'data-index',3],[],tUEC,aTEC,gg)
var fKGC=_oz(z,78,tUEC,aTEC,gg)
_(oJGC,fKGC)
_(aDGC,oJGC)
_(oBGC,aDGC)
var lCGC=_v()
_(oBGC,lCGC)
if(_oz(z,79,tUEC,aTEC,gg)){lCGC.wxVkey=1
var cLGC=_n('view')
_rz(z,cLGC,'class',80,tUEC,aTEC,gg)
var hMGC=_n('text')
var oNGC=_oz(z,81,tUEC,aTEC,gg)
_(hMGC,oNGC)
var cOGC=_n('text')
_rz(z,cOGC,'class',82,tUEC,aTEC,gg)
var oPGC=_oz(z,83,tUEC,aTEC,gg)
_(cOGC,oPGC)
_(hMGC,cOGC)
var lQGC=_oz(z,84,tUEC,aTEC,gg)
_(hMGC,lQGC)
_(cLGC,hMGC)
var aRGC=_v()
_(cLGC,aRGC)
var tSGC=function(bUGC,eTGC,oVGC,gg){
var oXGC=_v()
_(oVGC,oXGC)
if(_oz(z,87,bUGC,eTGC,gg)){oXGC.wxVkey=1
var fYGC=_n('view')
_rz(z,fYGC,'class',88,bUGC,eTGC,gg)
var cZGC=_n('view')
_rz(z,cZGC,'class',89,bUGC,eTGC,gg)
var h1GC=_oz(z,90,bUGC,eTGC,gg)
_(cZGC,h1GC)
_(fYGC,cZGC)
var o2GC=_n('view')
_rz(z,o2GC,'class',91,bUGC,eTGC,gg)
var c3GC=_oz(z,92,bUGC,eTGC,gg)
_(o2GC,c3GC)
_(fYGC,o2GC)
_(oXGC,fYGC)
}
oXGC.wxXCkey=1
return oVGC
}
aRGC.wxXCkey=2
_2z(z,85,tSGC,tUEC,aTEC,gg,aRGC,'item','index','index')
_(lCGC,cLGC)
}
lCGC.wxXCkey=1
_(f1EC,oBGC)
}
oXEC.wxXCkey=1
xYEC.wxXCkey=1
oZEC.wxXCkey=1
f1EC.wxXCkey=1
return eVEC
}
oREC.wxXCkey=2
_2z(z,11,lSEC,e,s,gg,oREC,'item','index','index')
var o4GC=_n('view')
_rz(z,o4GC,'class',93,e,s,gg)
var l5GC=_oz(z,94,e,s,gg)
_(o4GC,l5GC)
_(cNEC,o4GC)
var a6GC=_mz(z,'remind-modal',['bind:closeRemind',95,'mobile',1,'performanceId',2,'show',3],[],e,s,gg)
_(cNEC,a6GC)
var hOEC=_v()
_(cNEC,hOEC)
if(_oz(z,99,e,s,gg)){hOEC.wxVkey=1
var t7GC=_mz(z,'popup-realname',['bind:on-selectRealname',100,'bind:on-visible',1,'data-index',2,'maxCheckNumber',3,'projectId',4],[],e,s,gg)
_(hOEC,t7GC)
}
var oPEC=_v()
_(cNEC,oPEC)
if(_oz(z,105,e,s,gg)){oPEC.wxVkey=1
var e8GC=_mz(z,'popup-address',['bind:on-selectAddr',106,'bind:on-visible',1,'data-index',2,'projectId',3],[],e,s,gg)
_(oPEC,e8GC)
}
var cQEC=_v()
_(cNEC,cQEC)
if(_oz(z,110,e,s,gg)){cQEC.wxVkey=1
var b9GC=_mz(z,'popup-buyer-info',['bind:on-selectBuyerInfo',111,'bind:on-visible',1,'data-index',2,'projectId',3],[],e,s,gg)
_(cQEC,b9GC)
}
hOEC.wxXCkey=1
hOEC.wxXCkey=3
oPEC.wxXCkey=1
oPEC.wxXCkey=3
cQEC.wxXCkey=1
cQEC.wxXCkey=3
_(aFEC,cNEC)
}
var tGEC=_v()
_(lEEC,tGEC)
if(_oz(z,115,e,s,gg)){tGEC.wxVkey=1
var o0GC=_mz(z,'view',['catchtap',116,'class',1],[],e,s,gg)
var oBHC=_mz(z,'image',['class',118,'src',1],[],e,s,gg)
_(o0GC,oBHC)
var xAHC=_v()
_(o0GC,xAHC)
if(_oz(z,120,e,s,gg)){xAHC.wxVkey=1
var fCHC=_n('view')
_rz(z,fCHC,'class',121,e,s,gg)
var cDHC=_oz(z,122,e,s,gg)
_(fCHC,cDHC)
_(xAHC,fCHC)
var hEHC=_n('view')
_rz(z,hEHC,'class',123,e,s,gg)
var oFHC=_oz(z,124,e,s,gg)
_(hEHC,oFHC)
_(xAHC,hEHC)
}
else{xAHC.wxVkey=2
var cGHC=_n('view')
_rz(z,cGHC,'class',125,e,s,gg)
var oHHC=_oz(z,126,e,s,gg)
_(cGHC,oHHC)
_(xAHC,cGHC)
var lIHC=_n('view')
_rz(z,lIHC,'class',127,e,s,gg)
var aJHC=_oz(z,128,e,s,gg)
_(lIHC,aJHC)
_(xAHC,lIHC)
}
var tKHC=_mz(z,'image',['class',129,'src',1],[],e,s,gg)
_(o0GC,tKHC)
xAHC.wxXCkey=1
_(tGEC,o0GC)
}
var eHEC=_v()
_(lEEC,eHEC)
if(_oz(z,131,e,s,gg)){eHEC.wxVkey=1
var eLHC=_n('view')
_rz(z,eLHC,'class',132,e,s,gg)
var bMHC=_mz(z,'view',['bindtap',133,'class',1],[],e,s,gg)
var oNHC=_oz(z,135,e,s,gg)
_(bMHC,oNHC)
_(eLHC,bMHC)
_(eHEC,eLHC)
}
aFEC.wxXCkey=1
aFEC.wxXCkey=3
tGEC.wxXCkey=1
eHEC.wxXCkey=1
_(r,lEEC)
_ic(x[1],e_,x[0],e,s,r,gg);
oDEC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/ticket-strategy/index.wxml'] = [$gwx16_XC_67, './pages/show/detail/ticket-strategy/index.wxml'];else __wxAppCode__['pages/show/detail/ticket-strategy/index.wxml'] = $gwx16_XC_67( './pages/show/detail/ticket-strategy/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/ticket-strategy/index.wxss'] = setCssToHead([".",[1],"ticket-strategy-page{background-color:#f6f6f6;background-image:url(https://obj.pipi.cn/festatic/common/image/371af6f077f35dfdfb3b55ae434e014e.png);background-position:0 0;background-repeat:no-repeat;background-size:100% ",[0,300],";min-height:100vh;text-align:center;width:100%}\n.",[1],"header{padding:",[0,60]," ",[0,12],";text-align:left}\n.",[1],"header .",[1],"prefix{height:",[0,112],";width:",[0,112],"}\n.",[1],"header .",[1],"prefix,.",[1],"header .",[1],"title{display:inline-block;vertical-align:middle}\n.",[1],"header .",[1],"title{height:",[0,64],";width:",[0,240],"}\n.",[1],"tips{color:#999;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;margin-top:",[0,-20],";padding-left:",[0,112],";width:-webkit-max-content;width:max-content}\n.",[1],"content{min-height:",[0,400],";padding:0 ",[0,40],"}\n.",[1],"content .",[1],"step{background-color:#fff;border-radius:",[0,22],";box-shadow:0 ",[0,4]," ",[0,12]," 0 rgba(0,0,0,.03);margin-bottom:",[0,24],";padding:",[0,40],";text-align:left}\n.",[1],"content .",[1],"flex{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"content .",[1],"step-tips{color:#f03d37;font-family:DINPro-Bold;font-size:",[0,24],";font-weight:700;line-height:",[0,30],";margin-bottom:",[0,12],"}\n.",[1],"content .",[1],"step-title{color:#222;font-family:PingFangSC-Medium;font-size:",[0,32],";font-weight:500;line-height:",[0,44],";margin-bottom:",[0,10],"}\n.",[1],"content .",[1],"step-subTitle{color:#999;word-break:break-all}\n.",[1],"content .",[1],"step-subTitle,.",[1],"content .",[1],"step-subTitle .",[1],"red{font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,44],"}\n.",[1],"content .",[1],"step-subTitle .",[1],"red{color:#ff443c}\n.",[1],"content .",[1],"step-btn{background-image:linear-gradient(90deg,#f53 5%,#f34 95%);color:#fff}\n.",[1],"content .",[1],"complete-btn,.",[1],"content .",[1],"step-btn{border-radius:",[0,48],";font-family:PingFangSC-Semibold;font-size:",[0,24],";font-weight:600;height:",[0,64],";line-height:",[0,64],";text-align:center;width:",[0,128],"}\n.",[1],"content .",[1],"complete-btn{background:#fff4f4;color:#f34}\n.",[1],"content .",[1],"step-help{color:#999;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,44],";margin-top:",[0,48],"}\n.",[1],"content .",[1],"step-detail{background:#f6f6f6;border-radius:",[0,22],";box-shadow:0 ",[0,4]," ",[0,12]," 0 rgba(0,0,0,.03);margin-top:",[0,16],";padding:",[0,16],"}\n.",[1],"content .",[1],"step-detail .",[1],"step-name{line-height:",[0,44],"}\n.",[1],"content .",[1],"step-detail .",[1],"step-info,.",[1],"content .",[1],"step-detail .",[1],"step-name{color:#999;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400}\n.",[1],"content .",[1],"step-detail .",[1],"step-info{line-height:normal}\n.",[1],"footer{margin-top:",[0,40],";padding-bottom:",[0,68],"}\n.",[1],"footer .",[1],"back-btn{background:linear-gradient(137deg,#fa3a3d,#f03d37);border-radius:",[0,44],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;height:",[0,88],";line-height:",[0,88],";margin:auto;width:",[0,670],"}\n.",[1],"modal-content{color:#333;font-family:PingFangSC-Semibold;font-size:",[0,38],";font-weight:700;letter-spacing:0;margin-top:",[0,40],";text-align:center}\n.",[1],"modal-content .",[1],"modal-info{margin-bottom:",[0,14],"}\n.",[1],"modal-content .",[1],"modal-phone{color:#333;font-family:DINAlternate-Bold;font-size:",[0,38],";font-weight:700;letter-spacing:0;text-align:center}\n.",[1],"modal-content .",[1],"modal-tips{color:#999;letter-spacing:0;text-align:center}\n.",[1],"community-wrapper,.",[1],"modal-content .",[1],"modal-tips{font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400}\n.",[1],"community-wrapper{-webkit-align-items:center;align-items:center;color:#222;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;line-height:",[0,44],";margin:",[0,20]," 0 ",[0,40],"}\n.",[1],"community-wrapper .",[1],"img-1{height:",[0,40],";margin-right:",[0,8],";width:",[0,88],"}\n.",[1],"community-wrapper .",[1],"img-2{height:",[0,24],";width:",[0,24],"}\n.",[1],"community-wrapper .",[1],"text-1{margin-right:",[0,8],"}\n.",[1],"community-wrapper .",[1],"text-2{color:#f34;font-family:PingFangSC-Semibold;font-weight:bolder;margin-right:",[0,8],"}\n",],undefined,{path:"./pages/show/detail/ticket-strategy/index.wxss"});
}$gwx16_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_68 || [];
function gz$gwx16_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'show-detail-height'])
Z([[7],[3,'navigationBtns']])
Z(z[1])
Z([[7],[3,'customStyle']])
Z([3,'customNavigtaion'])
Z([[7],[3,'navigationBgColor']])
Z([[7],[3,'navigationText']])
Z([[7],[3,'isShowReminderPublicModal']])
Z([3,'width:0;height:0;overflow:hidden'])
Z([3,'make-image-canvas'])
Z([3,'position:absolute; top: -10000px; width:750px;height:1334px'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'performanceInfo']],[[2,'!'],[[7],[3,'isPageLoading']]]],[[2,'!'],[[7],[3,'isLoadingPageError']]]])
Z([3,'handleClickCategoryNewPage'])
Z([a,[3,'new_detail_page '],[[2,'?:'],[[7],[3,'isShowNewPageByCategory']],[1,'is-category'],[1,'']]])
Z([3,'scroll-view'])
Z([1,true])
Z([3,'closeShareModal'])
Z([3,'drawShareModal'])
Z([3,'saveShareImage'])
Z([3,'componentReport'])
Z([[7],[3,'performanceInfo']])
Z([[6],[[7],[3,'performanceInfo']],[3,'performanceId']])
Z([[7],[3,'showFlag']])
Z([[7],[3,'isShowNewPageByCategory']])
Z([3,'category-index-tab-header'])
Z([a,[3,'top: '],[[7],[3,'indexTabFixedTop']],[3,'px; opacity:'],[[7],[3,'tabOpacity']],[3,'; display:'],[[7],[3,'tabDisplay']],[3,'; pointer-events: '],[[2,'?:'],[[2,'=='],[[7],[3,'tabOpacity']],[1,0]],[1,'none'],[1,'all']]])
Z([[7],[3,'tabList']])
Z([3,'id'])
Z([3,'handleTabClick'])
Z([a,[3,'tab-header-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'id']],[[7],[3,'activeId']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'indicator-line'])
Z([[7],[3,'showNameToolTips']])
Z([3,'nameAll'])
Z([3,'tooltip'])
Z([a,z[25][1],[[7],[3,'tooltipTop']],[3,'px; left: '],[[7],[3,'tooltipLeft']],[3,'px']])
Z([a,[[6],[[7],[3,'performanceInfo']],[3,'name']]])
Z([3,'css-arrow'])
Z([3,'base-info-category'])
Z([a,[3,'base-info-category__color '],[[7],[3,'categoryBasicInfoClass']]])
Z([a,[3,'base-info-category__inner '],[[2,'?:'],[[6],[[7],[3,'performanceInfo']],[3,'showCoupon']],[1,'has-discount'],[1,'']]])
Z([3,'handleHideToolTip'])
Z([3,'handleShowToolTip'])
Z([3,'seatImgStats'])
Z([3,'popupDiscountDetail'])
Z([3,'category-basic-info'])
Z([[7],[3,'performanceDuration']])
Z(z[20])
Z(z[33])
Z([[7],[3,'showCoupon']])
Z([3,'discountInformation'])
Z(z[45])
Z([[6],[[7],[3,'performanceInfo']],[3,'promotionFloorTitles']])
Z([[7],[3,'promotional']])
Z([[6],[[7],[3,'performanceInfo']],[3,'address']])
Z([[6],[[7],[3,'performanceInfo']],[3,'cityName']])
Z([[7],[3,'journeyGuide']])
Z([[6],[[7],[3,'performanceInfo']],[3,'lat']])
Z([[6],[[7],[3,'performanceInfo']],[3,'lng']])
Z(z[21])
Z([[6],[[7],[3,'performanceInfo']],[3,'shopName']])
Z([[7],[3,'isShowServiceTitleBar']])
Z([3,'service-title-divider'])
Z([3,'service-title-divider__inner'])
Z(z[62])
Z([3,'toggleServiceDetailWithStats'])
Z(z[21])
Z([[6],[[7],[3,'performanceInfo']],[3,'serviceTitleList']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isFirstBuyFirstGetProject']]],[[2,'&&'],[[7],[3,'isPrivilege']],[[2,'==='],[[7],[3,'saleStatus']],[1,1]]]],[[2,'!'],[[7],[3,'countDownEnd']]]],[[2,'||'],[[2,'==='],[[7],[3,'privilegeActivityStatus']],[1,1]],[[2,'==='],[[7],[3,'privilegeActivityStatus']],[1,2]]]])
Z([3,'openPrivilegePreSale'])
Z([[7],[3,'isLogin']])
Z([[7],[3,'validateResult']])
Z([[2,'==='],[[7],[3,'saleStatus']],[1,1]])
Z(z[15])
Z([[6],[[7],[3,'performanceInfo']],[3,'modelStyle']])
Z(z[73])
Z([[6],[[6],[[7],[3,'performanceInfo']],[3,'saleRemindVO']],[3,'needPreSelect']])
Z([[6],[[7],[3,'performanceInfo']],[3,'prefillCompleted']])
Z(z[21])
Z([[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,2]],[[2,'==='],[[7],[3,'saleStatus']],[1,4]]])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'scoreStatus']],[[6],[[7],[3,'commentInfo']],[3,'score']]],[[6],[[7],[3,'commentInfo']],[3,'commentStatus']]])
Z([3,'postComment'])
Z([3,'toMyCommentList'])
Z([[7],[3,'commentInfo']])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[[6],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[3,'commentList']]],[[4],[[5]]]])
Z([[2,'&&'],[[7],[3,'isLogin']],[[6],[[7],[3,'commentInfo']],[3,'commented']]])
Z([[2,'!'],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[[6],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[3,'commentList']]]]])
Z(z[21])
Z([[6],[[7],[3,'commentInfo']],[3,'score']])
Z([[6],[[7],[3,'commentInfo']],[3,'tabCounts']])
Z([[6],[[7],[3,'performanceInfo']],[3,'wantToSeeCount']])
Z([3,'ensureLoginAndOnCollect'])
Z([[7],[3,'isCollect']])
Z([[6],[[7],[3,'performanceInfo']],[3,'userAvatarList']])
Z(z[91])
Z([[2,'>'],[[6],[[7],[3,'dateCardList']],[3,'length']],[1,0]])
Z([[7],[3,'dateCardList']])
Z([[7],[3,'hasMore']])
Z([[7],[3,'isDegradeCalPrice']])
Z(z[75])
Z(z[21])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'performanceInfo']],[3,'promotional']],[[6],[[6],[[7],[3,'performanceInfo']],[3,'promotional']],[3,'groupBuyVOList']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'performanceInfo']],[3,'promotional']],[3,'groupBuyVOList']],[3,'length']],[1,0]]])
Z([3,'getGroupBuy'])
Z([3,'onCountDownFinish'])
Z([[7],[3,'cityId']])
Z([[6],[[6],[[7],[3,'performanceInfo']],[3,'promotional']],[3,'groupBuyVOList']])
Z(z[21])
Z([[2,'&&'],[[7],[3,'performanceInfo']],[[6],[[7],[3,'performanceInfo']],[3,'projectServing']]])
Z([3,'detail_ad_container'])
Z([3,'navigateByAdSetting'])
Z([3,'detail_ad'])
Z([3,'detail_ad_image'])
Z([3,'widthFix'])
Z([[6],[[6],[[7],[3,'performanceInfo']],[3,'projectServing']],[3,'pictureURL']])
Z([[2,'&&'],[[7],[3,'projectHandleVO']],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,13]],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,14]]],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,15]]],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,16]]],[[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,17]]]])
Z([3,'detail-notice'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,13]])
Z([3,'detail-notice-title'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/delay-icon@3x.png'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,14]])
Z(z[118])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/cancel-icon@3x.png'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,15]])
Z(z[118])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/partdealy-icon@3x.png'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,16]])
Z(z[118])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/partcancel-icon@3x.png'])
Z([[2,'==='],[[6],[[7],[3,'performanceInfo']],[3,'saleStatus']],[1,17]])
Z(z[118])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/partcd-icon@3x.png'])
Z([3,'detail-notice-content'])
Z([[7],[3,'projectHandleVO']])
Z([3,'handleChangeActive'])
Z(z[25][2])
Z([3,'index-tab'])
Z(z[14])
Z(z[26])
Z([a,[3,'fold-tip detail '],[[2,'?:'],[[7],[3,'isShowDetail']],[1,'mb8'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isNeedMoreInDetail']],[[2,'?:'],[[7],[3,'detailFoldStatus']],[1,'fold-mask-tip'],[1,'pb88']],[1,'']]])
Z([3,'project-detail'])
Z(z[140])
Z([[7],[3,'isShowBrightPoint']])
Z([3,'onComponentReady'])
Z([3,'lightViewStats'])
Z([[7],[3,'brightName']])
Z([[6],[[7],[3,'componentIds']],[3,'light']])
Z([[7],[3,'brightPointList']])
Z([[7],[3,'isShowWonderFul']])
Z([3,'goToPhoto'])
Z([3,'goToVideo'])
Z([3,'videoOrPhotoClickStats'])
Z(z[143])
Z([3,'videoListViewStats'])
Z([[6],[[7],[3,'componentIds']],[3,'vedio']])
Z([[7],[3,'isAntiShake']])
Z([[7],[3,'photoNum']])
Z([[7],[3,'photoStageList']])
Z([[7],[3,'videoList']])
Z([[7],[3,'videoStageName']])
Z([[7],[3,'isShowMusicListComponent']])
Z([3,'music'])
Z([3,'music-title category'])
Z([3,'music-title-text'])
Z([a,[[2,'||'],[[6],[[7],[3,'kugoubaseInfo']],[3,'kugouSongsTitle']],[1,'艺人金曲']]])
Z([3,'kugou-music-wrap'])
Z([[6],[[7],[3,'kugoubaseInfo']],[3,'authorAvatar']])
Z([[6],[[7],[3,'kugoubaseInfo']],[3,'authorName']])
Z([3,'goToMusic'])
Z(z[143])
Z([3,'musicViewStats'])
Z([[6],[[7],[3,'componentIds']],[3,'music']])
Z([[7],[3,'musicList']])
Z([[7],[3,'isShowDetailComponent']])
Z(z[143])
Z([[6],[[7],[3,'componentIds']],[3,'detail']])
Z([[2,'&&'],[[7],[3,'performanceInfo']],[[6],[[7],[3,'performanceInfo']],[3,'detail']]])
Z([[7],[3,'richText']])
Z(z[15])
Z([3,'演出详情'])
Z([[7],[3,'isNeedMoreInDetail']])
Z([3,'toggleLightFoldMask'])
Z([[7],[3,'detailFoldStatus']])
Z(z[21])
Z(z[15])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'scoreStatus']],[[6],[[7],[3,'commentInfo']],[3,'queryComments']]],[[6],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[3,'commentList']]])
Z([[6],[[7],[3,'componentIds']],[3,'comment']])
Z([3,'project-comment'])
Z(z[187])
Z(z[185])
Z([3,'comments-wrapper category'])
Z([3,'title'])
Z([3,'title_word'])
Z([3,'热门评价'])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[7],[3,'isLogin']],[[6],[[7],[3,'commentInfo']],[3,'commented']]]],[[6],[[7],[3,'commentInfo']],[3,'commentStatus']]])
Z([3,'hotPostComment'])
Z([3,'title_post_comment'])
Z([3,'写评价'])
Z([[6],[[7],[3,'commentInfo']],[3,'hotCommentLists']])
Z([3,'index'])
Z([[7],[3,'statsHandler']])
Z([[7],[3,'item']])
Z(z[15])
Z([3,'comments-more'])
Z([3,'toCommentList'])
Z([a,[3,'全部'],[[6],[[6],[[7],[3,'commentInfo']],[3,'queryComments']],[3,'totalHits']],[3,'条评价']])
Z([3,'comments-more-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1664096586569-more_red.png'])
Z([a,[3,'fold-tip '],[[2,'?:'],[[2,'&&'],[[7],[3,'isNeedMoreInNotes']],[[2,'!'],[[7],[3,'isShowNewNotes']]]],[[2,'?:'],[[7],[3,'notesFoldStatus']],[1,'fold-mask-tip'],[1,'pb88']],[1,'']]])
Z([3,'project-notes'])
Z(z[209])
Z([[2,'&&'],[[7],[3,'isShowNoteComponent']],[[7],[3,'isShowNewNotes']]])
Z(z[143])
Z([3,'showBuyInstructionClickStats'])
Z([3,'showBuyInstructionViewStats'])
Z([[2,'?:'],[[7],[3,'isShowRecommand']],[1,'marginBottom10'],[1,'']])
Z([[7],[3,'newNotesList']])
Z([[2,'&&'],[[7],[3,'isShowNoteComponent']],[[2,'!'],[[7],[3,'isShowNewNotes']]]])
Z(z[143])
Z([[6],[[7],[3,'componentIds']],[3,'ticketNotes']])
Z([[2,'&&'],[[7],[3,'performanceInfo']],[[6],[[7],[3,'performanceInfo']],[3,'ticketNotes']]])
Z(z[177])
Z([3,'购票须知'])
Z([[2,'&&'],[[7],[3,'isNeedMoreInNotes']],[[2,'!'],[[7],[3,'isShowNewNotes']]]])
Z([3,'toggleDetailFoldMask'])
Z([[7],[3,'notesFoldStatus']])
Z(z[21])
Z([1,false])
Z([3,'project-recommend'])
Z(z[228])
Z([[2,'&&'],[[7],[3,'performanceInfo']],[[2,'!'],[[7],[3,'isDegradeDerivation']]]])
Z([[9],[[8],'projectId',[[6],[[7],[3,'performanceInfo']],[3,'performanceId']]],[[8],'venueId',[[6],[[7],[3,'performanceInfo']],[3,'shopId']]]])
Z([[2,'||'],[[6],[[7],[3,'performanceInfo']],[3,'shortName']],[1,'']])
Z(z[61])
Z([[2,'?:'],[[7],[3,'isShowRecommand']],[1,'showRecommand'],[1,'']])
Z([3,'recommand'])
Z([[7],[3,'isShowRecommand']])
Z([3,'onRecommandClick'])
Z(z[143])
Z([3,'recommandView'])
Z([[6],[[7],[3,'componentIds']],[3,'recommand']])
Z([[7],[3,'recommandList']])
Z([[7],[3,'recommandRedir']])
Z([[2,'!'],[[7],[3,'isShowRecommand']]])
Z([3,'noRecommandBlock'])
Z([[2,'!'],[[7],[3,'isShowNewPageByCategory']]])
Z([3,'baseInfoCon'])
Z(z[44])
Z(z[45])
Z(z[20])
Z(z[50])
Z(z[51])
Z(z[45])
Z(z[54])
Z([3,'buttonReaction'])
Z([[7],[3,'canShowTimeClick']])
Z(z[71])
Z(z[47])
Z(z[21])
Z([[6],[[7],[3,'performanceInfo']],[3,'showTimeRange']])
Z(z[55])
Z(z[56])
Z(z[57])
Z(z[58])
Z(z[59])
Z(z[21])
Z(z[61])
Z(z[62])
Z(z[66])
Z(z[21])
Z(z[68])
Z(z[102])
Z(z[103])
Z(z[104])
Z(z[105])
Z(z[106])
Z(z[21])
Z(z[80])
Z(z[69])
Z(z[70])
Z(z[71])
Z(z[72])
Z(z[73])
Z([[6],[[7],[3,'performanceInfo']],[3,'categoryId']])
Z(z[15])
Z(z[75])
Z(z[73])
Z(z[77])
Z(z[78])
Z(z[21])
Z(z[81])
Z(z[82])
Z(z[83])
Z(z[84])
Z(z[85])
Z(z[86])
Z(z[87])
Z(z[21])
Z(z[89])
Z(z[90])
Z(z[91])
Z(z[92])
Z(z[93])
Z(z[94])
Z(z[91])
Z(z[115])
Z(z[116])
Z(z[117])
Z(z[118])
Z(z[119])
Z(z[120])
Z(z[118])
Z(z[122])
Z(z[123])
Z(z[118])
Z(z[125])
Z(z[126])
Z(z[118])
Z(z[128])
Z(z[129])
Z(z[118])
Z(z[131])
Z(z[132])
Z(z[133])
Z([[2,'!'],[[2,'!'],[[7],[3,'isFirstBuyFirstGetProject']]]])
Z([3,'fbfg'])
Z([3,'fbfg-container'])
Z([3,'fbfg-title'])
Z([3,'fbfg-title-left'])
Z([3,'fbfg-title-img'])
Z([3,'aspectFill'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/xianfuxianqiang@3x.png'])
Z([3,'goFbFgRulesPage'])
Z([3,'fbfg-title-right'])
Z([3,'查看详细规则'])
Z([3,'fbfg-content'])
Z([[2,'==='],[[7],[3,'saleStatus']],[1,7]])
Z([3,'fbfg-content-item'])
Z([3,'fbfg-content-item-number'])
Z([3,'1'])
Z([3,'fbfg-content-item-content'])
Z([3,'fbfg-content-item-content-title'])
Z([3,'预约抢票'])
Z([3,'fbfg-content-item-content-content'])
Z([3,'点击下方按钮预约抢票，开抢前第一时间通知您'])
Z([[6],[[7],[3,'performanceInfo']],[3,'needPreInput']])
Z([3,'goToLogin'])
Z([3,'login-button-class'])
Z([3,'b_diuse2s1'])
Z(z[71])
Z(z[337])
Z([3,'login'])
Z(z[338])
Z([3,'2'])
Z(z[340])
Z(z[341])
Z([3,'预填信息'])
Z(z[343])
Z([3,'预填实名制及收货地址，抢票快人一步 '])
Z([3,'xianfuxianqiang_qutianxie'])
Z([3,'去填写'])
Z([3,'getPhoneNumber'])
Z([3,'visitPreInput'])
Z([[2,'!'],[[7],[3,'userPhoneNumber']]])
Z([3,'other'])
Z(z[337])
Z([3,'getPhoneUi'])
Z(z[338])
Z(z[353])
Z(z[340])
Z(z[341])
Z(z[356])
Z(z[343])
Z(z[358])
Z(z[359])
Z(z[360])
Z(z[337])
Z([3,'normalUi'])
Z(z[338])
Z(z[353])
Z(z[340])
Z(z[341])
Z(z[356])
Z(z[343])
Z(z[358])
Z(z[359])
Z(z[360])
Z(z[337])
Z(z[338])
Z([a,[[2,'?:'],[[6],[[7],[3,'performanceInfo']],[3,'needPreInput']],[1,3],[1,2]]])
Z(z[340])
Z(z[341])
Z([3,'先付抢号'])
Z(z[343])
Z([3,'依照付款先后时间，依次分配排队号'])
Z(z[337])
Z(z[338])
Z([a,[[2,'?:'],[[6],[[7],[3,'performanceInfo']],[3,'needPreInput']],[1,4],[1,3]]])
Z(z[340])
Z(z[341])
Z([3,'优先抢座'])
Z(z[343])
Z([3,'排队号越靠前，越先开始抢座'])
Z([[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,8]],[[2,'==='],[[7],[3,'saleStatus']],[1,9]]])
Z(z[332])
Z(z[337])
Z(z[338])
Z(z[339])
Z(z[340])
Z(z[341])
Z(z[392])
Z(z[343])
Z(z[394])
Z(z[337])
Z(z[338])
Z(z[353])
Z(z[340])
Z(z[341])
Z(z[400])
Z(z[343])
Z(z[402])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,10]],[[2,'==='],[[7],[3,'saleStatus']],[1,11]]],[[2,'==='],[[7],[3,'saleStatus']],[1,12]]])
Z(z[337])
Z(z[338])
Z(z[339])
Z(z[340])
Z(z[341])
Z([3,'先付抢号(已结束)'])
Z(z[343])
Z(z[394])
Z(z[337])
Z(z[338])
Z(z[353])
Z(z[340])
Z(z[341])
Z(z[400])
Z(z[343])
Z([a,[3,'全场最早抢座开始时间：'],[[6],[[6],[[7],[3,'fbfgActivityTimeInfo']],[3,'preBuyStartTimeFormatted']],[3,'onSaleTime']]])
Z(z[343])
Z([a,[3,'全场统一抢座结束时间：'],[[6],[[6],[[7],[3,'fbfgActivityTimeInfo']],[3,'preBuyEndTimeFormatted']],[3,'onSaleTime']]])
Z(z[343])
Z(z[402])
Z(z[108])
Z(z[109])
Z(z[110])
Z(z[111])
Z(z[112])
Z(z[113])
Z(z[114])
Z(z[25][2])
Z(z[136])
Z(z[14])
Z(z[26])
Z([a,z[139][1],z[139][2],z[139][3],z[139][4]])
Z(z[140])
Z(z[140])
Z(z[142])
Z(z[143])
Z(z[144])
Z(z[145])
Z(z[146])
Z(z[147])
Z(z[148])
Z(z[149])
Z(z[150])
Z(z[151])
Z(z[143])
Z(z[153])
Z(z[154])
Z(z[155])
Z(z[156])
Z(z[157])
Z(z[158])
Z(z[159])
Z(z[160])
Z(z[161])
Z([3,'music-title'])
Z(z[163])
Z([a,z[164][1]])
Z(z[165])
Z(z[166])
Z(z[167])
Z(z[168])
Z(z[143])
Z(z[170])
Z(z[171])
Z(z[172])
Z(z[173])
Z(z[143])
Z(z[175])
Z(z[176])
Z(z[177])
Z(z[15])
Z(z[179])
Z(z[180])
Z(z[181])
Z(z[182])
Z(z[21])
Z(z[15])
Z(z[185])
Z(z[186])
Z(z[187])
Z(z[187])
Z(z[185])
Z([3,'comments-wrapper'])
Z(z[191])
Z(z[192])
Z(z[193])
Z(z[194])
Z(z[195])
Z(z[196])
Z(z[197])
Z(z[198])
Z(z[200])
Z(z[201])
Z([a,[3,'c-'],[[7],[3,'index']]])
Z(z[15])
Z(z[203])
Z(z[204])
Z([a,z[205][1],z[205][2],z[205][3]])
Z(z[206])
Z(z[207])
Z([a,z[208][1],z[208][2]])
Z(z[209])
Z(z[209])
Z(z[211])
Z(z[143])
Z(z[213])
Z(z[214])
Z(z[215])
Z(z[216])
Z(z[217])
Z(z[143])
Z(z[219])
Z(z[220])
Z(z[177])
Z(z[222])
Z(z[223])
Z(z[224])
Z(z[225])
Z(z[21])
Z(z[227])
Z(z[228])
Z(z[228])
Z(z[230])
Z(z[231])
Z(z[232])
Z(z[61])
Z(z[234])
Z(z[235])
Z(z[236])
Z(z[237])
Z(z[143])
Z(z[239])
Z(z[240])
Z(z[241])
Z(z[242])
Z(z[243])
Z(z[244])
Z([[2,'&&'],[[7],[3,'performanceInfo']],[[2,'||'],[[2,'!'],[[7],[3,'isDegradePopup']]],[[6],[[7],[3,'performanceInfo']],[3,'needRealNameView']]]])
Z([[7],[3,'isDegradePopup']])
Z([[6],[[7],[3,'performanceInfo']],[3,'needRealNameView']])
Z(z[21])
Z([[7],[3,'showListModal']])
Z([3,'closePoolShowListModal'])
Z([[6],[[7],[3,'performanceInfo']],[3,'earlyOnSaleDay']])
Z(z[21])
Z([3,'ui-holding'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isShowBuyButton']],[[2,'!'],[[7],[3,'isPageLoading']]]],[[2,'!'],[[7],[3,'isLoadingPageError']]]])
Z([3,'onsale-end-button-bottom-container'])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,7]],[[2,'==='],[[7],[3,'saleStatus']],[1,8]]],[[2,'==='],[[7],[3,'saleStatus']],[1,9]]],[[2,'==='],[[7],[3,'saleStatus']],[1,10]]],[[2,'==='],[[7],[3,'saleStatus']],[1,11]]],[[2,'==='],[[7],[3,'saleStatus']],[1,12]]])
Z([3,'bomb-bottom'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'saleStatus']],[1,7]],[[6],[[7],[3,'firstBuyTimeInfo']],[3,'onSaleTime']]],[[2,'!'],[[7],[3,'isShowReminderPublic']]]],[[7],[3,'isNeedShowCountDownComponent']]],[[2,'>'],[[7],[3,'nowTime']],[[6],[[7],[3,'beforeSaleStatus']],[3,'countdownTime']]]])
Z([[7],[3,'firstBuyTimeInfo']])
Z([[7],[3,'currentTime']])
Z([3,'bomb'])
Z([[7],[3,'mistiming']])
Z([[7],[3,'saleStatus']])
Z([[7],[3,'bombShowStatus']])
Z([[2,'&&'],[[7],[3,'isShowReminderPublic']],[[2,'==='],[[7],[3,'saleStatus']],[1,7]]])
Z(z[573])
Z([[6],[[7],[3,'projectReserveVO']],[3,'copywriter']])
Z([[7],[3,'reminderPublicNumber']])
Z(z[578])
Z([[2,'&&'],[[2,'==='],[[7],[3,'btnType']],[1,'xianqiang_bunengqiang_youdaojishi']],[[6],[[7],[3,'firstGetTimeInfo']],[3,'onSaleTime']]])
Z([[7],[3,'firstGetTimeInfo']])
Z(z[574])
Z(z[575])
Z(z[576])
Z([3,'firstGet'])
Z(z[577])
Z(z[578])
Z(z[571])
Z([[2,'&&'],[[7],[3,'isFans']],[[2,'!'],[[7],[3,'countDownEnd']]]])
Z([3,'changePrivilegeStatus'])
Z([[7],[3,'countDownEnd']])
Z([[6],[[7],[3,'beforeSaleStatus']],[3,'countdownTime']])
Z([[6],[[6],[[7],[3,'performanceInfo']],[3,'privilegeActivityVo']],[3,'startTime']])
Z([[7],[3,'hasChangeStatus']])
Z([[7],[3,'isNeedOnSaleRemind']])
Z([[7],[3,'isNeedShowCountDownComponent']])
Z(z[576])
Z(z[574])
Z([[6],[[7],[3,'beforeSaleStatus']],[3,'projectOnSaleTime']])
Z(z[21])
Z([[6],[[7],[3,'performanceInfo']],[3,'privilegeActivityVo']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'saleStatus']],[1,1]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'beforeSaleStatus']],[3,'onSaleTime']]]]],[[2,'!'],[[7],[3,'countDownEnd']]]],[[2,'!'],[[7],[3,'isShowReminderPublic']]]],[[7],[3,'isNeedShowCountDownComponent']]],[[2,'>'],[[7],[3,'nowTime']],[[6],[[7],[3,'beforeSaleStatus']],[3,'countdownTime']]]])
Z([[7],[3,'beforeSaleStatus']])
Z([3,'handleShowCountDown'])
Z(z[574])
Z(z[575])
Z(z[595])
Z(z[576])
Z(z[577])
Z(z[578])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isShowReminderPublic']],[[2,'==='],[[7],[3,'saleStatus']],[1,1]]],[[2,'!'],[[7],[3,'countDownEnd']]]])
Z(z[607])
Z(z[581])
Z(z[582])
Z(z[578])
Z([3,'buy-btn-wrapper'])
Z(z[92])
Z(z[93])
Z(z[570])
Z([3,'onsale-end-button-contain'])
Z(z[346])
Z(z[347])
Z(z[348])
Z(z[71])
Z([3,'sell-btn'])
Z(z[351])
Z([a,[[7],[3,'btnText']]])
Z([3,'getPhoneNumberAndButtonReaction'])
Z([3,'normalButtonReaction'])
Z(z[363])
Z(z[364])
Z(z[629])
Z(z[366])
Z([a,z[631][1]])
Z(z[629])
Z(z[377])
Z([a,z[631][1]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,1]],[[2,'==='],[[7],[3,'saleStatus']],[1,2]]],[[2,'==='],[[7],[3,'saleStatus']],[1,3]]],[[2,'==='],[[7],[3,'saleStatus']],[1,4]]],[[2,'==='],[[7],[3,'saleStatus']],[1,5]]],[[2,'==='],[[7],[3,'saleStatus']],[1,15]]],[[2,'==='],[[7],[3,'saleStatus']],[1,16]]],[[2,'==='],[[7],[3,'saleStatus']],[1,17]]])
Z([[7],[3,'isActivity']])
Z(z[624])
Z([3,'right'])
Z([[2,'==='],[[7],[3,'priorBuyStatus']],[1,1]])
Z(z[346])
Z(z[347])
Z(z[348])
Z(z[71])
Z([3,'prior-button-container'])
Z(z[351])
Z([3,'getPhoneNumberAndPriorBuy'])
Z([3,'priorBuy'])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'priority']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'priority']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[364])
Z(z[651])
Z(z[366])
Z(z[651])
Z(z[377])
Z([[2,'==='],[[7],[3,'isAssemble']],[1,1]])
Z([3,'assembleButtonHandler'])
Z([[6],[[7],[3,'assembleInfo']],[3,'discount']])
Z([3,'left'])
Z([[2,'==='],[[7],[3,'btnType']],[1,'lijiyuding']])
Z(z[346])
Z(z[347])
Z(z[348])
Z(z[71])
Z([3,'sell-btn-prior-buy'])
Z(z[351])
Z([a,z[631][1]])
Z(z[632])
Z(z[633])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'Reserve']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'Reserve']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[364])
Z(z[670])
Z(z[366])
Z([a,z[631][1]])
Z(z[670])
Z(z[377])
Z([a,z[631][1]])
Z([[2,'||'],[[2,'==='],[[7],[3,'btnType']],[1,'lijigoupiao']],[[2,'==='],[[7],[3,'btnType']],[1,'yanchubufenquxiaoyanq']]])
Z(z[346])
Z(z[347])
Z(z[348])
Z(z[71])
Z(z[670])
Z(z[351])
Z([a,z[631][1]])
Z(z[632])
Z(z[633])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'order']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'order']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[364])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,15]],[[2,'==='],[[7],[3,'saleStatus']],[1,16]]],[[2,'==='],[[7],[3,'saleStatus']],[1,17]]])
Z(z[670])
Z(z[366])
Z([3,'sell-btn-delay'])
Z([a,z[631][1]])
Z([3,'sell-btn-more'])
Z([3,'点击查看更多信息'])
Z(z[670])
Z(z[366])
Z([a,z[631][1]])
Z(z[695])
Z(z[670])
Z(z[377])
Z(z[698])
Z([a,z[631][1]])
Z(z[700])
Z(z[701])
Z(z[670])
Z(z[377])
Z([a,z[631][1]])
Z([[2,'||'],[[2,'==='],[[7],[3,'btnType']],[1,'xuanzuogoupiao']],[[2,'==='],[[7],[3,'btnType']],[1,'yanchubufenquxiaoyanqseat']]])
Z(z[346])
Z(z[347])
Z(z[348])
Z(z[71])
Z(z[645])
Z(z[670])
Z(z[351])
Z([a,z[631][1]])
Z(z[632])
Z(z[633])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'seatOrder']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'seatOrder']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[364])
Z(z[695])
Z(z[670])
Z(z[366])
Z(z[698])
Z([a,z[631][1]])
Z(z[700])
Z(z[701])
Z(z[670])
Z(z[366])
Z([a,z[631][1]])
Z(z[695])
Z(z[670])
Z(z[377])
Z(z[698])
Z([a,z[631][1]])
Z(z[700])
Z(z[701])
Z(z[670])
Z(z[377])
Z([a,z[631][1]])
Z([[2,'==='],[[7],[3,'btnType']],[1,'tixingwo']])
Z([[7],[3,'isNeedRemindWithPriceModal']])
Z([3,'willsell-remind-btn-priorbuy'])
Z([3,'showOnSaleRemindModalWithPriceTags'])
Z([[7],[3,'btnText']])
Z([[2,'&&'],[[7],[3,'isNeedShowCountDownComponent']],[[2,'>'],[[7],[3,'nowTime']],[[6],[[7],[3,'beforeSaleStatus']],[3,'countdownTime']]]])
Z([[7],[3,'onSaleTimeInfo']])
Z([[2,'!'],[[7],[3,'bombShowStatus']]])
Z(z[346])
Z(z[347])
Z(z[71])
Z(z[752])
Z(z[753])
Z(z[754])
Z(z[755])
Z(z[351])
Z(z[632])
Z(z[633])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'bindButtonInfo']],[3,'remind']],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'bindButtonInfo']],[3,'remind']]],[[2,'!'],[[7],[3,'userPhoneNumber']]]],[[2,'!'],[[7],[3,'resetPhoneNumDate']]]]])
Z(z[364])
Z(z[752])
Z(z[753])
Z(z[754])
Z(z[755])
Z(z[366])
Z(z[752])
Z(z[753])
Z(z[754])
Z(z[755])
Z(z[377])
Z([[2,'==='],[[7],[3,'btnType']],[1,'jijiangkaishou']])
Z([3,'presaleOnsaleTips'])
Z(z[752])
Z(z[753])
Z(z[754])
Z(z[755])
Z([[2,'==='],[[7],[3,'btnType']],[1,'jijiangyushou']])
Z(z[779])
Z(z[752])
Z(z[753])
Z(z[754])
Z(z[755])
Z([[2,'!'],[[7],[3,'isActivity']]])
Z(z[624])
Z(z[665])
Z(z[346])
Z(z[347])
Z(z[348])
Z(z[71])
Z([a,[3,'sell-btn '],[[2,'?:'],[[2,'==='],[[7],[3,'btnText']],[[6],[[7],[3,'selloutEnums']],[3,'UNREGISTERED']]],[1,'sell-btn-disabled'],[1,'']]])
Z(z[351])
Z([a,z[631][1]])
Z(z[632])
Z(z[633])
Z(z[675])
Z(z[364])
Z([a,z[797][1],z[797][2]])
Z(z[366])
Z([a,z[631][1]])
Z([a,z[797][1],z[797][2]])
Z(z[377])
Z([a,z[631][1]])
Z(z[683])
Z(z[346])
Z(z[347])
Z(z[348])
Z(z[71])
Z([a,z[797][1],z[797][2]])
Z(z[351])
Z([a,z[631][1]])
Z(z[632])
Z(z[633])
Z(z[693])
Z(z[364])
Z(z[695])
Z(z[629])
Z(z[366])
Z(z[698])
Z([a,z[631][1]])
Z(z[700])
Z(z[701])
Z([a,z[797][1],z[797][2]])
Z(z[366])
Z([a,z[631][1]])
Z(z[695])
Z(z[629])
Z(z[377])
Z(z[698])
Z([a,z[631][1]])
Z(z[700])
Z(z[701])
Z([a,z[797][1],z[797][2]])
Z(z[377])
Z([a,z[631][1]])
Z(z[715])
Z(z[346])
Z(z[347])
Z(z[348])
Z(z[71])
Z([a,z[797][1],z[797][2]])
Z(z[351])
Z([a,z[631][1]])
Z(z[632])
Z(z[633])
Z(z[726])
Z(z[364])
Z(z[695])
Z(z[629])
Z(z[366])
Z(z[698])
Z([a,z[631][1]])
Z(z[700])
Z(z[701])
Z([a,z[797][1],z[797][2]])
Z(z[366])
Z([a,z[631][1]])
Z(z[695])
Z(z[629])
Z(z[377])
Z(z[698])
Z([a,z[631][1]])
Z(z[700])
Z(z[701])
Z([a,z[797][1],z[797][2]])
Z(z[377])
Z([a,z[631][1]])
Z([[2,'||'],[[2,'==='],[[7],[3,'btnType']],[1,'tixingwo']],[[2,'==='],[[7],[3,'btnType']],[1,'yuyuepiaodang']]])
Z([3,'remind-noprior-container'])
Z(z[749])
Z([3,'willsell-remind-btn'])
Z(z[751])
Z(z[752])
Z(z[753])
Z(z[754])
Z(z[755])
Z(z[346])
Z(z[347])
Z(z[71])
Z(z[645])
Z(z[877])
Z(z[351])
Z(z[752])
Z(z[753])
Z(z[754])
Z(z[755])
Z(z[632])
Z(z[633])
Z(z[766])
Z(z[364])
Z(z[877])
Z(z[366])
Z(z[752])
Z(z[753])
Z(z[754])
Z(z[755])
Z(z[877])
Z(z[377])
Z(z[752])
Z(z[753])
Z(z[754])
Z(z[755])
Z(z[778])
Z([3,'noremind-noprior-container'])
Z([3,'willsell-no-remind-btn'])
Z(z[779])
Z(z[752])
Z(z[753])
Z(z[754])
Z(z[755])
Z(z[784])
Z(z[910])
Z(z[911])
Z(z[779])
Z(z[752])
Z(z[753])
Z(z[754])
Z(z[755])
Z([[2,'||'],[[2,'==='],[[7],[3,'saleStatus']],[1,6]],[[2,'==='],[[7],[3,'saleStatus']],[1,14]]])
Z(z[624])
Z([3,'sell-btn sell-btn-disabled'])
Z([a,z[631][1]])
Z([[2,'==='],[[7],[3,'saleStatus']],[1,13]])
Z([3,'addCollection'])
Z(z[624])
Z(z[629])
Z(z[698])
Z([a,z[631][1]])
Z(z[700])
Z(z[701])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isPageLoading']]],[[2,'!'],[[2,'!'],[[7],[3,'isLoadingPageError']]]]])
Z([[2,'==='],[[7],[3,'pageErrorType']],[1,'expired']])
Z([3,'项目不存在或已下架'])
Z([[2,'==='],[[7],[3,'pageErrorType']],[1,'crowded']])
Z([3,'https://obj.pipi.cn/festatic/common/image/7dc06bb45380a660620025d9bca53aa6.png'])
Z([[2,'&&'],[[7],[3,'isShowHome']],[[7],[3,'isDisplayHome']]])
Z([3,'goBackClick'])
Z([3,'homeViewStats'])
Z([3,'closeOnSaleRemindModal'])
Z([[7],[3,'isShowReminderPublic']])
Z([[7],[3,'previousSuccessRemindNumber']])
Z([[7],[3,'showSalRemindModal']])
Z([3,'closeOnSaleRemindModalWithPriceTags'])
Z([3,'onSaleRemindModalWithPriceTagsInputChange'])
Z([3,'onPriceTagsSelected'])
Z([3,'onSaleRemindModalWithPriceTagsSubmit'])
Z([[7],[3,'isIphone']])
Z([[7],[3,'isIphoneSpecial']])
Z([[7],[3,'numberToBeRemind']])
Z([[7],[3,'showSaleRemindModalWithTags']])
Z([[7],[3,'remindTicketPriceList']])
Z([[7],[3,'showDiscountDetail']])
Z([3,'changeStatus'])
Z([3,'shutDiscountDetail'])
Z(z[21])
Z(z[54])
Z([[7],[3,'showServiceDetail']])
Z(z[332])
Z([3,'toggleServiceDetail'])
Z(z[15])
Z(z[21])
Z([[7],[3,'serviceTitleList']])
Z([[6],[[7],[3,'performanceInfo']],[3,'structureRefund']])
Z(z[7])
Z([3,'closeReminderPublicModal'])
Z([[7],[3,'reminderPublicModalSource']])
Z([[7],[3,'isShowCrowdedToast']])
Z([[7],[3,'crowdBgUrl']])
Z([3,'handleCrowdedModalClick'])
Z([3,'reload'])
Z([[7],[3,'crowdedContent']])
Z([[7],[3,'interval']])
Z([3,''])
Z([3,'crowded-toast'])
Z([[7],[3,'limitCount']])
Z([1,65])
Z(z[973])
Z([[7],[3,'showCrowdedButtonText']])
Z([[7],[3,'crowdedType']])
Z([3,'my-loading'])
Z([[7],[3,'showDelayModal']])
Z([3,'closeDelayModal'])
Z([3,'openDelay'])
Z(z[21])
Z(z[15])
Z([[7],[3,'toSellToast']])
Z([3,'toast'])
Z([a,[[7],[3,'toSellText']]])
Z([3,'敬请期待'])
Z([3,'img-match-bg'])
Z([3,'myCanvas'])
Z([3,'width: 300px; height: 150px'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_68=true;
var x=['./pages/show/detail/v2/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_68_1()
var oPHC=e_[x[0]].j
var o2HC=_mz(z,'customnavigation',['navBgImage',-1,'showBackImage',-1,'customNavigtaionClass',0,'customBack',1,'customBtns',1,'customStyle',2,'id',3,'navBgColor',4,'navigationText',5],[],e,s,gg)
_(r,o2HC)
var fQHC=_v()
_(r,fQHC)
if(_oz(z,7,e,s,gg)){fQHC.wxVkey=1
var x3HC=_n('view')
_rz(z,x3HC,'style',8,e,s,gg)
var o4HC=_mz(z,'canvas',['canvasId',9,'style',1],[],e,s,gg)
_(x3HC,o4HC)
_(fQHC,x3HC)
}
var cRHC=_v()
_(r,cRHC)
if(_oz(z,11,e,s,gg)){cRHC.wxVkey=1
var f5HC=_mz(z,'view',['bindtap',12,'class',1,'id',2,'scrollY',3],[],e,s,gg)
var o0HC=_mz(z,'share-modal',['bind:close',16,'bind:drawImage',1,'bind:saveImage',2,'bind:shareReport',3,'performance',4,'shareId',5,'showFlag',6],[],e,s,gg)
_(f5HC,o0HC)
var c6HC=_v()
_(f5HC,c6HC)
if(_oz(z,23,e,s,gg)){c6HC.wxVkey=1
var cMIC=_mz(z,'view',['class',24,'style',1],[],e,s,gg)
var oNIC=_v()
_(cMIC,oNIC)
var lOIC=function(tQIC,aPIC,eRIC,gg){
var oTIC=_mz(z,'view',['bind:tap',28,'class',1,'data-id',2],[],tQIC,aPIC,gg)
var xUIC=_n('view')
var oVIC=_oz(z,31,tQIC,aPIC,gg)
_(xUIC,oVIC)
_(oTIC,xUIC)
var fWIC=_n('view')
_rz(z,fWIC,'class',32,tQIC,aPIC,gg)
_(oTIC,fWIC)
_(eRIC,oTIC)
return eRIC
}
oNIC.wxXCkey=2
_2z(z,26,lOIC,e,s,gg,oNIC,'item','index','id')
_(c6HC,cMIC)
var lAIC=_v()
_(c6HC,lAIC)
if(_oz(z,33,e,s,gg)){lAIC.wxVkey=1
var cXIC=_mz(z,'view',['class',34,'id',1,'style',2],[],e,s,gg)
var hYIC=_oz(z,37,e,s,gg)
_(cXIC,hYIC)
var oZIC=_n('text')
_rz(z,oZIC,'class',38,e,s,gg)
_(cXIC,oZIC)
_(lAIC,cXIC)
}
var c1IC=_n('view')
_rz(z,c1IC,'class',39,e,s,gg)
var o2IC=_n('view')
_rz(z,o2IC,'class',40,e,s,gg)
_(c1IC,o2IC)
var l3IC=_n('view')
_rz(z,l3IC,'class',41,e,s,gg)
var t5IC=_mz(z,'category-basic-info',['bind:hideTooltip',42,'bind:showTooltip',1,'bind:statsView',2,'bindpopupDiscountDetail',3,'id',4,'performanceDuration',5,'performanceInfo',6,'showNameToolTips',7],[],e,s,gg)
_(l3IC,t5IC)
var a4IC=_v()
_(l3IC,a4IC)
if(_oz(z,50,e,s,gg)){a4IC.wxVkey=1
var e6IC=_mz(z,'category-discount',['bind:statsView',51,'bindpopupDiscountDetail',1,'promotionFloorTitles',2,'promotional',3],[],e,s,gg)
_(a4IC,e6IC)
}
a4IC.wxXCkey=1
a4IC.wxXCkey=3
_(c1IC,l3IC)
_(c6HC,c1IC)
var b7IC=_mz(z,'category-show-adress',['address',55,'cityName',1,'guideInfo',2,'lat',3,'lng',4,'performanceId',5,'shopName',6],[],e,s,gg)
_(c6HC,b7IC)
var aBIC=_v()
_(c6HC,aBIC)
if(_oz(z,62,e,s,gg)){aBIC.wxVkey=1
var o8IC=_n('view')
_rz(z,o8IC,'class',63,e,s,gg)
var x9IC=_n('view')
_rz(z,x9IC,'class',64,e,s,gg)
_(o8IC,x9IC)
_(aBIC,o8IC)
}
var tCIC=_v()
_(c6HC,tCIC)
if(_oz(z,65,e,s,gg)){tCIC.wxVkey=1
var o0IC=_mz(z,'category-service-title',['bind:click',66,'performanceId',1,'serviceTitleList',2],[],e,s,gg)
_(tCIC,o0IC)
}
var eDIC=_v()
_(c6HC,eDIC)
if(_oz(z,69,e,s,gg)){eDIC.wxVkey=1
var fAJC=_mz(z,'privilege',['bind:btnClick',70,'isLogin',1,'validateResult',2],[],e,s,gg)
_(eDIC,fAJC)
}
var bEIC=_v()
_(c6HC,bEIC)
if(_oz(z,73,e,s,gg)){bEIC.wxVkey=1
var cBJC=_mz(z,'grab-ticket',['isNew',74,'modelStyle',1,'needPreInput',2,'needPreSelect',3,'prefillCompleted',4,'projectId',5],[],e,s,gg)
_(bEIC,cBJC)
}
var oFIC=_v()
_(c6HC,oFIC)
if(_oz(z,80,e,s,gg)){oFIC.wxVkey=1
var hCJC=_n('pre-sale')
_(oFIC,hCJC)
}
var xGIC=_v()
_(c6HC,xGIC)
if(_oz(z,81,e,s,gg)){xGIC.wxVkey=1
var oDJC=_mz(z,'category-comment',['bind:postComment',82,'bind:toMyCommentList',1,'commentInfo',2,'commentList',3,'isSeen',4,'isShowComment',5,'projectId',6,'scoreInfo',7,'tabCounts',8],[],e,s,gg)
_(xGIC,oDJC)
}
var oHIC=_v()
_(c6HC,oHIC)
if(_oz(z,91,e,s,gg)){oHIC.wxVkey=1
var cEJC=_mz(z,'want-to-see',['bind:onCollect',92,'isCollect',1,'userAvatarList',2,'wantToSeeCount',3],[],e,s,gg)
_(oHIC,cEJC)
}
var fIIC=_v()
_(c6HC,fIIC)
if(_oz(z,96,e,s,gg)){fIIC.wxVkey=1
var oFJC=_mz(z,'date-card',['dateCardList',97,'hasMore',1,'isDegradeCalPrice',2,'modelStyle',3,'performanceId',4],[],e,s,gg)
_(fIIC,oFJC)
}
var cJIC=_v()
_(c6HC,cJIC)
if(_oz(z,102,e,s,gg)){cJIC.wxVkey=1
var lGJC=_mz(z,'category-group-buying',['bind:getGroupBuy',103,'bind:onCountDownFinish',1,'cityId',2,'list',3,'performanceId',4],[],e,s,gg)
_(cJIC,lGJC)
}
var hKIC=_v()
_(c6HC,hKIC)
if(_oz(z,108,e,s,gg)){hKIC.wxVkey=1
var aHJC=_n('view')
_rz(z,aHJC,'class',109,e,s,gg)
var tIJC=_mz(z,'view',['bindtap',110,'class',1],[],e,s,gg)
var eJJC=_mz(z,'image',['class',112,'mode',1,'src',2],[],e,s,gg)
_(tIJC,eJJC)
_(aHJC,tIJC)
_(hKIC,aHJC)
}
var oLIC=_v()
_(c6HC,oLIC)
if(_oz(z,115,e,s,gg)){oLIC.wxVkey=1
var bKJC=_n('view')
_rz(z,bKJC,'class',116,e,s,gg)
var oLJC=_v()
_(bKJC,oLJC)
if(_oz(z,117,e,s,gg)){oLJC.wxVkey=1
var hQJC=_mz(z,'image',['class',118,'src',1],[],e,s,gg)
_(oLJC,hQJC)
}
var xMJC=_v()
_(bKJC,xMJC)
if(_oz(z,120,e,s,gg)){xMJC.wxVkey=1
var oRJC=_mz(z,'image',['class',121,'src',1],[],e,s,gg)
_(xMJC,oRJC)
}
var oNJC=_v()
_(bKJC,oNJC)
if(_oz(z,123,e,s,gg)){oNJC.wxVkey=1
var cSJC=_mz(z,'image',['class',124,'src',1],[],e,s,gg)
_(oNJC,cSJC)
}
var fOJC=_v()
_(bKJC,fOJC)
if(_oz(z,126,e,s,gg)){fOJC.wxVkey=1
var oTJC=_mz(z,'image',['class',127,'src',1],[],e,s,gg)
_(fOJC,oTJC)
}
var cPJC=_v()
_(bKJC,cPJC)
if(_oz(z,129,e,s,gg)){cPJC.wxVkey=1
var lUJC=_mz(z,'image',['class',130,'src',1],[],e,s,gg)
_(cPJC,lUJC)
}
var aVJC=_mz(z,'delay-notice',['class',132,'projectHandleVO',1],[],e,s,gg)
_(bKJC,aVJC)
oLJC.wxXCkey=1
xMJC.wxXCkey=1
oNJC.wxXCkey=1
fOJC.wxXCkey=1
cPJC.wxXCkey=1
_(oLIC,bKJC)
}
var tWJC=_mz(z,'index-tab',['hideHeader',-1,'bind:tabChange',134,'fixedTop',1,'id',2,'scrollWrapperId',3,'tabList',4],[],e,s,gg)
var bYJC=_mz(z,'view',['class',139,'id',1,'slot',2],[],e,s,gg)
var oZJC=_v()
_(bYJC,oZJC)
if(_oz(z,142,e,s,gg)){oZJC.wxVkey=1
var h5JC=_mz(z,'light',['isCategory',-1,'bind:ready',143,'bind:statsView',1,'brightName',2,'componentId',3,'lightList',4],[],e,s,gg)
_(oZJC,h5JC)
}
var x1JC=_v()
_(bYJC,x1JC)
if(_oz(z,148,e,s,gg)){x1JC.wxVkey=1
var o6JC=_mz(z,'video-list',['isCategory',-1,'bind:goToPhoto',149,'bind:goToVideo',1,'bind:previewPhotoStats',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'isAntiShake',6,'photoNum',7,'photoStageList',8,'videoList',9,'videoStageName',10],[],e,s,gg)
_(x1JC,o6JC)
}
var o2JC=_v()
_(bYJC,o2JC)
if(_oz(z,160,e,s,gg)){o2JC.wxVkey=1
var c7JC=_n('view')
_rz(z,c7JC,'class',161,e,s,gg)
var o8JC=_n('view')
_rz(z,o8JC,'class',162,e,s,gg)
var l9JC=_n('text')
_rz(z,l9JC,'class',163,e,s,gg)
var a0JC=_oz(z,164,e,s,gg)
_(l9JC,a0JC)
_(o8JC,l9JC)
_(c7JC,o8JC)
var tAKC=_n('view')
_rz(z,tAKC,'class',165,e,s,gg)
var eBKC=_mz(z,'kugou-music',['artistAvatar',166,'artistName',1,'bind:goToMusic',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'musicList',6],[],e,s,gg)
_(tAKC,eBKC)
_(c7JC,tAKC)
_(o2JC,c7JC)
}
var f3JC=_v()
_(bYJC,f3JC)
if(_oz(z,173,e,s,gg)){f3JC.wxVkey=1
var bCKC=_mz(z,'show-rich-text',['isCategory',-1,'bind:ready',174,'componentId',1,'detail',2,'isRichTextSupported',3,'isShow',4,'title',5],[],e,s,gg)
_(f3JC,bCKC)
}
var c4JC=_v()
_(bYJC,c4JC)
if(_oz(z,180,e,s,gg)){c4JC.wxVkey=1
var oDKC=_mz(z,'fold-mask',['bind:toggleFoldMask',181,'foldStatus',1,'id',2,'isDetail',3],[],e,s,gg)
_(c4JC,oDKC)
}
oZJC.wxXCkey=1
oZJC.wxXCkey=3
x1JC.wxXCkey=1
x1JC.wxXCkey=3
o2JC.wxXCkey=1
o2JC.wxXCkey=3
f3JC.wxXCkey=1
f3JC.wxXCkey=3
c4JC.wxXCkey=1
c4JC.wxXCkey=3
_(tWJC,bYJC)
var eXJC=_v()
_(tWJC,eXJC)
if(_oz(z,185,e,s,gg)){eXJC.wxVkey=1
var xEKC=_mz(z,'view',['componentId',186,'id',1,'slot',2],[],e,s,gg)
var oFKC=_v()
_(xEKC,oFKC)
if(_oz(z,189,e,s,gg)){oFKC.wxVkey=1
var fGKC=_n('view')
_rz(z,fGKC,'class',190,e,s,gg)
var cHKC=_n('view')
_rz(z,cHKC,'class',191,e,s,gg)
var oJKC=_n('span')
_rz(z,oJKC,'class',192,e,s,gg)
var cKKC=_oz(z,193,e,s,gg)
_(oJKC,cKKC)
_(cHKC,oJKC)
var hIKC=_v()
_(cHKC,hIKC)
if(_oz(z,194,e,s,gg)){hIKC.wxVkey=1
var oLKC=_mz(z,'view',['bindtap',195,'class',1],[],e,s,gg)
var lMKC=_oz(z,197,e,s,gg)
_(oLKC,lMKC)
_(hIKC,oLKC)
}
hIKC.wxXCkey=1
_(fGKC,cHKC)
var aNKC=_v()
_(fGKC,aNKC)
var tOKC=function(bQKC,ePKC,oRKC,gg){
var oTKC=_mz(z,'comment-item',['bind:statsHandler',200,'commentData',1,'noTopWarn',2],[],bQKC,ePKC,gg)
_(oRKC,oTKC)
return oRKC
}
aNKC.wxXCkey=4
_2z(z,198,tOKC,e,s,gg,aNKC,'item','index','index')
var fUKC=_n('view')
_rz(z,fUKC,'class',203,e,s,gg)
var cVKC=_n('span')
_rz(z,cVKC,'bindtap',204,e,s,gg)
var hWKC=_oz(z,205,e,s,gg)
_(cVKC,hWKC)
_(fUKC,cVKC)
var oXKC=_mz(z,'image',['class',206,'src',1],[],e,s,gg)
_(fUKC,oXKC)
_(fGKC,fUKC)
_(oFKC,fGKC)
}
oFKC.wxXCkey=1
oFKC.wxXCkey=3
_(eXJC,xEKC)
}
var cYKC=_mz(z,'view',['class',208,'id',1,'slot',2],[],e,s,gg)
var oZKC=_v()
_(cYKC,oZKC)
if(_oz(z,211,e,s,gg)){oZKC.wxVkey=1
var t3KC=_mz(z,'buy-instruction',['isCategory',-1,'bind:ready',212,'bind:showBuyInstructionClickStats',1,'bind:showBuyInstructionViewStats',2,'class',3,'ticketNotes',4],[],e,s,gg)
_(oZKC,t3KC)
}
var l1KC=_v()
_(cYKC,l1KC)
if(_oz(z,217,e,s,gg)){l1KC.wxVkey=1
var e4KC=_mz(z,'show-rich-text',['isCategory',-1,'bind:ready',218,'componentId',1,'detail',2,'isRichTextSupported',3,'title',4],[],e,s,gg)
_(l1KC,e4KC)
}
var a2KC=_v()
_(cYKC,a2KC)
if(_oz(z,223,e,s,gg)){a2KC.wxVkey=1
var b5KC=_mz(z,'fold-mask',['bind:toggleFoldMask',224,'foldStatus',1,'id',2,'isDetail',3],[],e,s,gg)
_(a2KC,b5KC)
}
oZKC.wxXCkey=1
oZKC.wxXCkey=3
l1KC.wxXCkey=1
l1KC.wxXCkey=3
a2KC.wxXCkey=1
a2KC.wxXCkey=3
_(tWJC,cYKC)
var o6KC=_mz(z,'view',['id',228,'slot',1],[],e,s,gg)
var o8KC=_n('view')
var f9KC=_v()
_(o8KC,f9KC)
if(_oz(z,230,e,s,gg)){f9KC.wxVkey=1
var c0KC=_mz(z,'goods-list',['isCategory',-1,'payload',231,'projectName',1,'shopName',2],[],e,s,gg)
_(f9KC,c0KC)
}
f9KC.wxXCkey=1
f9KC.wxXCkey=3
_(o6KC,o8KC)
var hALC=_mz(z,'view',['class',234,'id',1],[],e,s,gg)
var oBLC=_v()
_(hALC,oBLC)
if(_oz(z,236,e,s,gg)){oBLC.wxVkey=1
var cCLC=_mz(z,'recommand-for-u',['isCategory',-1,'bind:goItemDetailStats',237,'bind:ready',1,'bind:statsView',2,'componentId',3,'recommendPerformances',4,'redir',5],[],e,s,gg)
_(oBLC,cCLC)
}
oBLC.wxXCkey=1
oBLC.wxXCkey=3
_(o6KC,hALC)
var x7KC=_v()
_(o6KC,x7KC)
if(_oz(z,243,e,s,gg)){x7KC.wxVkey=1
var oDLC=_n('view')
_rz(z,oDLC,'class',244,e,s,gg)
_(x7KC,oDLC)
}
x7KC.wxXCkey=1
_(tWJC,o6KC)
eXJC.wxXCkey=1
eXJC.wxXCkey=3
_(c6HC,tWJC)
lAIC.wxXCkey=1
aBIC.wxXCkey=1
tCIC.wxXCkey=1
tCIC.wxXCkey=3
eDIC.wxXCkey=1
eDIC.wxXCkey=3
bEIC.wxXCkey=1
bEIC.wxXCkey=3
oFIC.wxXCkey=1
oFIC.wxXCkey=3
xGIC.wxXCkey=1
xGIC.wxXCkey=3
oHIC.wxXCkey=1
oHIC.wxXCkey=3
fIIC.wxXCkey=1
fIIC.wxXCkey=3
cJIC.wxXCkey=1
cJIC.wxXCkey=3
hKIC.wxXCkey=1
oLIC.wxXCkey=1
oLIC.wxXCkey=3
}
var h7HC=_v()
_(f5HC,h7HC)
if(_oz(z,245,e,s,gg)){h7HC.wxVkey=1
var cNLC=_n('view')
_rz(z,cNLC,'class',246,e,s,gg)
var cQLC=_mz(z,'basic-info',['bind:statsView',247,'bindpopupDiscountDetail',1,'performanceInfo',2],[],e,s,gg)
_(cNLC,cQLC)
var hOLC=_v()
_(cNLC,hOLC)
if(_oz(z,250,e,s,gg)){hOLC.wxVkey=1
var oRLC=_mz(z,'discount',['bind:statsView',251,'bindpopupDiscountDetail',1,'promotional',2],[],e,s,gg)
_(hOLC,oRLC)
}
var lSLC=_mz(z,'show-time',['bind:buttonClick',254,'canClick',1,'isLogin',2,'performanceDuration',3,'performanceId',4,'showTimeRange',5],[],e,s,gg)
_(cNLC,lSLC)
var aTLC=_mz(z,'show-adress',['address',260,'cityName',1,'guideInfo',2,'lat',3,'lng',4,'performanceId',5,'shopName',6],[],e,s,gg)
_(cNLC,aTLC)
var oPLC=_v()
_(cNLC,oPLC)
if(_oz(z,267,e,s,gg)){oPLC.wxVkey=1
var tULC=_mz(z,'service-title',['bind:click',268,'performanceId',1,'serviceTitleList',2],[],e,s,gg)
_(oPLC,tULC)
}
hOLC.wxXCkey=1
hOLC.wxXCkey=3
oPLC.wxXCkey=1
oPLC.wxXCkey=3
_(h7HC,cNLC)
var lELC=_v()
_(h7HC,lELC)
if(_oz(z,271,e,s,gg)){lELC.wxVkey=1
var eVLC=_mz(z,'group-buying',['bind:getGroupBuy',272,'bind:onCountDownFinish',1,'cityId',2,'list',3,'performanceId',4],[],e,s,gg)
_(lELC,eVLC)
}
var aFLC=_v()
_(h7HC,aFLC)
if(_oz(z,277,e,s,gg)){aFLC.wxVkey=1
var bWLC=_n('pre-sale')
_(aFLC,bWLC)
}
var tGLC=_v()
_(h7HC,tGLC)
if(_oz(z,278,e,s,gg)){tGLC.wxVkey=1
var oXLC=_mz(z,'privilege',['bind:btnClick',279,'isLogin',1,'validateResult',2],[],e,s,gg)
_(tGLC,oXLC)
}
var eHLC=_v()
_(h7HC,eHLC)
if(_oz(z,282,e,s,gg)){eHLC.wxVkey=1
var xYLC=_mz(z,'grab-ticket',['categoryId',283,'isNew',1,'modelStyle',2,'needPreInput',3,'needPreSelect',4,'prefillCompleted',5,'projectId',6],[],e,s,gg)
_(eHLC,xYLC)
}
var bILC=_v()
_(h7HC,bILC)
if(_oz(z,290,e,s,gg)){bILC.wxVkey=1
var oZLC=_mz(z,'comment',['bind:postComment',291,'bind:toMyCommentList',1,'commentInfo',2,'commentList',3,'isSeen',4,'isShowComment',5,'projectId',6,'scoreInfo',7,'tabCounts',8],[],e,s,gg)
_(bILC,oZLC)
}
var oJLC=_v()
_(h7HC,oJLC)
if(_oz(z,300,e,s,gg)){oJLC.wxVkey=1
var f1LC=_mz(z,'want-to-see',['bind:onCollect',301,'isCollect',1,'userAvatarList',2,'wantToSeeCount',3],[],e,s,gg)
_(oJLC,f1LC)
}
var xKLC=_v()
_(h7HC,xKLC)
if(_oz(z,305,e,s,gg)){xKLC.wxVkey=1
var c2LC=_n('view')
_rz(z,c2LC,'class',306,e,s,gg)
var h3LC=_v()
_(c2LC,h3LC)
if(_oz(z,307,e,s,gg)){h3LC.wxVkey=1
var a8LC=_mz(z,'image',['class',308,'src',1],[],e,s,gg)
_(h3LC,a8LC)
}
var o4LC=_v()
_(c2LC,o4LC)
if(_oz(z,310,e,s,gg)){o4LC.wxVkey=1
var t9LC=_mz(z,'image',['class',311,'src',1],[],e,s,gg)
_(o4LC,t9LC)
}
var c5LC=_v()
_(c2LC,c5LC)
if(_oz(z,313,e,s,gg)){c5LC.wxVkey=1
var e0LC=_mz(z,'image',['class',314,'src',1],[],e,s,gg)
_(c5LC,e0LC)
}
var o6LC=_v()
_(c2LC,o6LC)
if(_oz(z,316,e,s,gg)){o6LC.wxVkey=1
var bAMC=_mz(z,'image',['class',317,'src',1],[],e,s,gg)
_(o6LC,bAMC)
}
var l7LC=_v()
_(c2LC,l7LC)
if(_oz(z,319,e,s,gg)){l7LC.wxVkey=1
var oBMC=_mz(z,'image',['class',320,'src',1],[],e,s,gg)
_(l7LC,oBMC)
}
var xCMC=_mz(z,'delay-notice',['class',322,'projectHandleVO',1],[],e,s,gg)
_(c2LC,xCMC)
h3LC.wxXCkey=1
o4LC.wxXCkey=1
c5LC.wxXCkey=1
o6LC.wxXCkey=1
l7LC.wxXCkey=1
_(xKLC,c2LC)
}
var oLLC=_v()
_(h7HC,oLLC)
if(_oz(z,324,e,s,gg)){oLLC.wxVkey=1
var oDMC=_n('view')
_rz(z,oDMC,'class',325,e,s,gg)
var fEMC=_n('view')
_rz(z,fEMC,'class',326,e,s,gg)
var cFMC=_n('view')
_rz(z,cFMC,'class',327,e,s,gg)
var hGMC=_n('view')
_rz(z,hGMC,'class',328,e,s,gg)
var oHMC=_mz(z,'image',['class',329,'mode',1,'src',2],[],e,s,gg)
_(hGMC,oHMC)
_(cFMC,hGMC)
var cIMC=_mz(z,'view',['bindtap',332,'class',1],[],e,s,gg)
var oJMC=_oz(z,334,e,s,gg)
_(cIMC,oJMC)
_(cFMC,cIMC)
_(fEMC,cFMC)
var lKMC=_n('view')
_rz(z,lKMC,'class',335,e,s,gg)
var aLMC=_v()
_(lKMC,aLMC)
if(_oz(z,336,e,s,gg)){aLMC.wxVkey=1
var bOMC=_n('view')
var xQMC=_n('view')
_rz(z,xQMC,'class',337,e,s,gg)
var oRMC=_n('view')
_rz(z,oRMC,'class',338,e,s,gg)
var fSMC=_oz(z,339,e,s,gg)
_(oRMC,fSMC)
_(xQMC,oRMC)
var cTMC=_n('view')
_rz(z,cTMC,'class',340,e,s,gg)
var hUMC=_n('view')
_rz(z,hUMC,'class',341,e,s,gg)
var oVMC=_oz(z,342,e,s,gg)
_(hUMC,oVMC)
_(cTMC,hUMC)
var cWMC=_n('view')
_rz(z,cWMC,'class',343,e,s,gg)
var oXMC=_oz(z,344,e,s,gg)
_(cWMC,oXMC)
_(cTMC,cWMC)
_(xQMC,cTMC)
_(bOMC,xQMC)
var oPMC=_v()
_(bOMC,oPMC)
if(_oz(z,345,e,s,gg)){oPMC.wxVkey=1
var lYMC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',346,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var aZMC=_mz(z,'view',['class',350,'slot',1],[],e,s,gg)
var t1MC=_n('view')
_rz(z,t1MC,'class',352,e,s,gg)
var e2MC=_oz(z,353,e,s,gg)
_(t1MC,e2MC)
_(aZMC,t1MC)
var b3MC=_n('view')
_rz(z,b3MC,'class',354,e,s,gg)
var o4MC=_n('view')
_rz(z,o4MC,'class',355,e,s,gg)
var x5MC=_oz(z,356,e,s,gg)
_(o4MC,x5MC)
_(b3MC,o4MC)
var o6MC=_n('view')
_rz(z,o6MC,'class',357,e,s,gg)
var f7MC=_oz(z,358,e,s,gg)
_(o6MC,f7MC)
var c8MC=_n('span')
_rz(z,c8MC,'class',359,e,s,gg)
var h9MC=_oz(z,360,e,s,gg)
_(c8MC,h9MC)
_(o6MC,c8MC)
_(b3MC,o6MC)
_(aZMC,b3MC)
_(lYMC,aZMC)
var o0MC=_mz(z,'getphone-button',['bind:getPhoneNumber',361,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var cANC=_mz(z,'view',['class',365,'slot',1],[],e,s,gg)
var oBNC=_n('view')
_rz(z,oBNC,'class',367,e,s,gg)
var lCNC=_oz(z,368,e,s,gg)
_(oBNC,lCNC)
_(cANC,oBNC)
var aDNC=_n('view')
_rz(z,aDNC,'class',369,e,s,gg)
var tENC=_n('view')
_rz(z,tENC,'class',370,e,s,gg)
var eFNC=_oz(z,371,e,s,gg)
_(tENC,eFNC)
_(aDNC,tENC)
var bGNC=_n('view')
_rz(z,bGNC,'class',372,e,s,gg)
var oHNC=_oz(z,373,e,s,gg)
_(bGNC,oHNC)
var xINC=_n('span')
_rz(z,xINC,'class',374,e,s,gg)
var oJNC=_oz(z,375,e,s,gg)
_(xINC,oJNC)
_(bGNC,xINC)
_(aDNC,bGNC)
_(cANC,aDNC)
_(o0MC,cANC)
var fKNC=_mz(z,'view',['class',376,'slot',1],[],e,s,gg)
var cLNC=_n('view')
_rz(z,cLNC,'class',378,e,s,gg)
var hMNC=_oz(z,379,e,s,gg)
_(cLNC,hMNC)
_(fKNC,cLNC)
var oNNC=_n('view')
_rz(z,oNNC,'class',380,e,s,gg)
var cONC=_n('view')
_rz(z,cONC,'class',381,e,s,gg)
var oPNC=_oz(z,382,e,s,gg)
_(cONC,oPNC)
_(oNNC,cONC)
var lQNC=_n('view')
_rz(z,lQNC,'class',383,e,s,gg)
var aRNC=_oz(z,384,e,s,gg)
_(lQNC,aRNC)
var tSNC=_n('span')
_rz(z,tSNC,'class',385,e,s,gg)
var eTNC=_oz(z,386,e,s,gg)
_(tSNC,eTNC)
_(lQNC,tSNC)
_(oNNC,lQNC)
_(fKNC,oNNC)
_(o0MC,fKNC)
_(lYMC,o0MC)
_(oPMC,lYMC)
}
var bUNC=_n('view')
_rz(z,bUNC,'class',387,e,s,gg)
var oVNC=_n('view')
_rz(z,oVNC,'class',388,e,s,gg)
var xWNC=_oz(z,389,e,s,gg)
_(oVNC,xWNC)
_(bUNC,oVNC)
var oXNC=_n('view')
_rz(z,oXNC,'class',390,e,s,gg)
var fYNC=_n('view')
_rz(z,fYNC,'class',391,e,s,gg)
var cZNC=_oz(z,392,e,s,gg)
_(fYNC,cZNC)
_(oXNC,fYNC)
var h1NC=_n('view')
_rz(z,h1NC,'class',393,e,s,gg)
var o2NC=_oz(z,394,e,s,gg)
_(h1NC,o2NC)
_(oXNC,h1NC)
_(bUNC,oXNC)
_(bOMC,bUNC)
var c3NC=_n('view')
_rz(z,c3NC,'class',395,e,s,gg)
var o4NC=_n('view')
_rz(z,o4NC,'class',396,e,s,gg)
var l5NC=_oz(z,397,e,s,gg)
_(o4NC,l5NC)
_(c3NC,o4NC)
var a6NC=_n('view')
_rz(z,a6NC,'class',398,e,s,gg)
var t7NC=_n('view')
_rz(z,t7NC,'class',399,e,s,gg)
var e8NC=_oz(z,400,e,s,gg)
_(t7NC,e8NC)
_(a6NC,t7NC)
var b9NC=_n('view')
_rz(z,b9NC,'class',401,e,s,gg)
var o0NC=_oz(z,402,e,s,gg)
_(b9NC,o0NC)
_(a6NC,b9NC)
_(c3NC,a6NC)
_(bOMC,c3NC)
oPMC.wxXCkey=1
oPMC.wxXCkey=3
_(aLMC,bOMC)
}
var tMMC=_v()
_(lKMC,tMMC)
if(_oz(z,403,e,s,gg)){tMMC.wxVkey=1
var xAOC=_n('view')
var oBOC=_mz(z,'view',['bidntap',404,'class',1],[],e,s,gg)
var fCOC=_n('view')
_rz(z,fCOC,'class',406,e,s,gg)
var cDOC=_oz(z,407,e,s,gg)
_(fCOC,cDOC)
_(oBOC,fCOC)
var hEOC=_n('view')
_rz(z,hEOC,'class',408,e,s,gg)
var oFOC=_n('view')
_rz(z,oFOC,'class',409,e,s,gg)
var cGOC=_oz(z,410,e,s,gg)
_(oFOC,cGOC)
_(hEOC,oFOC)
var oHOC=_n('view')
_rz(z,oHOC,'class',411,e,s,gg)
var lIOC=_oz(z,412,e,s,gg)
_(oHOC,lIOC)
_(hEOC,oHOC)
_(oBOC,hEOC)
_(xAOC,oBOC)
var aJOC=_n('view')
_rz(z,aJOC,'class',413,e,s,gg)
var tKOC=_n('view')
_rz(z,tKOC,'class',414,e,s,gg)
var eLOC=_oz(z,415,e,s,gg)
_(tKOC,eLOC)
_(aJOC,tKOC)
var bMOC=_n('view')
_rz(z,bMOC,'class',416,e,s,gg)
var oNOC=_n('view')
_rz(z,oNOC,'class',417,e,s,gg)
var xOOC=_oz(z,418,e,s,gg)
_(oNOC,xOOC)
_(bMOC,oNOC)
var oPOC=_n('view')
_rz(z,oPOC,'class',419,e,s,gg)
var fQOC=_oz(z,420,e,s,gg)
_(oPOC,fQOC)
_(bMOC,oPOC)
_(aJOC,bMOC)
_(xAOC,aJOC)
_(tMMC,xAOC)
}
var eNMC=_v()
_(lKMC,eNMC)
if(_oz(z,421,e,s,gg)){eNMC.wxVkey=1
var cROC=_n('view')
var hSOC=_n('view')
_rz(z,hSOC,'class',422,e,s,gg)
var oTOC=_n('view')
_rz(z,oTOC,'class',423,e,s,gg)
var cUOC=_oz(z,424,e,s,gg)
_(oTOC,cUOC)
_(hSOC,oTOC)
var oVOC=_n('view')
_rz(z,oVOC,'class',425,e,s,gg)
var lWOC=_n('view')
_rz(z,lWOC,'class',426,e,s,gg)
var aXOC=_oz(z,427,e,s,gg)
_(lWOC,aXOC)
_(oVOC,lWOC)
var tYOC=_n('view')
_rz(z,tYOC,'class',428,e,s,gg)
var eZOC=_oz(z,429,e,s,gg)
_(tYOC,eZOC)
_(oVOC,tYOC)
_(hSOC,oVOC)
_(cROC,hSOC)
var b1OC=_n('view')
_rz(z,b1OC,'class',430,e,s,gg)
var o2OC=_n('view')
_rz(z,o2OC,'class',431,e,s,gg)
var x3OC=_oz(z,432,e,s,gg)
_(o2OC,x3OC)
_(b1OC,o2OC)
var o4OC=_n('view')
_rz(z,o4OC,'class',433,e,s,gg)
var f5OC=_n('view')
_rz(z,f5OC,'class',434,e,s,gg)
var c6OC=_oz(z,435,e,s,gg)
_(f5OC,c6OC)
_(o4OC,f5OC)
var h7OC=_n('view')
_rz(z,h7OC,'class',436,e,s,gg)
var o8OC=_oz(z,437,e,s,gg)
_(h7OC,o8OC)
_(o4OC,h7OC)
var c9OC=_n('view')
_rz(z,c9OC,'class',438,e,s,gg)
var o0OC=_oz(z,439,e,s,gg)
_(c9OC,o0OC)
_(o4OC,c9OC)
var lAPC=_n('view')
_rz(z,lAPC,'class',440,e,s,gg)
var aBPC=_oz(z,441,e,s,gg)
_(lAPC,aBPC)
_(o4OC,lAPC)
_(b1OC,o4OC)
_(cROC,b1OC)
_(eNMC,cROC)
}
aLMC.wxXCkey=1
aLMC.wxXCkey=3
tMMC.wxXCkey=1
eNMC.wxXCkey=1
_(fEMC,lKMC)
_(oDMC,fEMC)
_(oLLC,oDMC)
}
var fMLC=_v()
_(h7HC,fMLC)
if(_oz(z,442,e,s,gg)){fMLC.wxVkey=1
var tCPC=_n('view')
_rz(z,tCPC,'class',443,e,s,gg)
var eDPC=_mz(z,'view',['bindtap',444,'class',1],[],e,s,gg)
var bEPC=_mz(z,'image',['class',446,'mode',1,'src',2],[],e,s,gg)
_(eDPC,bEPC)
_(tCPC,eDPC)
_(fMLC,tCPC)
}
var oFPC=_mz(z,'index-tab',['fixedTop',449,'id',1,'scrollWrapperId',2,'tabList',3],[],e,s,gg)
var oHPC=_mz(z,'view',['class',453,'id',1,'slot',2],[],e,s,gg)
var fIPC=_v()
_(oHPC,fIPC)
if(_oz(z,456,e,s,gg)){fIPC.wxVkey=1
var oNPC=_mz(z,'light',['bind:ready',457,'bind:statsView',1,'brightName',2,'componentId',3,'lightList',4],[],e,s,gg)
_(fIPC,oNPC)
}
var cJPC=_v()
_(oHPC,cJPC)
if(_oz(z,462,e,s,gg)){cJPC.wxVkey=1
var lOPC=_mz(z,'video-list',['bind:goToPhoto',463,'bind:goToVideo',1,'bind:previewPhotoStats',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'isAntiShake',6,'photoNum',7,'photoStageList',8,'videoList',9,'videoStageName',10],[],e,s,gg)
_(cJPC,lOPC)
}
var hKPC=_v()
_(oHPC,hKPC)
if(_oz(z,474,e,s,gg)){hKPC.wxVkey=1
var aPPC=_n('view')
_rz(z,aPPC,'class',475,e,s,gg)
var tQPC=_n('view')
_rz(z,tQPC,'class',476,e,s,gg)
var eRPC=_n('text')
_rz(z,eRPC,'class',477,e,s,gg)
var bSPC=_oz(z,478,e,s,gg)
_(eRPC,bSPC)
_(tQPC,eRPC)
_(aPPC,tQPC)
var oTPC=_n('view')
_rz(z,oTPC,'class',479,e,s,gg)
var xUPC=_mz(z,'kugou-music',['artistAvatar',480,'artistName',1,'bind:goToMusic',2,'bind:ready',3,'bind:statsView',4,'componentId',5,'musicList',6],[],e,s,gg)
_(oTPC,xUPC)
_(aPPC,oTPC)
_(hKPC,aPPC)
}
var oLPC=_v()
_(oHPC,oLPC)
if(_oz(z,487,e,s,gg)){oLPC.wxVkey=1
var oVPC=_mz(z,'show-rich-text',['bind:ready',488,'componentId',1,'detail',2,'isRichTextSupported',3,'isShow',4,'title',5],[],e,s,gg)
_(oLPC,oVPC)
}
var cMPC=_v()
_(oHPC,cMPC)
if(_oz(z,494,e,s,gg)){cMPC.wxVkey=1
var fWPC=_mz(z,'fold-mask',['bind:toggleFoldMask',495,'foldStatus',1,'id',2,'isDetail',3],[],e,s,gg)
_(cMPC,fWPC)
}
fIPC.wxXCkey=1
fIPC.wxXCkey=3
cJPC.wxXCkey=1
cJPC.wxXCkey=3
hKPC.wxXCkey=1
hKPC.wxXCkey=3
oLPC.wxXCkey=1
oLPC.wxXCkey=3
cMPC.wxXCkey=1
cMPC.wxXCkey=3
_(oFPC,oHPC)
var xGPC=_v()
_(oFPC,xGPC)
if(_oz(z,499,e,s,gg)){xGPC.wxVkey=1
var cXPC=_mz(z,'view',['componentId',500,'id',1,'slot',2],[],e,s,gg)
var hYPC=_v()
_(cXPC,hYPC)
if(_oz(z,503,e,s,gg)){hYPC.wxVkey=1
var oZPC=_n('view')
_rz(z,oZPC,'class',504,e,s,gg)
var c1PC=_n('view')
_rz(z,c1PC,'class',505,e,s,gg)
var l3PC=_n('span')
_rz(z,l3PC,'class',506,e,s,gg)
var a4PC=_oz(z,507,e,s,gg)
_(l3PC,a4PC)
_(c1PC,l3PC)
var o2PC=_v()
_(c1PC,o2PC)
if(_oz(z,508,e,s,gg)){o2PC.wxVkey=1
var t5PC=_mz(z,'view',['bindtap',509,'class',1],[],e,s,gg)
var e6PC=_oz(z,511,e,s,gg)
_(t5PC,e6PC)
_(o2PC,t5PC)
}
o2PC.wxXCkey=1
_(oZPC,c1PC)
var b7PC=_v()
_(oZPC,b7PC)
var o8PC=function(o0PC,x9PC,fAQC,gg){
var hCQC=_mz(z,'comment-item',['bind:statsHandler',513,'commentData',1,'key',2,'noTopWarn',3],[],o0PC,x9PC,gg)
_(fAQC,hCQC)
return fAQC
}
b7PC.wxXCkey=4
_2z(z,512,o8PC,e,s,gg,b7PC,'item','index','')
var oDQC=_n('view')
_rz(z,oDQC,'class',517,e,s,gg)
var cEQC=_n('span')
_rz(z,cEQC,'bindtap',518,e,s,gg)
var oFQC=_oz(z,519,e,s,gg)
_(cEQC,oFQC)
_(oDQC,cEQC)
var lGQC=_mz(z,'image',['class',520,'src',1],[],e,s,gg)
_(oDQC,lGQC)
_(oZPC,oDQC)
_(hYPC,oZPC)
}
hYPC.wxXCkey=1
hYPC.wxXCkey=3
_(xGPC,cXPC)
}
var aHQC=_mz(z,'view',['class',522,'id',1,'slot',2],[],e,s,gg)
var tIQC=_v()
_(aHQC,tIQC)
if(_oz(z,525,e,s,gg)){tIQC.wxVkey=1
var oLQC=_mz(z,'buy-instruction',['bind:ready',526,'bind:showBuyInstructionClickStats',1,'bind:showBuyInstructionViewStats',2,'class',3,'ticketNotes',4],[],e,s,gg)
_(tIQC,oLQC)
}
var eJQC=_v()
_(aHQC,eJQC)
if(_oz(z,531,e,s,gg)){eJQC.wxVkey=1
var xMQC=_mz(z,'show-rich-text',['bind:ready',532,'componentId',1,'detail',2,'isRichTextSupported',3,'title',4],[],e,s,gg)
_(eJQC,xMQC)
}
var bKQC=_v()
_(aHQC,bKQC)
if(_oz(z,537,e,s,gg)){bKQC.wxVkey=1
var oNQC=_mz(z,'fold-mask',['bind:toggleFoldMask',538,'foldStatus',1,'id',2,'isDetail',3],[],e,s,gg)
_(bKQC,oNQC)
}
tIQC.wxXCkey=1
tIQC.wxXCkey=3
eJQC.wxXCkey=1
eJQC.wxXCkey=3
bKQC.wxXCkey=1
bKQC.wxXCkey=3
_(oFPC,aHQC)
var fOQC=_mz(z,'view',['id',542,'slot',1],[],e,s,gg)
var hQQC=_n('view')
var oRQC=_v()
_(hQQC,oRQC)
if(_oz(z,544,e,s,gg)){oRQC.wxVkey=1
var cSQC=_mz(z,'goods-list',['payload',545,'projectName',1,'shopName',2],[],e,s,gg)
_(oRQC,cSQC)
}
oRQC.wxXCkey=1
oRQC.wxXCkey=3
_(fOQC,hQQC)
var oTQC=_mz(z,'view',['class',548,'id',1],[],e,s,gg)
var lUQC=_v()
_(oTQC,lUQC)
if(_oz(z,550,e,s,gg)){lUQC.wxVkey=1
var aVQC=_mz(z,'recommand-for-u',['bind:goItemDetailStats',551,'bind:ready',1,'bind:statsView',2,'componentId',3,'recommendPerformances',4,'redir',5],[],e,s,gg)
_(lUQC,aVQC)
}
lUQC.wxXCkey=1
lUQC.wxXCkey=3
_(fOQC,oTQC)
var cPQC=_v()
_(fOQC,cPQC)
if(_oz(z,557,e,s,gg)){cPQC.wxVkey=1
var tWQC=_n('view')
_rz(z,tWQC,'class',558,e,s,gg)
_(cPQC,tWQC)
}
cPQC.wxXCkey=1
_(oFPC,fOQC)
xGPC.wxXCkey=1
xGPC.wxXCkey=3
_(h7HC,oFPC)
lELC.wxXCkey=1
lELC.wxXCkey=3
aFLC.wxXCkey=1
aFLC.wxXCkey=3
tGLC.wxXCkey=1
tGLC.wxXCkey=3
eHLC.wxXCkey=1
eHLC.wxXCkey=3
bILC.wxXCkey=1
bILC.wxXCkey=3
oJLC.wxXCkey=1
oJLC.wxXCkey=3
xKLC.wxXCkey=1
xKLC.wxXCkey=3
oLLC.wxXCkey=1
oLLC.wxXCkey=3
fMLC.wxXCkey=1
}
var o8HC=_v()
_(f5HC,o8HC)
if(_oz(z,559,e,s,gg)){o8HC.wxVkey=1
var eXQC=_mz(z,'announcement',['isDegradePopup',560,'needRealName',1,'projectId',2],[],e,s,gg)
_(o8HC,eXQC)
}
var c9HC=_v()
_(f5HC,c9HC)
if(_oz(z,563,e,s,gg)){c9HC.wxVkey=1
var bYQC=_mz(z,'show-list-modal',['bindcloseModal',564,'earlyOnSaleDay',1,'projectId',2],[],e,s,gg)
_(c9HC,bYQC)
}
var oZQC=_n('view')
_rz(z,oZQC,'class',567,e,s,gg)
_(f5HC,oZQC)
c6HC.wxXCkey=1
c6HC.wxXCkey=3
h7HC.wxXCkey=1
h7HC.wxXCkey=3
o8HC.wxXCkey=1
o8HC.wxXCkey=3
c9HC.wxXCkey=1
c9HC.wxXCkey=3
_(cRHC,f5HC)
}
var hSHC=_v()
_(r,hSHC)
if(_oz(z,568,e,s,gg)){hSHC.wxVkey=1
var x1QC=_n('view')
_rz(z,x1QC,'class',569,e,s,gg)
var o2QC=_v()
_(x1QC,o2QC)
if(_oz(z,570,e,s,gg)){o2QC.wxVkey=1
var f3QC=_n('view')
_rz(z,f3QC,'class',571,e,s,gg)
var c4QC=_v()
_(f3QC,c4QC)
if(_oz(z,572,e,s,gg)){c4QC.wxVkey=1
var c7QC=_mz(z,'bomb',['beforeSaleStatus',573,'currentTime',1,'id',2,'mistiming',3,'saleStatus',4,'show',5],[],e,s,gg)
_(c4QC,c7QC)
}
var h5QC=_v()
_(f3QC,h5QC)
if(_oz(z,579,e,s,gg)){h5QC.wxVkey=1
var o8QC=_n('view')
var l9QC=_mz(z,'reminder-public',['beforeSaleStatus',580,'floatLabel',1,'number',2,'show',3],[],e,s,gg)
_(o8QC,l9QC)
_(h5QC,o8QC)
}
var o6QC=_v()
_(f3QC,o6QC)
if(_oz(z,584,e,s,gg)){o6QC.wxVkey=1
var a0QC=_mz(z,'bomb',['beforeSaleStatus',585,'currentTime',1,'id',2,'mistiming',3,'mode',4,'saleStatus',5,'show',6],[],e,s,gg)
_(o6QC,a0QC)
}
c4QC.wxXCkey=1
c4QC.wxXCkey=3
h5QC.wxXCkey=1
h5QC.wxXCkey=3
o6QC.wxXCkey=1
o6QC.wxXCkey=3
_(o2QC,f3QC)
}
else{o2QC.wxVkey=2
var tARC=_n('view')
_rz(z,tARC,'class',592,e,s,gg)
var eBRC=_v()
_(tARC,eBRC)
if(_oz(z,593,e,s,gg)){eBRC.wxVkey=1
var oDRC=_mz(z,'fans-bomb',['bind:changePrivilegeStatus',594,'countDownEnd',1,'countdownTime',2,'earlySaleTime',3,'hasChangeStatus',4,'isNeedOnSaleRemind',5,'isNeedShowCountDownComponent',6,'mistiming',7,'now',8,'onSaleTime',9,'performanceId',10,'privilegeActivityVo',11],[],e,s,gg)
_(eBRC,oDRC)
}
else if(_oz(z,606,e,s,gg)){eBRC.wxVkey=2
var xERC=_mz(z,'bomb',['beforeSaleStatus',607,'bind:show',1,'currentTime',2,'id',3,'isCountDownEnd',4,'mistiming',5,'saleStatus',6,'show',7],[],e,s,gg)
_(eBRC,xERC)
}
var bCRC=_v()
_(tARC,bCRC)
if(_oz(z,615,e,s,gg)){bCRC.wxVkey=1
var oFRC=_n('view')
var fGRC=_mz(z,'reminder-public',['beforeSaleStatus',616,'floatLabel',1,'number',2,'show',3],[],e,s,gg)
_(oFRC,fGRC)
_(bCRC,oFRC)
}
eBRC.wxXCkey=1
eBRC.wxXCkey=3
eBRC.wxXCkey=3
bCRC.wxXCkey=1
bCRC.wxXCkey=3
_(o2QC,tARC)
}
var cHRC=_n('view')
_rz(z,cHRC,'class',620,e,s,gg)
var lMRC=_mz(z,'project-collect-button',['bind:onCollect',621,'isCollect',1],[],e,s,gg)
_(cHRC,lMRC)
var hIRC=_v()
_(cHRC,hIRC)
if(_oz(z,623,e,s,gg)){hIRC.wxVkey=1
var aNRC=_n('view')
_rz(z,aNRC,'class',624,e,s,gg)
var tORC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',625,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var ePRC=_mz(z,'view',['class',629,'slot',1],[],e,s,gg)
var bQRC=_oz(z,631,e,s,gg)
_(ePRC,bQRC)
_(tORC,ePRC)
var oRRC=_mz(z,'getphone-button',['bind:getPhoneNumber',632,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var xSRC=_mz(z,'view',['class',636,'slot',1],[],e,s,gg)
var oTRC=_oz(z,638,e,s,gg)
_(xSRC,oTRC)
_(oRRC,xSRC)
var fURC=_mz(z,'view',['class',639,'slot',1],[],e,s,gg)
var cVRC=_oz(z,641,e,s,gg)
_(fURC,cVRC)
_(oRRC,fURC)
_(tORC,oRRC)
_(aNRC,tORC)
_(hIRC,aNRC)
}
var oJRC=_v()
_(cHRC,oJRC)
if(_oz(z,642,e,s,gg)){oJRC.wxVkey=1
var hWRC=_v()
_(oJRC,hWRC)
if(_oz(z,643,e,s,gg)){hWRC.wxVkey=1
var cYRC=_n('view')
_rz(z,cYRC,'class',644,e,s,gg)
var oZRC=_n('compose-button')
var l1RC=_n('view')
_rz(z,l1RC,'slot',645,e,s,gg)
var a2RC=_v()
_(l1RC,a2RC)
if(_oz(z,646,e,s,gg)){a2RC.wxVkey=1
var e4RC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',647,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var b5RC=_mz(z,'view',['class',651,'slot',1],[],e,s,gg)
var o6RC=_n('prior-button')
_(b5RC,o6RC)
_(e4RC,b5RC)
var x7RC=_mz(z,'getphone-button',['bind:getPhoneNumber',653,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var o8RC=_mz(z,'view',['class',657,'slot',1],[],e,s,gg)
var f9RC=_n('prior-button')
_(o8RC,f9RC)
_(x7RC,o8RC)
var c0RC=_mz(z,'view',['class',659,'slot',1],[],e,s,gg)
var hASC=_n('prior-button')
_(c0RC,hASC)
_(x7RC,c0RC)
_(e4RC,x7RC)
_(a2RC,e4RC)
}
var t3RC=_v()
_(l1RC,t3RC)
if(_oz(z,661,e,s,gg)){t3RC.wxVkey=1
var oBSC=_mz(z,'assemble-button',['bindtap',662,'discount',1],[],e,s,gg)
_(t3RC,oBSC)
}
a2RC.wxXCkey=1
a2RC.wxXCkey=3
t3RC.wxXCkey=1
t3RC.wxXCkey=3
_(oZRC,l1RC)
var cCSC=_n('view')
_rz(z,cCSC,'slot',664,e,s,gg)
var oDSC=_v()
_(cCSC,oDSC)
if(_oz(z,665,e,s,gg)){oDSC.wxVkey=1
var oJSC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',666,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var xKSC=_mz(z,'view',['class',670,'slot',1],[],e,s,gg)
var oLSC=_oz(z,672,e,s,gg)
_(xKSC,oLSC)
_(oJSC,xKSC)
var fMSC=_mz(z,'getphone-button',['bind:getPhoneNumber',673,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var cNSC=_mz(z,'view',['class',677,'slot',1],[],e,s,gg)
var hOSC=_oz(z,679,e,s,gg)
_(cNSC,hOSC)
_(fMSC,cNSC)
var oPSC=_mz(z,'view',['class',680,'slot',1],[],e,s,gg)
var cQSC=_oz(z,682,e,s,gg)
_(oPSC,cQSC)
_(fMSC,oPSC)
_(oJSC,fMSC)
_(oDSC,oJSC)
}
var lESC=_v()
_(cCSC,lESC)
if(_oz(z,683,e,s,gg)){lESC.wxVkey=1
var oRSC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',684,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var lSSC=_mz(z,'view',['class',688,'slot',1],[],e,s,gg)
var aTSC=_oz(z,690,e,s,gg)
_(lSSC,aTSC)
_(oRSC,lSSC)
var tUSC=_mz(z,'getphone-button',['bind:getPhoneNumber',691,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var eVSC=_v()
_(tUSC,eVSC)
if(_oz(z,695,e,s,gg)){eVSC.wxVkey=1
var oXSC=_mz(z,'view',['class',696,'slot',1],[],e,s,gg)
var xYSC=_n('text')
_rz(z,xYSC,'class',698,e,s,gg)
var oZSC=_oz(z,699,e,s,gg)
_(xYSC,oZSC)
_(oXSC,xYSC)
var f1SC=_n('text')
_rz(z,f1SC,'class',700,e,s,gg)
var c2SC=_oz(z,701,e,s,gg)
_(f1SC,c2SC)
_(oXSC,f1SC)
_(eVSC,oXSC)
}
else{eVSC.wxVkey=2
var h3SC=_mz(z,'view',['class',702,'slot',1],[],e,s,gg)
var o4SC=_oz(z,704,e,s,gg)
_(h3SC,o4SC)
_(eVSC,h3SC)
}
var bWSC=_v()
_(tUSC,bWSC)
if(_oz(z,705,e,s,gg)){bWSC.wxVkey=1
var c5SC=_mz(z,'view',['class',706,'slot',1],[],e,s,gg)
var o6SC=_n('text')
_rz(z,o6SC,'class',708,e,s,gg)
var l7SC=_oz(z,709,e,s,gg)
_(o6SC,l7SC)
_(c5SC,o6SC)
var a8SC=_n('text')
_rz(z,a8SC,'class',710,e,s,gg)
var t9SC=_oz(z,711,e,s,gg)
_(a8SC,t9SC)
_(c5SC,a8SC)
_(bWSC,c5SC)
}
else{bWSC.wxVkey=2
var e0SC=_mz(z,'view',['class',712,'slot',1],[],e,s,gg)
var bATC=_oz(z,714,e,s,gg)
_(e0SC,bATC)
_(bWSC,e0SC)
}
eVSC.wxXCkey=1
bWSC.wxXCkey=1
_(oRSC,tUSC)
_(lESC,oRSC)
}
var aFSC=_v()
_(cCSC,aFSC)
if(_oz(z,715,e,s,gg)){aFSC.wxVkey=1
var oBTC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',716,'class',1,'data-val_bid',2,'isLogin',3,'slot',4],[],e,s,gg)
var xCTC=_mz(z,'view',['class',721,'slot',1],[],e,s,gg)
var oDTC=_oz(z,723,e,s,gg)
_(xCTC,oDTC)
_(oBTC,xCTC)
var fETC=_mz(z,'getphone-button',['bind:getPhoneNumber',724,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var cFTC=_v()
_(fETC,cFTC)
if(_oz(z,728,e,s,gg)){cFTC.wxVkey=1
var oHTC=_mz(z,'view',['class',729,'slot',1],[],e,s,gg)
var cITC=_n('text')
_rz(z,cITC,'class',731,e,s,gg)
var oJTC=_oz(z,732,e,s,gg)
_(cITC,oJTC)
_(oHTC,cITC)
var lKTC=_n('text')
_rz(z,lKTC,'class',733,e,s,gg)
var aLTC=_oz(z,734,e,s,gg)
_(lKTC,aLTC)
_(oHTC,lKTC)
_(cFTC,oHTC)
}
else{cFTC.wxVkey=2
var tMTC=_mz(z,'view',['class',735,'slot',1],[],e,s,gg)
var eNTC=_oz(z,737,e,s,gg)
_(tMTC,eNTC)
_(cFTC,tMTC)
}
var hGTC=_v()
_(fETC,hGTC)
if(_oz(z,738,e,s,gg)){hGTC.wxVkey=1
var bOTC=_mz(z,'view',['class',739,'slot',1],[],e,s,gg)
var oPTC=_n('text')
_rz(z,oPTC,'class',741,e,s,gg)
var xQTC=_oz(z,742,e,s,gg)
_(oPTC,xQTC)
_(bOTC,oPTC)
var oRTC=_n('text')
_rz(z,oRTC,'class',743,e,s,gg)
var fSTC=_oz(z,744,e,s,gg)
_(oRTC,fSTC)
_(bOTC,oRTC)
_(hGTC,bOTC)
}
else{hGTC.wxVkey=2
var cTTC=_mz(z,'view',['class',745,'slot',1],[],e,s,gg)
var hUTC=_oz(z,747,e,s,gg)
_(cTTC,hUTC)
_(hGTC,cTTC)
}
cFTC.wxXCkey=1
hGTC.wxXCkey=1
_(oBTC,fETC)
_(aFSC,oBTC)
}
var tGSC=_v()
_(cCSC,tGSC)
if(_oz(z,748,e,s,gg)){tGSC.wxVkey=1
var oVTC=_v()
_(tGSC,oVTC)
if(_oz(z,749,e,s,gg)){oVTC.wxVkey=1
var cWTC=_n('view')
_rz(z,cWTC,'class',750,e,s,gg)
var oXTC=_mz(z,'willsell-remind-btn',['bind:tap',751,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(cWTC,oXTC)
_(oVTC,cWTC)
}
else{oVTC.wxVkey=2
var lYTC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',756,'class',1,'isLogin',2],[],e,s,gg)
var aZTC=_mz(z,'willsell-remind-btn',['btnText',759,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3,'slot',4],[],e,s,gg)
_(lYTC,aZTC)
var t1TC=_mz(z,'getphone-button',['bind:getPhoneNumber',764,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var e2TC=_mz(z,'willsell-remind-btn',['btnText',768,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3,'slot',4],[],e,s,gg)
_(t1TC,e2TC)
var b3TC=_mz(z,'willsell-remind-btn',['btnText',773,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3,'slot',4],[],e,s,gg)
_(t1TC,b3TC)
_(lYTC,t1TC)
_(oVTC,lYTC)
}
oVTC.wxXCkey=1
oVTC.wxXCkey=3
oVTC.wxXCkey=3
}
var eHSC=_v()
_(cCSC,eHSC)
if(_oz(z,778,e,s,gg)){eHSC.wxVkey=1
var o4TC=_mz(z,'willsell-noremind-btn',['bind:buttonTap',779,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(eHSC,o4TC)
}
var bISC=_v()
_(cCSC,bISC)
if(_oz(z,784,e,s,gg)){bISC.wxVkey=1
var x5TC=_mz(z,'willsell-noremind-btn',['bind:buttonTap',785,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(bISC,x5TC)
}
oDSC.wxXCkey=1
oDSC.wxXCkey=3
lESC.wxXCkey=1
lESC.wxXCkey=3
aFSC.wxXCkey=1
aFSC.wxXCkey=3
tGSC.wxXCkey=1
tGSC.wxXCkey=3
eHSC.wxXCkey=1
eHSC.wxXCkey=3
bISC.wxXCkey=1
bISC.wxXCkey=3
_(oZRC,cCSC)
_(cYRC,oZRC)
_(hWRC,cYRC)
}
var oXRC=_v()
_(oJRC,oXRC)
if(_oz(z,790,e,s,gg)){oXRC.wxVkey=1
var o6TC=_n('view')
_rz(z,o6TC,'class',791,e,s,gg)
var f7TC=_v()
_(o6TC,f7TC)
if(_oz(z,792,e,s,gg)){f7TC.wxVkey=1
var lCUC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',793,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var aDUC=_mz(z,'view',['class',797,'slot',1],[],e,s,gg)
var tEUC=_oz(z,799,e,s,gg)
_(aDUC,tEUC)
_(lCUC,aDUC)
var eFUC=_mz(z,'getphone-button',['bind:getPhoneNumber',800,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var bGUC=_mz(z,'view',['class',804,'slot',1],[],e,s,gg)
var oHUC=_oz(z,806,e,s,gg)
_(bGUC,oHUC)
_(eFUC,bGUC)
var xIUC=_mz(z,'view',['class',807,'slot',1],[],e,s,gg)
var oJUC=_oz(z,809,e,s,gg)
_(xIUC,oJUC)
_(eFUC,xIUC)
_(lCUC,eFUC)
_(f7TC,lCUC)
}
var c8TC=_v()
_(o6TC,c8TC)
if(_oz(z,810,e,s,gg)){c8TC.wxVkey=1
var fKUC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',811,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var cLUC=_mz(z,'view',['class',815,'slot',1],[],e,s,gg)
var hMUC=_oz(z,817,e,s,gg)
_(cLUC,hMUC)
_(fKUC,cLUC)
var oNUC=_mz(z,'getphone-button',['bind:getPhoneNumber',818,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var cOUC=_v()
_(oNUC,cOUC)
if(_oz(z,822,e,s,gg)){cOUC.wxVkey=1
var lQUC=_mz(z,'view',['class',823,'slot',1],[],e,s,gg)
var aRUC=_n('text')
_rz(z,aRUC,'class',825,e,s,gg)
var tSUC=_oz(z,826,e,s,gg)
_(aRUC,tSUC)
_(lQUC,aRUC)
var eTUC=_n('text')
_rz(z,eTUC,'class',827,e,s,gg)
var bUUC=_oz(z,828,e,s,gg)
_(eTUC,bUUC)
_(lQUC,eTUC)
_(cOUC,lQUC)
}
else{cOUC.wxVkey=2
var oVUC=_mz(z,'view',['class',829,'slot',1],[],e,s,gg)
var xWUC=_oz(z,831,e,s,gg)
_(oVUC,xWUC)
_(cOUC,oVUC)
}
var oPUC=_v()
_(oNUC,oPUC)
if(_oz(z,832,e,s,gg)){oPUC.wxVkey=1
var oXUC=_mz(z,'view',['class',833,'slot',1],[],e,s,gg)
var fYUC=_n('text')
_rz(z,fYUC,'class',835,e,s,gg)
var cZUC=_oz(z,836,e,s,gg)
_(fYUC,cZUC)
_(oXUC,fYUC)
var h1UC=_n('text')
_rz(z,h1UC,'class',837,e,s,gg)
var o2UC=_oz(z,838,e,s,gg)
_(h1UC,o2UC)
_(oXUC,h1UC)
_(oPUC,oXUC)
}
else{oPUC.wxVkey=2
var c3UC=_mz(z,'view',['class',839,'slot',1],[],e,s,gg)
var o4UC=_oz(z,841,e,s,gg)
_(c3UC,o4UC)
_(oPUC,c3UC)
}
cOUC.wxXCkey=1
oPUC.wxXCkey=1
_(fKUC,oNUC)
_(c8TC,fKUC)
}
var h9TC=_v()
_(o6TC,h9TC)
if(_oz(z,842,e,s,gg)){h9TC.wxVkey=1
var l5UC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',843,'class',1,'data-val_bid',2,'isLogin',3],[],e,s,gg)
var a6UC=_mz(z,'view',['class',847,'slot',1],[],e,s,gg)
var t7UC=_oz(z,849,e,s,gg)
_(a6UC,t7UC)
_(l5UC,a6UC)
var e8UC=_mz(z,'getphone-button',['bind:getPhoneNumber',850,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var b9UC=_v()
_(e8UC,b9UC)
if(_oz(z,854,e,s,gg)){b9UC.wxVkey=1
var xAVC=_mz(z,'view',['class',855,'slot',1],[],e,s,gg)
var oBVC=_n('text')
_rz(z,oBVC,'class',857,e,s,gg)
var fCVC=_oz(z,858,e,s,gg)
_(oBVC,fCVC)
_(xAVC,oBVC)
var cDVC=_n('text')
_rz(z,cDVC,'class',859,e,s,gg)
var hEVC=_oz(z,860,e,s,gg)
_(cDVC,hEVC)
_(xAVC,cDVC)
_(b9UC,xAVC)
}
else{b9UC.wxVkey=2
var oFVC=_mz(z,'view',['class',861,'slot',1],[],e,s,gg)
var cGVC=_oz(z,863,e,s,gg)
_(oFVC,cGVC)
_(b9UC,oFVC)
}
var o0UC=_v()
_(e8UC,o0UC)
if(_oz(z,864,e,s,gg)){o0UC.wxVkey=1
var oHVC=_mz(z,'view',['class',865,'slot',1],[],e,s,gg)
var lIVC=_n('text')
_rz(z,lIVC,'class',867,e,s,gg)
var aJVC=_oz(z,868,e,s,gg)
_(lIVC,aJVC)
_(oHVC,lIVC)
var tKVC=_n('text')
_rz(z,tKVC,'class',869,e,s,gg)
var eLVC=_oz(z,870,e,s,gg)
_(tKVC,eLVC)
_(oHVC,tKVC)
_(o0UC,oHVC)
}
else{o0UC.wxVkey=2
var bMVC=_mz(z,'view',['class',871,'slot',1],[],e,s,gg)
var oNVC=_oz(z,873,e,s,gg)
_(bMVC,oNVC)
_(o0UC,bMVC)
}
b9UC.wxXCkey=1
o0UC.wxXCkey=1
_(l5UC,e8UC)
_(h9TC,l5UC)
}
var o0TC=_v()
_(o6TC,o0TC)
if(_oz(z,874,e,s,gg)){o0TC.wxVkey=1
var xOVC=_n('view')
_rz(z,xOVC,'class',875,e,s,gg)
var oPVC=_v()
_(xOVC,oPVC)
if(_oz(z,876,e,s,gg)){oPVC.wxVkey=1
var fQVC=_n('view')
_rz(z,fQVC,'class',877,e,s,gg)
var cRVC=_mz(z,'willsell-remind-btn',['bind:tap',878,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(fQVC,cRVC)
_(oPVC,fQVC)
}
else{oPVC.wxVkey=2
var hSVC=_mz(z,'login-button',['data-btn_login',-1,'data-ignore-login-fail',-1,'bind:userinfo',883,'class',1,'isLogin',2,'slot',3],[],e,s,gg)
var oTVC=_mz(z,'view',['class',887,'slot',1],[],e,s,gg)
var cUVC=_mz(z,'willsell-remind-btn',['btnText',889,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3],[],e,s,gg)
_(oTVC,cUVC)
_(hSVC,oTVC)
var oVVC=_mz(z,'getphone-button',['bind:getPhoneNumber',893,'bind:normalButtonTap',1,'isGetPhoneButton',2,'slot',3],[],e,s,gg)
var lWVC=_mz(z,'view',['class',897,'slot',1],[],e,s,gg)
var aXVC=_mz(z,'willsell-remind-btn',['btnText',899,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3],[],e,s,gg)
_(lWVC,aXVC)
_(oVVC,lWVC)
var tYVC=_mz(z,'view',['class',903,'slot',1],[],e,s,gg)
var eZVC=_mz(z,'willsell-remind-btn',['btnText',905,'isAnimated',1,'onSaleTimeInfo',2,'showTimeStatus',3],[],e,s,gg)
_(tYVC,eZVC)
_(oVVC,tYVC)
_(hSVC,oVVC)
_(oPVC,hSVC)
}
oPVC.wxXCkey=1
oPVC.wxXCkey=3
oPVC.wxXCkey=3
_(o0TC,xOVC)
}
var cAUC=_v()
_(o6TC,cAUC)
if(_oz(z,909,e,s,gg)){cAUC.wxVkey=1
var b1VC=_n('view')
_rz(z,b1VC,'class',910,e,s,gg)
var o2VC=_n('view')
_rz(z,o2VC,'class',911,e,s,gg)
var x3VC=_mz(z,'willsell-noremind-btn',['bind:buttonTap',912,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(o2VC,x3VC)
_(b1VC,o2VC)
_(cAUC,b1VC)
}
var oBUC=_v()
_(o6TC,oBUC)
if(_oz(z,917,e,s,gg)){oBUC.wxVkey=1
var o4VC=_n('view')
_rz(z,o4VC,'class',918,e,s,gg)
var f5VC=_n('view')
_rz(z,f5VC,'class',919,e,s,gg)
var c6VC=_mz(z,'willsell-noremind-btn',['bind:buttonTap',920,'btnText',1,'isAnimated',2,'onSaleTimeInfo',3,'showTimeStatus',4],[],e,s,gg)
_(f5VC,c6VC)
_(o4VC,f5VC)
_(oBUC,o4VC)
}
f7TC.wxXCkey=1
f7TC.wxXCkey=3
c8TC.wxXCkey=1
c8TC.wxXCkey=3
h9TC.wxXCkey=1
h9TC.wxXCkey=3
o0TC.wxXCkey=1
o0TC.wxXCkey=3
cAUC.wxXCkey=1
cAUC.wxXCkey=3
oBUC.wxXCkey=1
oBUC.wxXCkey=3
_(oXRC,o6TC)
}
hWRC.wxXCkey=1
hWRC.wxXCkey=3
oXRC.wxXCkey=1
oXRC.wxXCkey=3
}
var cKRC=_v()
_(cHRC,cKRC)
if(_oz(z,925,e,s,gg)){cKRC.wxVkey=1
var h7VC=_n('view')
_rz(z,h7VC,'class',926,e,s,gg)
var o8VC=_n('view')
_rz(z,o8VC,'class',927,e,s,gg)
var c9VC=_oz(z,928,e,s,gg)
_(o8VC,c9VC)
_(h7VC,o8VC)
_(cKRC,h7VC)
}
var oLRC=_v()
_(cHRC,oLRC)
if(_oz(z,929,e,s,gg)){oLRC.wxVkey=1
var o0VC=_mz(z,'view',['bindtap',930,'class',1],[],e,s,gg)
var lAWC=_n('view')
_rz(z,lAWC,'class',932,e,s,gg)
var aBWC=_n('text')
_rz(z,aBWC,'class',933,e,s,gg)
var tCWC=_oz(z,934,e,s,gg)
_(aBWC,tCWC)
_(lAWC,aBWC)
var eDWC=_n('text')
_rz(z,eDWC,'class',935,e,s,gg)
var bEWC=_oz(z,936,e,s,gg)
_(eDWC,bEWC)
_(lAWC,eDWC)
_(o0VC,lAWC)
_(oLRC,o0VC)
}
hIRC.wxXCkey=1
hIRC.wxXCkey=3
oJRC.wxXCkey=1
oJRC.wxXCkey=3
cKRC.wxXCkey=1
oLRC.wxXCkey=1
_(x1QC,cHRC)
o2QC.wxXCkey=1
o2QC.wxXCkey=3
o2QC.wxXCkey=3
_(hSHC,x1QC)
}
var oTHC=_v()
_(r,oTHC)
if(_oz(z,937,e,s,gg)){oTHC.wxVkey=1
var oFWC=_v()
_(oTHC,oFWC)
if(_oz(z,938,e,s,gg)){oFWC.wxVkey=1
var oHWC=_n('err-page')
var fIWC=_n('view')
var cJWC=_oz(z,939,e,s,gg)
_(fIWC,cJWC)
_(oHWC,fIWC)
_(oFWC,oHWC)
}
var xGWC=_v()
_(oTHC,xGWC)
if(_oz(z,940,e,s,gg)){xGWC.wxVkey=1
var hKWC=_n('err-page')
_rz(z,hKWC,'bgUrl',941,e,s,gg)
_(xGWC,hKWC)
}
oFWC.wxXCkey=1
oFWC.wxXCkey=3
xGWC.wxXCkey=1
xGWC.wxXCkey=3
}
var cUHC=_v()
_(r,cUHC)
if(_oz(z,942,e,s,gg)){cUHC.wxVkey=1
var oLWC=_mz(z,'home',['bind:statsClick',943,'bind:statsView',1],[],e,s,gg)
_(cUHC,oLWC)
}
var cMWC=_mz(z,'remind-modal',['bind:closeRemind',945,'isShowReminderPublic',1,'mobile',2,'show',3],[],e,s,gg)
_(r,cMWC)
var oNWC=_mz(z,'remind-modal-with-price',['bind:close',949,'bind:inputchange',1,'bind:priceselect',2,'bind:submit',3,'isIphone',4,'isIphoneX',5,'phoneNumber',6,'show',7,'tags',8],[],e,s,gg)
_(r,oNWC)
var oVHC=_v()
_(r,oVHC)
if(_oz(z,958,e,s,gg)){oVHC.wxVkey=1
var lOWC=_mz(z,'discount-detail',['bind:changeCouponStatus',959,'bindshutDiscountDetail',1,'performanceId',2,'promotional',3],[],e,s,gg)
_(oVHC,lOWC)
}
var lWHC=_v()
_(r,lWHC)
if(_oz(z,963,e,s,gg)){lWHC.wxVkey=1
var aPWC=_mz(z,'service-detail',['bind:goFbFgRulesPage',964,'bind:toggleServiceDetail',1,'isNewPage',2,'performanceId',3,'serviceTitleList',4,'structureRefund',5],[],e,s,gg)
_(lWHC,aPWC)
}
var aXHC=_v()
_(r,aXHC)
if(_oz(z,970,e,s,gg)){aXHC.wxVkey=1
var tQWC=_mz(z,'reminder-public-modal',['bind:closeModalEvent',971,'data',1],[],e,s,gg)
_(aXHC,tQWC)
}
var tYHC=_v()
_(r,tYHC)
if(_oz(z,973,e,s,gg)){tYHC.wxVkey=1
var eRWC=_mz(z,'crowded-toast',['bgUrl',974,'bind:close',1,'bind:customClick',2,'content',3,'count',4,'hasCountTime',5,'id',6,'limitCount',7,'navigtaionTop',8,'show',9,'showButtonText',10,'type',11],[],e,s,gg)
_(tYHC,eRWC)
}
var bSWC=_n('loading')
_rz(z,bSWC,'id',986,e,s,gg)
_(r,bSWC)
var eZHC=_v()
_(r,eZHC)
if(_oz(z,987,e,s,gg)){eZHC.wxVkey=1
var oTWC=_mz(z,'delay-modal',['bind:closeDelayModal',988,'bind:openDelay',1,'performanceId',2,'showIsCollect',3],[],e,s,gg)
_(eZHC,oTWC)
}
var b1HC=_v()
_(r,b1HC)
if(_oz(z,992,e,s,gg)){b1HC.wxVkey=1
var xUWC=_n('view')
_rz(z,xUWC,'class',993,e,s,gg)
var oVWC=_n('view')
var fWWC=_oz(z,994,e,s,gg)
_(oVWC,fWWC)
_(xUWC,oVWC)
var cXWC=_n('view')
var hYWC=_oz(z,995,e,s,gg)
_(cXWC,hYWC)
_(xUWC,cXWC)
_(b1HC,xUWC)
}
var oZWC=_mz(z,'canvas',['canvasId',996,'class',1,'style',2],[],e,s,gg)
_(r,oZWC)
_ic(x[1],e_,x[0],e,s,r,gg);
fQHC.wxXCkey=1
cRHC.wxXCkey=1
cRHC.wxXCkey=3
hSHC.wxXCkey=1
hSHC.wxXCkey=3
oTHC.wxXCkey=1
oTHC.wxXCkey=3
cUHC.wxXCkey=1
cUHC.wxXCkey=3
oVHC.wxXCkey=1
oVHC.wxXCkey=3
lWHC.wxXCkey=1
lWHC.wxXCkey=3
aXHC.wxXCkey=1
aXHC.wxXCkey=3
tYHC.wxXCkey=1
tYHC.wxXCkey=3
eZHC.wxXCkey=1
eZHC.wxXCkey=3
b1HC.wxXCkey=1
oPHC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/v2/index.wxml'] = [$gwx16_XC_68, './pages/show/detail/v2/index.wxml'];else __wxAppCode__['pages/show/detail/v2/index.wxml'] = $gwx16_XC_68( './pages/show/detail/v2/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/v2/index.wxss'] = setCssToHead([[2,"./pages/show/detail/template/_fbfg.wxss"],".",[1],"center__v{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"center__h{left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"show-detail-height{height:",[0,82],"!important}\n.",[1],"new_detail_page{box-sizing:border-box;width:",[0,750],"}\n.",[1],"new_detail_page.",[1],"is-category{background:#f6f6f6}\n.",[1],"anchor-padding{padding-top:",[0,82],"}\n.",[1],"anchor-container{left:0;opacity:0;position:fixed;top:-80px;z-index:999}\n.",[1],"ui-holding{height:",[0,128],";padding-bottom:env(safe-area-inset-bottom)}\n.",[1],"ui-holding,.",[1],"ui-holiding-ipx{background-color:#fff;width:100%}\n.",[1],"ui-holiding-ipx{height:",[0,152],"}\n.",[1],"noscroll{height:100%;left:0;overflow:hidden;position:fixed;top:0;z-index:0}\n.",[1],"bottom-button-operation-btn{background:0 0!important}\n.",[1],"bottom-button-operation-btn:after{border:none;border-radius:",[0,0],"}\n.",[1],"presell-noprior-operation-btn{background:0 0!important;border-radius:0!important;line-height:1!important;padding:0!important}\n.",[1],"presell-noprior-operation-btn:after{border:none;border-radius:",[0,0],"}\n.",[1],"presell-prior-operation-btn{background:0 0!important;border-radius:0!important;line-height:1!important;padding:0!important}\n.",[1],"presell-prior-operation-btn:after{border:none;border-radius:",[0,0],"}\n.",[1],"show-operation-btn{background:hsla(0,0%,100%,.058)!important;height:100%;padding-left:0;padding-right:0;width:100%}\n.",[1],"show-operation-btn::after{border:none;border-radius:",[0,0],"}\n.",[1],"venue-address-wrapper{margin-top:",[0,20],"}\n.",[1],"game-project.",[1],"show-header{background:#181727;padding:",[0,30]," ",[0,30]," ",[0,84],"}\n.",[1],"game-project .",[1],"game-show-header-background{height:",[0,980],";left:0;position:absolute;right:0;top:0;width:100%}\n.",[1],"show-header{background-blend-mode:darken;box-sizing:border-box;color:#fff;padding:",[0,30]," ",[0,30]," ",[0,40],";position:relative}\n.",[1],"show-header,.",[1],"show-header .",[1],"show-header-background{background-image:url(https://s0.pipi.cn/wxapp/images/show/newDetail/bg@3x.jpg);background-size:100% 100%;overflow:hidden;width:100%}\n.",[1],"show-header .",[1],"show-header-background{height:",[0,1036],";left:0;position:absolute;top:0;z-index:-1}\n.",[1],"show-header .",[1],"show-img{background:url(https://s0.pipi.cn/wxapp/images/show/newDetail/defalut-cover@2x.png)no-repeat 50%/",[0,208]," ",[0,276],";border-radius:",[0,12],";float:left;height:",[0,276],";width:",[0,208],"}\n.",[1],"show-header .",[1],"show-header-content{position:relative}\n.",[1],"show-header .",[1],"show-operation{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,26]," auto ",[0,8],";width:100%}\n.",[1],"show-header .",[1],"show-operation.",[1],"game-show-operation{margin:",[0,34]," 0 0}\n.",[1],"show-header .",[1],"show-operation.",[1],"game-show-operation .",[1],"show-operation-btn{width:",[0,220],";width:100%}\n.",[1],"show-header .",[1],"show-operation.",[1],"game-show-operation .",[1],"collect-btn-wrapper,.",[1],"show-header .",[1],"show-operation.",[1],"game-show-operation .",[1],"share-btn{-webkit-flex:1;flex:1}\n.",[1],"show-header .",[1],"show-operation .",[1],"show-operation-btn{-webkit-align-items:center;align-items:center;border-radius:",[0,12],";color:#fff;display:-webkit-flex;display:flex;font-size:",[0,26],";font-weight:400;height:",[0,70],";-webkit-justify-content:center;justify-content:center;text-align:center;width:",[0,320],"}\n.",[1],"show-header .",[1],"show-operation .",[1],"collect-img{height:",[0,30],";margin-right:",[0,18],";width:",[0,30],"}\n@-webkit-keyframes redCollect{0%{-webkit-transform:scale3d(0,0,0);transform:scale3d(0,0,0)}\n20%{-webkit-transform:scale3d(1,1,1);transform:scale3d(1,1,1)}\n40%{-webkit-transform:scale3d(.9,.9,.9);transform:scale3d(.9,.9,.9)}\n60%{-webkit-transform:scale3d(1.1,1.1,1.1);transform:scale3d(1.1,1.1,1.1)}\n100%{-webkit-transform:scale3d(1,1,1);transform:scale3d(1,1,1)}\n}@keyframes redCollect{0%{-webkit-transform:scale3d(0,0,0);transform:scale3d(0,0,0)}\n20%{-webkit-transform:scale3d(1,1,1);transform:scale3d(1,1,1)}\n40%{-webkit-transform:scale3d(.9,.9,.9);transform:scale3d(.9,.9,.9)}\n60%{-webkit-transform:scale3d(1.1,1.1,1.1);transform:scale3d(1.1,1.1,1.1)}\n100%{-webkit-transform:scale3d(1,1,1);transform:scale3d(1,1,1)}\n}@-webkit-keyframes whiteCollect{0%{-webkit-transform:scale3d(0,0,0);transform:scale3d(0,0,0)}\n100%{-webkit-transform:scale3d(1,1,1);transform:scale3d(1,1,1)}\n}@keyframes whiteCollect{0%{-webkit-transform:scale3d(0,0,0);transform:scale3d(0,0,0)}\n100%{-webkit-transform:scale3d(1,1,1);transform:scale3d(1,1,1)}\n}.",[1],"show-header .",[1],"show-operation .",[1],"collect-img-red{-webkit-animation:redCollect 1s;animation:redCollect 1s}\n.",[1],"show-header .",[1],"show-operation .",[1],"collect-img-white{-webkit-animation:whiteCollect .5s;animation:whiteCollect .5s}\n.",[1],"show-header .",[1],"show-operation .",[1],"share-btn{margin-left:",[0,30],"}\n.",[1],"show-header .",[1],"show-operation .",[1],"share-btn .",[1],"share-img{height:",[0,36],";margin-right:",[0,18],";width:",[0,36],"}\n.",[1],"show-header .",[1],"sell-tag-in-header{bottom:0;left:0;position:absolute}\n.",[1],"show-header .",[1],"sale-label{color:#f1cba0;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;font-size:",[0,22],";font-weight:400;line-height:",[0,48],";overflow:hidden;padding:",[0,26]," ",[0,24]," ",[0,0],"}\n.",[1],"show-header .",[1],"sale-label-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-right:21px}\n.",[1],"show-header .",[1],"sale-label-item wx-text{opacity:.8}\n.",[1],"show-header .",[1],"sale-label wx-image{height:",[0,24],";margin:",[0,-2]," ",[0,6]," 0 0;width:",[0,24],"}\n.",[1],"sale-text{background:#fff;padding:",[0,30],"}\n.",[1],"sale-text-box{background:linear-gradient(322deg,#f3f3f3,#fcfcfc);border-radius:",[0,12],";padding:",[0,40],";text-align:left}\n.",[1],"sale-text-box-img,.",[1],"sale-text-box-img wx-image{height:",[0,40],";width:",[0,192],"}\n.",[1],"sale-text-box .",[1],"qiangpiao{width:",[0,152],"!important}\n.",[1],"sale-text-box-content{color:#666;font-size:",[0,26],";font-weight:400;margin-top:",[0,10],"}\n.",[1],"sale-text-box-content .",[1],"content-box{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"sale-text-box-content .",[1],"content-box-text wx-button{line-height:",[0,40],"}\n.",[1],"sale-text-box-content .",[1],"content-box .",[1],"point{display:inline-block;height:",[0,40],";margin-right:",[0,12],";position:relative;width:",[0,6],"}\n.",[1],"sale-text-box-content .",[1],"content-box .",[1],"point\x3ewx-view{background:#666;border-radius:",[0,6],";display:block;height:",[0,6],";left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,6],"}\n.",[1],"fold-mask-tip{height:",[0,800],";overflow:hidden;padding-bottom:",[0,140],"}\n.",[1],"fold-mask-tip.",[1],"detail{height:",[0,2896],"}\n.",[1],"pb88{padding-bottom:",[0,88],"}\n.",[1],"fold-tip,.",[1],"sell-btn{position:relative}\n.",[1],"sell-btn{background-image:linear-gradient(-137deg,#fa3a3d,#f03d37);border-radius:",[0,200],";color:#fff;font-size:",[0,30],";font-weight:500;height:",[0,88],";line-height:",[0,88],";margin:0 auto;overflow:hidden;text-align:center;vertical-align:middle;width:100%}\n.",[1],"sell-btn.",[1],"with-yueban{border-radius:0 ",[0,200]," ",[0,200]," 0}\n.",[1],"yueban-share-btn{background-image:linear-gradient(90deg,#ffe2c8,#ffccac);border-radius:",[0,200]," 0 0 ",[0,200],";color:#7c2522;font-size:",[0,30],";font-weight:500;height:",[0,88],";line-height:",[0,88],";margin:0 auto;overflow:hidden;vertical-align:middle;width:100%}\n.",[1],"yueban-share-btn .",[1],"yueban-icon{bottom:0;height:",[0,106],";left:0;position:absolute;width:",[0,126],"}\n.",[1],"yueban-share-btn .",[1],"yueban-txt{margin-left:",[0,134],"}\n.",[1],"sell-btn-disabled{background-color:#ccc;background-image:none}\n.",[1],"iphoneX-padding{padding-bottom:",[0,34],"}\n.",[1],"willsell-no-remind-btn,.",[1],"willsell-remind-btn{border-radius:",[0,200],";margin:0 auto;overflow:hidden;width:100%}\n.",[1],"willsell-no-remind-btn.",[1],"with-yueban,.",[1],"willsell-remind-btn.",[1],"with-yueban{border-radius:0 ",[0,200]," ",[0,200]," 0}\n.",[1],"willsell-remind-btn-priorbuy{height:100%;width:100%}\n.",[1],"sell-tag-in-header-image{bottom:0;height:",[0,62],";left:0;position:absolute;width:",[0,202],"}\n.",[1],"sell-tag-in-header-image wx-image{height:100%;width:100%}\n.",[1],"onsale-end-button-contain{-webkit-align-items:center;align-items:center;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-justify-content:center;justify-content:center;-webkit-transform:translate3d(0,0,0);transform:translate3d(0,0,0);z-index:1}\n.",[1],"onsale-end-button-bottom-container{background:#fff;border-radius:",[0,24]," ",[0,24]," 0 0;bottom:0;box-shadow:0 ",[0,-4]," ",[0,36]," 0 rgba(0,0,0,.05);box-sizing:initial;left:0;padding:",[0,20]," ",[0,32],";position:fixed;right:0;z-index:5}\n.",[1],"buy-btn-wrapper{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;padding-bottom:env(safe-area-inset-bottom);width:100%}\n.",[1],"login-button-class,.",[1],"noremind-noprior-container,.",[1],"remind-noprior-container{width:100%}\n.",[1],"sell-btn-prior-buy{background-image:linear-gradient(-137deg,#fa3a3d,#f03d37);color:#fff;font-size:",[0,30],";font-weight:500;line-height:",[0,88],";text-align:center;vertical-align:middle}\n.",[1],"prior-button-container,.",[1],"sell-btn-prior-buy{height:",[0,88],";width:100%}\n.",[1],"crowded-text{margin-bottom:",[0,10],"}\n.",[1],"mb10{margin-bottom:",[0,20],"}\n.",[1],"mb10,.",[1],"mb8{position:relative}\n.",[1],"mb8{margin-bottom:",[0,16],"}\n.",[1],"detail-anchor,.",[1],"light-anchor,.",[1],"notice-anchor{height:",[0,100],";left:0;position:absolute;top:0;width:",[0,750],"}\n.",[1],"bomb-container{margin-bottom:",[0,8],";position:relative;width:100%}\n.",[1],"bomb-bottom{bottom:",[0,120],";left:0;margin:0 auto;padding-bottom:env(safe-area-inset-bottom);position:absolute;right:0;width:100%}\n.",[1],"showRecommand{margin-top:",[0,16],"}\n.",[1],"detail_ad_container{background-color:#fff;height:",[0,200],";margin-bottom:",[0,16],";overflow:hidden;padding:",[0,30]," 0;width:100%}\n.",[1],"detail_ad{height:",[0,200],";margin:0 auto;width:",[0,690],"}\n.",[1],"detail_ad_image{width:100%}\n.",[1],"privilege-buy{color:#666;display:inline-block;font-size:",[0,26],";font-weight:400;line-height:",[0,40],"}\n.",[1],"privilege-buy-button{color:#f93a3c;font-weight:500;margin-left:",[0,10],";position:relative}\n.",[1],"privilege-buy-arrow{display:inline-block;height:",[0,20],";margin-left:",[0,10],";width:",[0,12],"}\n.",[1],"sell-btn-delay{display:block;margin-top:",[0,-15],"}\n.",[1],"sell-btn-more{display:block;font-size:",[0,24],";margin-top:",[0,-50],"}\n.",[1],"detail-notice{margin:",[0,28],";position:relative}\n.",[1],"detail-notice-title{height:",[0,130],";margin-bottom:",[0,-50],";width:100%}\n.",[1],"detail-notice-content{margin-top:",[0,-28],"}\n.",[1],"music{background:#fff;border-bottom:none;border-top:none;padding-bottom:",[0,20],"}\n.",[1],"music,.",[1],"music-title{box-sizing:border-box;color:#333}\n.",[1],"music-title{-webkit-align-items:center;align-items:center;border:0;clear:both;display:-webkit-flex;display:flex;font-size:",[0,30],";font-weight:700;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,26]," ",[0,30]," 0}\n.",[1],"music-title.",[1],"category{margin-top:",[0,20],"}\n.",[1],"music-title.",[1],"category .",[1],"music-title-text{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:600}\n.",[1],"music-title-text{color:#333;font-size:",[0,34],";font-weight:700}\n.",[1],"music .",[1],"kugou-music-wrap{padding:",[0,20]," ",[0,40]," 0}\n.",[1],"comments-wrapper{background:#fff;margin-bottom:",[0,16],";padding:",[0,50]," ",[0,30]," 0}\n.",[1],"comments-wrapper.",[1],"category{padding-top:",[0,20],"}\n.",[1],"comments-wrapper.",[1],"category .",[1],"title .",[1],"title_word{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:600}\n.",[1],"comments-wrapper .",[1],"title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-weight:500;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"comments-wrapper .",[1],"title .",[1],"title_word{color:#333;font-size:",[0,34],";font-weight:700;line-height:",[0,48],"}\n.",[1],"comments-wrapper .",[1],"title .",[1],"title_post_comment{background-image:linear-gradient(94deg,#ff6256,#ff332b 96%);border-radius:16px;box-sizing:border-box;color:#fff;font-size:13px;height:28px;line-height:28px;text-align:center;width:72px}\n.",[1],"comments-wrapper .",[1],"comments-more{-webkit-align-items:center;align-items:center;color:#f03d37;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;height:44px;-webkit-justify-content:center;justify-content:center;width:100%}\n.",[1],"comments-wrapper .",[1],"comments-more .",[1],"comments-more-icon{height:",[0,28],";margin-left:",[0,4],";width:",[0,18],"}\n.",[1],"game-project .",[1],"share_button{margin-left:",[0,16],"}\n.",[1],"game-project .",[1],"collect-img,.",[1],"game-project .",[1],"share-img{height:",[0,36],"!important;width:",[0,36],"!important}\n.",[1],"game-project .",[1],"show-operation-btn{font-weight:700!important}\n.",[1],"game-project .",[1],"share-btn{margin-left:",[0,16],"!important}\n.",[1],"baseInfoCon{background:url(https://obj.pipi.cn/festatic/common/media/1661173031303-basic-bg.png)#fff no-repeat top;background-size:100% ",[0,140],";margin-bottom:",[0,16],";overflow:hidden;padding:",[0,32]," ",[0,32]," 0;position:relative;z-index:2}\n.",[1],"baseInfoCon.",[1],"hasWonderFulScene{background:#fff;border-radius:",[0,24]," ",[0,24]," 0 0;margin-top:",[0,-20],";padding:",[0,32]," ",[0,32]," 0}\n.",[1],"noRecommandBlock{height:",[0,60],";width:100%}\n.",[1],"base-info-category{background:url(https://p0.pipi.cn/rock/prod/common/image/1de31fe5771635050ab6a767a095a775.png?imageMogr2/thumbnail/2500x2500%3E);background-size:100% 100%;position:relative}\n.",[1],"base-info-category .",[1],"base-info-category__color{bottom:0;left:0;opacity:0;position:absolute;right:0;top:0;transition:opacity .3s;z-index:1}\n.",[1],"base-info-category .",[1],"base-info-category__color.",[1],"black-backckgound{background:linear-gradient(180deg,rgba(70,55,110,.75),rgba(38,23,76,.75));opacity:1}\n.",[1],"base-info-category .",[1],"base-info-category__color.",[1],"brown-backckgound{background:linear-gradient(180deg,rgba(179,50,50,.75),rgba(128,33,33,.75));opacity:1}\n.",[1],"base-info-category .",[1],"base-info-category__color.",[1],"purple-backckgound{background:linear-gradient(180deg,rgba(143,71,179,.75),rgba(112,56,140,.75));opacity:1}\n.",[1],"base-info-category .",[1],"base-info-category__color.",[1],"blue-backckgound{background:linear-gradient(180deg,rgba(50,114,179,.75),rgba(36,88,140,.75));opacity:1}\n.",[1],"base-info-category .",[1],"base-info-category__color.",[1],"green-backckgound{background:linear-gradient(180deg,rgba(40,112,84,.75),rgba(28,78,58,.75));opacity:1}\n.",[1],"base-info-category .",[1],"base-info-category__inner{overflow:hidden;padding:",[0,28]," 0 ",[0,48],";position:relative;z-index:2}\n.",[1],"base-info-category .",[1],"base-info-category__inner.",[1],"has-discount{padding-bottom:",[0,24],"}\n.",[1],"base-info-category.",[1],"hasWonderFulScene{background:#fff;border-radius:",[0,24]," ",[0,24]," 0 0;margin-top:",[0,-20],";padding:",[0,32]," ",[0,32]," 0}\n.",[1],"category-index-tab-header{-webkit-align-items:flex-start;align-items:flex-start;background:#fff;border-bottom:",[0,2]," solid #f5f5f5;box-sizing:border-box;color:#666;display:none;font-family:PingFangSC-Regular;font-size:",[0,30],";height:",[0,90],";-webkit-justify-content:space-around;justify-content:space-around;left:0;opacity:0;padding-top:",[0,26],";position:fixed;right:0;top:0;transition:opacity .2s;z-index:10}\n.",[1],"category-index-tab-header.",[1],"hasBorderRadius{border-radius:",[0,24]," ",[0,24]," 0 0;margin-bottom:",[0,-20],";margin-top:",[0,-24],"}\n.",[1],"category-index-tab-header .",[1],"tab-header-item{height:100%;position:relative}\n.",[1],"category-index-tab-header .",[1],"tab-header-item.",[1],"active{color:#333;font-family:PingFangSC-Semibold;font-size:",[0,30],";font-weight:700}\n.",[1],"category-index-tab-header .",[1],"tab-header-item.",[1],"active .",[1],"indicator-line{display:block}\n.",[1],"category-index-tab-header .",[1],"tab-header-item .",[1],"indicator-line{background:#f03d37;border-radius:",[0,2],";bottom:0;display:none;height:",[0,4],";left:0;margin:",[0,20]," ",[0,16]," 0;position:absolute;right:0}\n.",[1],"service-title-divider{background-color:#fff}\n.",[1],"service-title-divider .",[1],"service-title-divider__inner{background:#f2f2f2;height:",[0,2],";margin-left:",[0,30],";margin-right:",[0,22],";-webkit-transform:scaleY(.5);transform:scaleY(.5)}\n.",[1],"myCanvas{bottom:",[0,-1000],";left:",[0,-1000],";position:absolute}\n.",[1],"nameAll{background:rgba(0,0,0,.75);border-radius:",[0,8],";color:#fff;font-family:PingFangSC-Regular;font-size:",[0,24],";line-height:",[0,34],";padding:",[0,18]," ",[0,20],";position:absolute;-webkit-transform:translate3d(-98%,10px,10px);transform:translate3d(-98%,10px,10px);width:",[0,426],";z-index:10}\n.",[1],"nameAll .",[1],"css-arrow{border:",[0,8]," solid transparent;border-bottom-color:rgba(0,0,0,.75);height:0;position:absolute;right:",[0,8],";top:",[0,-14],";width:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/v2/index.wxss:1:7228)",{path:"./pages/show/detail/v2/index.wxss"});
}