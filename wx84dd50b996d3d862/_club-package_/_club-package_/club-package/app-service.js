var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['club-package/pages/club-channel/index.json'] = {"usingComponents":{"feed-card":"/pages/club/component/feed-card/index","list-bottom":"/pages/club/component/list-bottom/index","app-nodata":"/component/common/list-nodata/index","page-loading":"/component/common/page-loading/index","channel-detail":"/pages/club/component/channel-component/channel-detail/index","channel-tab":"/pages/club/component/channel-component/channel-tab/index","channel-list":"/pages/club/component/channel-component/channel-list/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['club-package/pages/club-list/index.json'] = {"disableScroll":true,"usingComponents":{"club-item":"/pages/club/component/club-item/index","pop-up":"/component/pop-up/index","list-nodata":"/component/common/list-nodata/index","page-loading":"/component/common/page-loading/index","club-car":"/pages/club/component/club-car/index","list-bottom":"/pages/club/component/list-bottom/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['club-package/pages/club-search/index.json'] = {"usingComponents":{"club-search":"/pages/club/component/search/index","club-item":"/pages/club/component/club-item/index","list-nodata":"/component/common/list-nodata/index","page-loading":"/component/common/page-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['club-package/pages/club-series/index.json'] = {"usingComponents":{"club-item":"/pages/club/component/club-item/index","list-nodata":"/component/common/list-nodata/index","page-loading":"/component/common/page-loading/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14 || [];
__WXML_GLOBAL__.ops_set.$gwx14=z;
__WXML_GLOBAL__.ops_init.$gwx14=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx14();$gwx14_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_0 || [];
function gz$gwx14_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'navBackground']])
Z([1,'white'])
Z(z[0])
Z([3,'\x27white\x27'])
Z([[7],[3,'textOpacity']])
Z([[7],[3,'appTitile']])
Z([3,'club-channel'])
Z([[7],[3,'bbsInfo']])
Z([3,'getMainColor'])
Z([[7],[3,'clubFollowState']])
Z([3,'channelDetail'])
Z([3,'club-channel-main'])
Z([3,'channel-main'])
Z([[7],[3,'ClubSortItem']])
Z(z[8])
Z([3,'changeChannelTab'])
Z([3,'sortClick'])
Z([3,'clubChannelTab'])
Z([[7],[3,'categoriesList']])
Z([3,'clubChannelList'])
Z([3,'appLogin'])
Z([1,2001])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_0=true;
var x=['./club-package/pages/club-channel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_0_1()
var oB=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'textOpacity',4,'title',5],[],e,s,gg)
_(r,oB)
var xC=_n('view')
_rz(z,xC,'class',7,e,s,gg)
var oD=_mz(z,'channel-detail',['bbsInfo',8,'bind:mainColor',1,'clubFollowState',2,'id',3],[],e,s,gg)
_(xC,oD)
var fE=_mz(z,'view',['class',12,'id',1],[],e,s,gg)
var cF=_mz(z,'channel-tab',['ClubSortItem',14,'bbsInfo',1,'bind:currentTab',2,'bind:sortClick',3,'id',4,'tabList',5],[],e,s,gg)
_(fE,cF)
var hG=_n('channel-list')
_rz(z,hG,'id',20,e,s,gg)
_(fE,hG)
_(xC,fE)
_(r,xC)
var oH=_mz(z,'app-user-login',['id',21,'zIndex',1],[],e,s,gg)
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['club-package/pages/club-channel/index.wxml'] = [$gwx14_XC_0, './club-package/pages/club-channel/index.wxml'];else __wxAppCode__['club-package/pages/club-channel/index.wxml'] = $gwx14_XC_0( './club-package/pages/club-channel/index.wxml' );
	;__wxRoute = "club-package/pages/club-channel/index";__wxRouteBegin = true;__wxAppCurrentFile__="club-package/pages/club-channel/index.js";define("club-package/pages/club-channel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/slicedToArray"),e=require("../../../@babel/runtime/helpers/defineProperty"),n=require("../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../@babel/runtime/helpers/objectSpread2"),o=c(require("../../../requests/request.js")),l=c(require("../../../service/favorite.js")),u=c(require("../../../service/collect.js")),s=c(require("../../../utils/cache/cacheutil"));function c(t){return t&&t.__esModule?t:{default:t}}var b,d=getApp().globalData,g=d.navigationBarHeight;d.statusBarHeight;function h(t){if(t<1e4)return t;var e=parseInt(t)/1e4;return e>=1&&(e=e.toFixed(1)+"万"),e}Page({data:{navBackground:"transparent",textOpacity:0,appTitile:"",listHeight:"100vh",networkFailed:!1,networkAwait:!0,pageLoading:!1,pageEnd:!1,channelList:[],pageIndex:1,tabCurrent:0,leftSortCurrent:1,rightSortCurrent:1,bbsInfo:null,clubFollowState:!1,navigationBarHeight:g},onLoad:function(t){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_bbs_forum_pv",t),this.setData(i({},t)),wx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#000000",animation:{duration:400,timingFunc:"easeIn"}}),this.getClubChannelDetail()},onShow:(b=r(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:case"end":return t.stop()}}),t)}))),function(){return b.apply(this,arguments)}),getClubChannelDetail:function(){var t=this;return r(a().mark((function e(){var n,r,u,c;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.data.id,e.prev=1,r={data:{bbsId:n}},e.next=5,o.default.getSeriesClubDetail(r);case 5:u=e.sent,c=u.result[0],c=i(i({},c),{},{bbsimgurl:c.bbsimgurl?c.bbsimgurl:"https://z.autoimg.cn/miniprogram_service/wxapp/club/clubChannelBg.png",topicCount:h(c.topicCount),initTopicCount:c.topicCount}),t.setData({bbsInfo:c,appTitile:c.bbsname},(function(){t.getFollowStatus(n),t.getOrderedCategories(n),t.selectComponent("#channelDetail").handleExtractColor(c.bbsimgurl);var e=t.selectComponent("#clubChannelTab"),a=wx.getStorageSync(s.default.ClubSortItem),r=t.selectComponent("#clubChannelList");a&&a.data.allSortCurrent?(e.handRightInfo({allSortCurrent:a.data.allSortCurrent,allSortCurrentName:a.data.allSortCurrentName}),r.handLeInitList({tagId:0,leftId:1,rightId:a.data.allSortCurrent,bbsId:n})):(e.handRightInfo({allSortCurrent:2,allSortCurrentName:"最新发布"}),r.handLeInitList({tagId:0,leftId:1,rightId:2,bbsId:n}));var i=wx.getStorageSync(s.default.ClubHomeOneTab);i&&i.data&&(i.data.forEach((function(t,e){t.bbsid==n&&(t.tip=0,t.topicCount=c.topicCount)})),s.default.put(s.default.ClubHomeOneTab,i.data)),l.default.putClubHistory({bbsid:c.bbsid,bbsname:c.bbsname,bbslogo:c.bbsimgurl,topicscount:c.topicCount,bbs:c.bbs,initTopicCount:c.initTopicCount,tip:0}),t.initHeight()})),e.next=14;break;case 11:e.prev=11,e.t0=e.catch(1),console.log("获取论坛频道详情",e.t0);case 14:case"end":return e.stop()}}),e,null,[[1,11]])})))()},initHeight:function(){var t=this;this.middleHeight=40,wx.createSelectorQuery().select(".channel-tab").boundingClientRect((function(e){t.setData({tabsHeight:e.height})})).exec()},sortClick:function(t){wx.pageScrollTo({scrollTop:0,duration:300})},getOrderedCategories:function(t){var i=this;return r(a().mark((function r(){var l,u,s;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.prev=0,l={_appid:"club",bbsId:t},a.next=4,o.default.getOrderedCategories({data:l});case 4:if(0===(u=a.sent).returncode||u.result){a.next=7;break}throw u;case 7:u.result=u.result.map((function(t){return t.key=t.tagId,t.value=t.tagName,t})),s=[e(e(e({clickCount:0,key:0,tagId:0,tagName:"全部",tagOrder:0},"tagOrder",0),"totalCount",0),"value","全部")].concat(n(u.result)),i.setData({categoriesList:s}),a.next=15;break;case 12:a.prev=12,a.t0=a.catch(0),console.log("获取tab标签分类",a.t0);case 15:case"end":return a.stop()}}),r,null,[[0,12]])})))()},getFollowStatus:function(t){var e=this;return r(a().mark((function n(){var r;return a().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,u.default.selectList({objid:t,objurl:"/club-package/pages/club-channel/index?id=".concat(t),typeid:8});case 2:r=n.sent,e.setData({clubFollowState:r});case 4:case"end":return n.stop()}}),n)})))()},getMainColor:function(t){var e=t.detail.split(", "),n=[];e.map((function(t){n.push(parseInt(t)/2)})),n=(n=n.slice(0,3)).toString(),this.mainColor=n},onPageScroll:function(t){var e=this,n=t.scrollTop,a=(n/this.middleHeight).toFixed(1),r="rgba("+this.mainColor+","+a+")";setTimeout((function(){e.setData({navBackground:r,textOpacity:a})}),50),n>=this.middleHeight&&this.setData({distance:this.data.navigationBarHeight})},changeChannelTab:function(t){var e=this,n=t.detail,a=n.switchCurrent,r=n.hotSortCurrent,i=n.allSortCurrent;this.setData({tagId:a,leftId:r,rightId:i},(function(){e.selectComponent("#clubChannelList").handLeInitList({tagId:a,leftId:r,rightId:i,bbsId:e.data.bbsInfo.bbsid}),e.setContentScrollTop()}))},setContentScrollTop:function(e){var n=this,a=wx.createSelectorQuery();a.select(".channel-tab").boundingClientRect(),a.select(".channel-list").boundingClientRect(),a.exec((function(e){var a=t(e,2),r=a[0],i=a[1],o=n.data.navigationBarHeight+r.height;o>i.top&&wx.pageScrollTo({duration:0,scrollTop:o-35})}))},onReachBottom:function(){this.selectComponent("#clubChannelList").onScrollToLower()}});
},{isPage:true,isComponent:true,currentFile:'club-package/pages/club-channel/index.js'});require("club-package/pages/club-channel/index.js");$gwx14_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_1 || [];
function gz$gwx14_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'全部论坛'])
Z([3,'all-club'])
Z([[7],[3,'navList']])
Z([3,'index'])
Z([3,'navChange'])
Z([3,'club-nav-item'])
Z([[7],[3,'index']])
Z([[2,'=='],[[7],[3,'navCurrent']],[[7],[3,'index']]])
Z([3,'all-club-main'])
Z([[2,'||'],[[2,'&&'],[[7],[3,'isLogin']],[[2,'=='],[[7],[3,'navCurrent']],[1,2]]],[[2,'&&'],[[2,'!'],[[7],[3,'isLogin']]],[[2,'=='],[[7],[3,'navCurrent']],[1,1]]]])
Z([3,'tapBrandItem'])
Z([1,'car'])
Z(z[0])
Z([[2,'+'],[[7],[3,'topHeight']],[1,10]])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'scrolltolower'])
Z([1,false])
Z([3,'all-club-content'])
Z(z[0])
Z(z[16])
Z([[7],[3,'current']])
Z([[7],[3,'scrollTop']])
Z(z[0])
Z(z[21])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'isLogin']],[[2,'=='],[[7],[3,'navCurrent']],[1,1]]],[[6],[[7],[3,'clubItemList']],[3,'length']]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isLogin']]],[[2,'=='],[[7],[3,'navCurrent']],[1,0]]],[[6],[[7],[3,'clubItemList']],[3,'length']]]])
Z([3,'club-main-container'])
Z([[2,'?:'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'isLogin']],[[2,'=='],[[7],[3,'navCurrent']],[1,1]]],[[6],[[7],[3,'clubItemList']],[3,'length']]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isLogin']]],[[2,'=='],[[7],[3,'navCurrent']],[1,0]]],[[6],[[7],[3,'clubItemList']],[3,'length']]]],[1,'margin-top: 72rpx;'],[1,'']])
Z([[6],[[7],[3,'clubItemList']],[3,'length']])
Z([3,'all-club-content-other'])
Z([3,'handleChannel'])
Z([[7],[3,'clubItemList']])
Z([[2,'&&'],[[7],[3,'isLogin']],[[2,'=='],[[7],[3,'navCurrent']],[1,0]]])
Z([[7],[3,'pageEnd']])
Z([3,'出门在外，很快就回来…'])
Z([[7],[3,'nodataText']])
Z([3,'center'])
Z([[7],[3,'clearHistoryPop']])
Z([3,'9999'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_1=true;
var x=['./club-package/pages/club-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_1_1()
var oJ=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,oJ)
var lK=_n('view')
_rz(z,lK,'class',3,e,s,gg)
var aL=_v()
_(lK,aL)
var tM=function(bO,eN,oP,gg){
var oR=_mz(z,'view',['bindtap',6,'class',1,'data-index',2],[],bO,eN,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,9,bO,eN,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
_(oP,oR)
return oP
}
aL.wxXCkey=2
_2z(z,4,tM,e,s,gg,aL,'item','index','index')
var cT=_n('view')
_rz(z,cT,'class',10,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,11,e,s,gg)){hU.wxVkey=1
var oV=_mz(z,'club-car',['bind:tapBrandItem',12,'currentName',1,'isReady',2,'topHeight',3],[],e,s,gg)
_(hU,oV)
}
else{hU.wxVkey=2
var cW=_v()
_(hU,cW)
if(_oz(z,16,e,s,gg)){cW.wxVkey=1
var oX=_mz(z,'page-loading',['bind:reload',17,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(cW,oX)
}
var lY=_mz(z,'scroll-view',['bindscrolltolower',20,'bounces',1,'class',2,'enhanced',3,'hidden',4,'scrollIntoView',5,'scrollTop',6,'scrollY',7,'showScrollbar',8],[],e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,29,e,s,gg)){aZ.wxVkey=1
}
var t1=_mz(z,'view',['class',30,'style',1],[],e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,32,e,s,gg)){e2.wxVkey=1
var b3=_n('view')
_rz(z,b3,'class',33,e,s,gg)
var x5=_mz(z,'club-item',['bind:channelItem',34,'itemList',1],[],e,s,gg)
_(b3,x5)
var o4=_v()
_(b3,o4)
if(_oz(z,36,e,s,gg)){o4.wxVkey=1
var o6=_n('list-bottom')
_rz(z,o6,'isEnd',37,e,s,gg)
_(o4,o6)
}
o4.wxXCkey=1
o4.wxXCkey=3
_(e2,b3)
}
else{e2.wxVkey=2
var f7=_mz(z,'list-nodata',['subtext',38,'text',1],[],e,s,gg)
_(e2,f7)
}
e2.wxXCkey=1
e2.wxXCkey=3
e2.wxXCkey=3
_(lY,t1)
aZ.wxXCkey=1
_(hU,lY)
cW.wxXCkey=1
cW.wxXCkey=3
}
hU.wxXCkey=1
hU.wxXCkey=3
hU.wxXCkey=3
_(lK,cT)
_(r,lK)
var c8=_mz(z,'pop-up',['position',40,'show',1,'zIndex',2],[],e,s,gg)
_(r,c8)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['club-package/pages/club-list/index.wxml'] = [$gwx14_XC_1, './club-package/pages/club-list/index.wxml'];else __wxAppCode__['club-package/pages/club-list/index.wxml'] = $gwx14_XC_1( './club-package/pages/club-list/index.wxml' );
	;__wxRoute = "club-package/pages/club-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="club-package/pages/club-list/index.js";define("club-package/pages/club-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=u(require("../../../requests/request")),r=u(require("../../../utils/debounce.js")),o=require("../../../utils/ImageCommon.js"),i=u(require("../../../service/favorite")),s=u(require("../../../service/user"));function u(t){return t&&t.__esModule?t:{default:t}}var c=getApp().globalData,l=c.navigationBarHeight,g=c.statusBarHeight;function p(t){if(t<1e4)return t;var e=parseInt(t)/1e4;return e>=1&&(e=e.toFixed(1)+"万"),e}function h(t){return t.forEach((function(t){t.topicscount=p(t.topicscount),t.bbslogo?t.logo=o.ImageCommon.ConvartImage("https://car2.autoimg.cn".concat(t.bbslogo),"100x100_c40_"):t.logo=d()})),t}function d(){return["https://app2.autoimg.cn/appdfs/g26/M03/0E/25/autohomecar__ChsEe1_QZEGAbCGzAABoP-FFe9E298.png","https://app2.autoimg.cn/appdfs/g26/M02/60/0B/autohomecar__ChwFkF_QZEKARbNsAAB1b90A_hM544.png","https://app2.autoimg.cn/appdfs/g26/M0B/0E/25/autohomecar__ChsEe1_QZEKAWAuqAABzHVdWZug467.png"][Math.floor(3*Math.random())]}Page({data:{navigationBarHeight:l,topHeight:l+g+26,navList:[],navCurrent:0,clubItemList:[],clearHistoryPop:!1,nodataText:"暂无数据",networkAwait:!0,networkFailed:!1,pageindex:1,pagesize:20,pageEnd:!1,isLogin:!1},current:-1,onLoad:function(t){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_bbs_alllist_pv",t)},onShow:function(){this.getClubTypeCount()},onReload:(0,r.default)((function(){this.setData({networkFailed:!1,clubItemList:[]})}),300),getClubTypeCount:function(){var r=this;return a(t().mark((function a(){var o,i,u,c,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,!s.default.getUser()){t.next=4;break}return t.next=4,r.getMineFollow(1,!0);case 4:return t.next=6,r.getBrowsingHistory(!0);case 6:return t.next=8,r.getPlayCar(!0);case 8:return o={_appid:"club"},t.next=11,n.default.getClubTypeCount({data:o});case 11:if(0===(i=t.sent).returncode){t.next=14;break}throw i;case 14:u=i.result,c=[{title:"浏览记录",num:r.browsingCount||0},{title:"汽车",num:"c"==u[1].bbstype?u[1].count:0},{title:"玩车",num:r.playCarCount||0},{title:"地区",num:"a"==u[0].bbstype?u[0].count:0},{title:"主题",num:"o"==u[2].bbstype?u[2].count:0}],s.default.getUser()&&(c=[{title:"我的关注",num:r.followCount||0}].concat(e(c))),l=-1!==r.current?r.current:s.default.getUser()?2:1,r.setData({navList:c,isLogin:!!s.default.getUser(),navCurrent:l}),t.next=24;break;case 21:t.prev=21,t.t0=t.catch(0),console.log("车系、地区、主题论坛左侧个数",t.t0);case 24:case"end":return t.stop()}}),a,null,[[0,21]])})))()},navChange:function(t){var e=t.currentTarget.dataset.index,a=this.data,n=a.navCurrent,r=a.isLogin,o=a.navList;a.topHeight;if(n!=e){var i="";this.setData({pageindex:1,clubItemList:[]}),this.changeCommon(e),r?(0==e&&(i="暂无关注数据"),1==e&&(i="暂无浏览记录")):0==e&&(i="暂无浏览记录"),this.setData({nodataText:i,navCurrent:e,scrollTop:0},(function(){getApp().AH_STAT.Event.stat("evt","click","auto_mini_bbs_alllist_class_click",{type:o[e].title}),setTimeout((function(){wx.pageScrollTo({scrollTop:0,duration:0})}),100)}))}},changeCommon:function(t){var e=this.data.isLogin;if(this.setData({pageindex:1,clubItemList:[],networkAwait:!0}),e)0==t&&this.getMineFollow(1),1==t&&this.getBrowsingHistory(),3==t&&this.getPlayCar(),4!=t&&5!=t||this.getAOClubList(t);else if(0==t&&this.getBrowsingHistory(),2==t&&this.getPlayCar(),3==t||4==t){var a=3==t?4:5;this.getAOClubList(a)}},getMineFollow:function(){var r=arguments,i=this;return a(t().mark((function a(){var u,c,l,g,h,b,f,m,v;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return u=r.length>0&&void 0!==r[0]?r[0]:1,c=r.length>1&&void 0!==r[1]&&r[1],l=i.data,g=l.pagesize,h=l.clubItemList,l.scrollTop,t.prev=3,b={data:{userid:s.default.getUser()?s.default.getUser().userid:0,pageindex:u,pagesize:g,lastTimestamp:(new Date).getTime()}},t.next=7,n.default.getClubOneTag(b);case 7:if(0===(f=t.sent).returncode||f.result){t.next=10;break}throw f;case 10:if((m=f.result.result).forEach((function(t){t.topicscount=p(t.topicCount),t.bbsimgurl?t.logo=o.ImageCommon.ConvartImage("https://".concat(t.bbsimgurl),"100x100_c40_"):t.logo=d()})),v=[].concat(e(h),e(m)),!c){t.next=17;break}return i.followCount=f.result.returncode,i.setData({pageEnd:!0,networkAwait:!1}),t.abrupt("return");case 17:i.setData({pageEnd:v.length===f.result.returncode,clubItemList:v,networkAwait:!1},(function(){v.length!==f.result.returncode&&i.setData({scrollTop:0})})),t.next=24;break;case 20:t.prev=20,t.t0=t.catch(3),console.log("我的关注",t.t0),i.setData({pageEnd:!1,networkAwait:!1});case 24:case"end":return t.stop()}}),a,null,[[3,20]])})))()},getBrowsingHistory:function(){var t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],e=wx.getStorageSync("cachekey.CLUBLISTHISTORY"),a=e.data||[];if(a.length)return a.forEach((function(t){t.topicscount=t.topicscount,t.bbslogo?t.logo=o.ImageCommon.ConvartImage(t.bbslogo,"100x100_c40_"):t.logo=d()})),t?(this.browsingCount=a.length,void this.setData({networkAwait:!1})):void this.setData({clubItemList:a,networkAwait:!1});this.browsingCount=0,this.setData({clubItemList:[],networkAwait:!1})},getPlayCar:function(){var e=arguments,r=this;return a(t().mark((function a(){var o,i,s,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=e.length>0&&void 0!==e[0]&&e[0],t.prev=1,i={_appid:"club",bbsIds:"200063,200223,2015707,200057"},t.next=5,n.default.getclubinfobybbsIds({data:i});case 5:if(0===(s=t.sent).returncode){t.next=8;break}throw s;case 8:if(u=h(u=s.result),!o){t.next=14;break}return r.playCarCount=u.length,r.setData({networkAwait:!1}),t.abrupt("return");case 14:r.setData({clubItemList:u,networkAwait:!1,scrollTop:0}),t.next=21;break;case 17:t.prev=17,t.t0=t.catch(1),console.log("获取玩车列表",t.t0),r.setData({networkAwait:!1});case 21:case"end":return t.stop()}}),a,null,[[1,17]])})))()},getAOClubList:function(e){var r=this;return a(t().mark((function a(){var o,i,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,o={_appid:"club",bbs:4==e?"a":5==e?"o":""},t.next=4,n.default.getAOClubList({data:o});case 4:if(0===(i=t.sent).returncode){t.next=7;break}throw i;case 7:s=h(s=i.result),r.setData({clubItemList:s,networkAwait:!1,scrollTop:0}),t.next=16;break;case 12:t.prev=12,t.t0=t.catch(0),console.log("获取地区/主题论坛列表",t.t0),r.setData({networkAwait:!1});case 16:case"end":return t.stop()}}),a,null,[[0,12]])})))()},handleChannel:function(t){var e=t.detail;getApp().AH_STAT.Event.stat("evt","click","auto_mini_bbs_alllist_forumname_click",{bbsid:e.bbsid}),this.current=this.data.navCurrent,wx.navigateTo({url:"/club-package/pages/club-channel/index?id=".concat(e.bbsid)})},tapBrandItem:function(){this.current=this.data.navCurrent},clearHistory:function(t){var e=t.currentTarget.dataset.clear,a=this.data,n=a.clearHistoryPop,r=a.navList;e&&(s.default.getUser()?r[1].num=0:r[0].num=0,this.setData({clubItemList:[]},(function(){i.default.removeClubHistory()}))),this.setData({navList:r,clearHistoryPop:!n})},changeCar:function(){this.setData({navCurrent:this.data.isLogin?2:1})},scrolltolower:function(){if(0==this.data.navCurrent){if(this.data.pageEnd)return;this.data.pageindex++,this.getMineFollow(this.data.pageindex)}}});
},{isPage:true,isComponent:true,currentFile:'club-package/pages/club-list/index.js'});require("club-package/pages/club-list/index.js");$gwx14_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_2 || [];
function gz$gwx14_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'搜索'])
Z([3,'clearSearch'])
Z([3,'getKeyReasult'])
Z([3,'searchId'])
Z([[7],[3,'searching']])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[6],[[7],[3,'searchList']],[3,'length']])
Z([3,'handleChannel'])
Z([[7],[3,'searchList']])
Z([1,'search'])
Z([[2,'!'],[[6],[[7],[3,'searchList']],[3,'length']]])
Z([3,'出门在外，很快就回来…'])
Z([3,'暂无该论坛数据'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_2=true;
var x=['./club-package/pages/club-search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_2_1()
var cAB=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,cAB)
var oBB=_mz(z,'club-search',['bind:clear',3,'bind:search',1,'id',2],[],e,s,gg)
_(r,oBB)
var o0=_v()
_(r,o0)
if(_oz(z,6,e,s,gg)){o0.wxVkey=1
var tEB=_mz(z,'page-loading',['bind:reload',7,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(o0,tEB)
var lCB=_v()
_(o0,lCB)
if(_oz(z,10,e,s,gg)){lCB.wxVkey=1
var eFB=_mz(z,'club-item',['bind:channelItem',11,'itemList',1,'status',2],[],e,s,gg)
_(lCB,eFB)
}
var aDB=_v()
_(o0,aDB)
if(_oz(z,14,e,s,gg)){aDB.wxVkey=1
var bGB=_mz(z,'list-nodata',['subtext',15,'text',1],[],e,s,gg)
_(aDB,bGB)
}
lCB.wxXCkey=1
lCB.wxXCkey=3
aDB.wxXCkey=1
aDB.wxXCkey=3
}
o0.wxXCkey=1
o0.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['club-package/pages/club-search/index.wxml'] = [$gwx14_XC_2, './club-package/pages/club-search/index.wxml'];else __wxAppCode__['club-package/pages/club-search/index.wxml'] = $gwx14_XC_2( './club-package/pages/club-search/index.wxml' );
	;__wxRoute = "club-package/pages/club-search/index";__wxRouteBegin = true;__wxAppCurrentFile__="club-package/pages/club-search/index.js";define("club-package/pages/club-search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=i(require("../../../requests/request")),r=i(require("../../../utils/debounce.js")),n=i(require("../../../utils/throttle"));function i(e){return e&&e.__esModule?e:{default:e}}Page({data:{searching:!1,networkAwait:!1,networkFailed:!1,searchList:[]},reloadKey:"",onLoad:function(e){},onShow:function(){this.reloadKey&&this.getSearchList(this.reloadKey)},getKeyReasult:function(e){var t=e.detail;t&&0!==t.trim().length&&(this.reloadKey=t,getApp().AH_STAT.Event.stat("evt","pv","auto_mini_bbs_alllist_search_result_pv",{searchword:t}),this.getSearchList(t))},getSearchList:(0,n.default)(function(){var r=t(e().mark((function t(r){var n,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return this.setData({searching:!0,networkAwait:!0},(function(){getApp().AH_STAT.Event.stat("evt","click","auto_mini_bbs_alllist_search_click")})),e.prev=1,e.next=4,a.default.getSearchClubByName({data:{_appid:"club",bbsName:r}});case 4:if(0==(n=e.sent).returncode&&0!=n.result.length){e.next=7;break}throw n;case 7:i=n.result,console.log("论坛搜索",i),this.setData({searchList:i,networkAwait:!1,networkFailed:!1}),e.next=16;break;case 12:e.prev=12,e.t0=e.catch(1),this.setData({networkAwait:!1,networkFailed:!1}),console.error("论坛搜索",e.t0);case 16:case"end":return e.stop()}}),t,this,[[1,12]])})));return function(e){return r.apply(this,arguments)}}(),200),clearSearch:function(){this.setData({searchList:[],searching:!1,networkAwait:!1,networkFailed:!1})},onReload:function(){var e=this;this.setData({searchList:[],searching:!1,networkAwait:!1,networkFailed:!1},(function(){e.getSearchList(e.reloadKey)}))},handleChannel:(0,r.default)((function(e){var t=e.detail;wx.navigateTo({url:"/club-package/pages/club-channel/index?id=".concat(t.bbsId)})}),300),handleCar:(0,r.default)((function(){wx.navigateBack()}),300)});
},{isPage:true,isComponent:true,currentFile:'club-package/pages/club-search/index.js'});require("club-package/pages/club-search/index.js");$gwx14_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_3 || [];
function gz$gwx14_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'车系论坛'])
Z([3,'transparent'])
Z([3,'#333333'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'club-series-main'])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[7],[3,'clubItemList']],[3,'length']],[1,0]]])
Z([3,'暂无数据'])
Z([3,'handleChannel'])
Z([[7],[3,'clubItemList']])
Z([1,'series'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_3=true;
var x=['./club-package/pages/club-series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_3_1()
var xIB=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,xIB)
var oJB=_mz(z,'page-loading',['background',3,'color',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(r,oJB)
var fKB=_n('view')
_rz(z,fKB,'class',7,e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,8,e,s,gg)){cLB.wxVkey=1
var hMB=_n('list-nodata')
_rz(z,hMB,'text',9,e,s,gg)
_(cLB,hMB)
}
else{cLB.wxVkey=2
var oNB=_mz(z,'club-item',['bind:channelItem',10,'itemList',1,'status',2],[],e,s,gg)
_(cLB,oNB)
}
cLB.wxXCkey=1
cLB.wxXCkey=3
cLB.wxXCkey=3
_(r,fKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['club-package/pages/club-series/index.wxml'] = [$gwx14_XC_3, './club-package/pages/club-series/index.wxml'];else __wxAppCode__['club-package/pages/club-series/index.wxml'] = $gwx14_XC_3( './club-package/pages/club-series/index.wxml' );
	;__wxRoute = "club-package/pages/club-series/index";__wxRouteBegin = true;__wxAppCurrentFile__="club-package/pages/club-series/index.js";define("club-package/pages/club-series/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=s(require("../../../utils/debounce.js")),n=s(require("../../../requests/request")),r=require("../../../utils/ImageCommon.js");function s(t){return t&&t.__esModule?t:{default:t}}var o=getApp().globalData.navigationBarHeight;function u(t){if(t<1e4)return t;var e=parseInt(t)/1e4;return e>=1&&(e=e.toFixed(1)+"万"),e}Page({data:{navigationBarHeight:o,clubItemList:[],pageEnd:!1,networkFailed:!1,networkAwait:!1,bbsids:"",brandname:""},onLoad:function(t){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_bbs_alllist_seriesforum_pv",t),this.data.bbsids=t.bbsids||"",this.data.brandname=t.brandname||"",this.getSeriesClub()},getSeriesClub:function(){var a=this;return e(t().mark((function e(){var n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n=a.data.bbsids.split(","),a.processIds(n).then((function(t){t.sort((function(t,e){return e.topicscount-t.topicscount})),t.forEach((function(t){var e;t.topicscount=u(t.topicscount),t.bbslogo?t.logo=r.ImageCommon.ConvartImage("https://car2.autoimg.cn".concat(t.bbslogo),"100x100_"):t.logo=(e=Math.floor(3*Math.random()),["https://app2.autoimg.cn/appdfs/g26/M03/0E/25/autohomecar__ChsEe1_QZEGAbCGzAABoP-FFe9E298.png","https://app2.autoimg.cn/appdfs/g26/M02/60/0B/autohomecar__ChwFkF_QZEKARbNsAAB1b90A_hM544.png","https://app2.autoimg.cn/appdfs/g26/M0B/0E/25/autohomecar__ChsEe1_QZEKAWAuqAABzHVdWZug467.png"],["https://app2.autoimg.cn/appdfs/g26/M03/0E/25/autohomecar__ChsEe1_QZEGAbCGzAABoP-FFe9E298.png","https://app2.autoimg.cn/appdfs/g26/M02/60/0B/autohomecar__ChwFkF_QZEKARbNsAAB1b90A_hM544.png","https://app2.autoimg.cn/appdfs/g26/M0B/0E/25/autohomecar__ChsEe1_QZEKAWAuqAABzHVdWZug467.png"][e])})),a.setData({brandname:a.data.brandname,clubItemList:t})})).catch((function(t){console.error("合并报错",t)}));case 2:case"end":return t.stop()}}),e)})))()},processIds:function(a){var n=this;return e(t().mark((function e(){var r,s,o,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:r=[],s=0;case 2:if(!(s<a.length)){t.next=11;break}return o=a.slice(s,s+49),t.next=6,n.getclubinfobybbsIds(o);case 6:u=t.sent,r=r.concat(u);case 8:s+=49,t.next=2;break;case 11:return t.abrupt("return",r);case 12:case"end":return t.stop()}}),e)})))()},getclubinfobybbsIds:function(a){return e(t().mark((function e(){var r,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=a.join(","),t.prev=1,r={_appid:"club",bbsIds:a},t.next=5,n.default.getclubinfobybbsIds({data:r});case 5:if(0===(s=t.sent).returncode){t.next=8;break}throw s;case 8:return t.abrupt("return",s.result);case 11:t.prev=11,t.t0=t.catch(1),console.log();case 14:case"end":return t.stop()}}),e,null,[[1,11]])})))()},handleChannel:(0,a.default)((function(t){var e=t.detail;getApp().AH_STAT.Event.stat("evt","click","auto_mini_bbs_alllist_forumname_click",{bbsid:e.bbsid}),wx.navigateTo({url:"/club-package/pages/club-channel/index?id=".concat(e.bbsid)})}),300)});
},{isPage:true,isComponent:true,currentFile:'club-package/pages/club-series/index.js'});require("club-package/pages/club-series/index.js");