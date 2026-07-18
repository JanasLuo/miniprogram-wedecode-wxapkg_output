var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/channel/anchorRecommend/index',{"component":true,"usingComponents":{"jfs-image":"../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/channel/banner/banner',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/channel/index',{"component":true,"usingComponents":{"error":"../common/error/index","live-list":"./liveList/index","nav-bar":"../../../../components/nav-bar/nav-bar"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/channel/live-card/index',{"component":true,"usingComponents":{"jfs-image":"../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/channel/liveList/index',{"component":true,"usingComponents":{"recycle-view":"../../../self_npm/@jd/mp-recycle-view/recycle-view","recycle-item":"../../../self_npm/@jd/mp-recycle-view/recycle-item","liveroom-card":"../live-card/index","anchor":"../anchorRecommend/index","banner":"../banner/banner"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/error/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/exclusive-price-panel/index',{"component":true,"usingComponents":{"recycle-view":"../../../self_npm/@jd/mp-recycle-view/recycle-view","recycle-item":"../../../self_npm/@jd/mp-recycle-view/recycle-item","snapup-product":"../snapup-product/index","product":"../../shopBag/product/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/image-loader/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/jfs-image/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/loading/index',{"component":true,"usingComponents":{"image-loader":"../../common/image-loader/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/player/live-player',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/player/progress-bar',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/player/video-player',{"component":true,"usingComponents":{"progress-bar":"./progress-bar"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/popcard/index',{"component":true,"usingComponents":{"jfs-image":"../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/search/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/snapup-product/content/index',{"component":true,"usingComponents":{"price":"./price/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/snapup-product/content/price/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/common/snapup-product/index',{"component":true,"usingComponents":{"content":"./content/index","jd-image":"../jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/closed/index',{"component":true,"usingComponents":{"status-bar":"../../statusBar/index"},"navigationStyle":"custom"});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/explain/index',{"component":true,"usingComponents":{"status-bar":"../../statusBar/index","player":"../../common/player/video-player","share":"../live/share/share","pop-card":"../../common/popcard/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/index',{"component":true,"usingComponents":{"replay":"./replay/index","live":"./live/index","closed":"./closed/index","notice":"./notice/index","error":"../common/error/index","loading":"../common/loading/index","status-bar":"../statusBar/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/live/announcement/announcement',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/live/barrage/barrage',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/live/chat/chat',{"component":true,"usingComponents":{"jfs-image":"../../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/live/collectModal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/live/index',{"component":true,"usingComponents":{"status-bar":"../../statusBar/index","chat":"./chat/chat","barrage":"./barrage/barrage","player":"../../common/player/live-player","announcement":"./announcement/announcement","share":"./share/share","thumbUp":"./thumbUp/index","shopbag":"../../shopBag/index","error":"../../common/error/index","pop-card":"../../common/popcard/index","collect-modal":"./collectModal/index","notice-remind":"./noticeRemind/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/live/noticeRemind/index',{"component":true,"usingComponents":{"jfs-image":"../../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/live/share/share',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/live/thumbUp/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/notice/content/index',{"component":true,"usingComponents":{"preview":"../preview/index","highlight-list":"../highlightList/index","exclusive-price-panel":"../../../common/exclusive-price-panel/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/notice/highlightList/index',{"component":true,"usingComponents":{"jfs-image":"../../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/notice/index',{"component":true,"usingComponents":{"top-card":"../../topCard/index","shop-info":"./shopInfo/index","content-body":"./content/index","status-bar":"../../statusBar/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/notice/preview/index',{"component":true,"usingComponents":{"product":"../../../shopBag/product/index","activity":"../../../shopBag/activity/index","recycle-view":"../../../../self_npm/@jd/mp-recycle-view/recycle-view","recycle-item":"../../../../self_npm/@jd/mp-recycle-view/recycle-item","shop":"../../../shopBag/shop/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/notice/shopInfo/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/liveRoom/replay/index',{"component":true,"usingComponents":{"status-bar":"../../statusBar/index","player":"../../common/player/video-player","shop-bag":"../../shopBag/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/search/historyWord/history-word',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/search/hotWords/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/search/liveRoomCard/index',{"component":true,"usingComponents":{"jfs-image":"../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/search/skuCard/index',{"component":true,"usingComponents":{"jfs-image":"../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/shopBag/activity/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/shopBag/index',{"component":true,"usingComponents":{"shop":"./shop/index","product":"./product/index","activity":"./activity/index","recycle-view":"../../self_npm/@jd/mp-recycle-view/recycle-view","recycle-item":"../../self_npm/@jd/mp-recycle-view/recycle-item"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/shopBag/product/content/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/shopBag/product/index',{"component":true,"usingComponents":{"content":"./content/index","jd-image":"../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/shopBag/shop/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/statusBar/anchorCard/index',{"component":true,"usingComponents":{"jfs-image":"../../common/jfs-image/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/statusBar/idCard/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/statusBar/index',{"component":true,"usingComponents":{"anchor-card":"./anchorCard/index","id-card":"./idCard/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/topCard/index',{"component":true,"usingComponents":{"notice-video":"./noticeVideo/index","subscribe-guider":"../../../common-components/subscribe-guider/index"},"componentPlaceholder":{"subscribe-guider":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/components/topCard/noticeVideo/index',{"component":true,"usingComponents":{"video-player":"../../common/player/video-player","status-bar":"../../statusBar/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/pages/channel/index',{"usingComponents":{"channel":"../../components/channel/index"},"disableScroll":false,"navigationBarBackgroundColor":"#fa6900","navigationBarTextStyle":"white","navigationStyle":"custom","backgroundTextStyle":"light"});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/pages/explain/index',{"usingComponents":{"explain":"../../components/liveRoom/explain/index"},"disableScroll":false,"navigationBarBackgroundColor":"#fa6900","navigationBarTextStyle":"white","navigationStyle":"custom","backgroundTextStyle":"light"});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/pages/liveRoom/index',{"usingComponents":{"liveroom":"../../components/liveRoom/index"},"disableScroll":false,"navigationBarBackgroundColor":"#fa6900","navigationBarTextStyle":"white","navigationStyle":"custom","backgroundTextStyle":"light"});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/pages/search/index',{"usingComponents":{"recycle-view":"../../self_npm/@jd/mp-recycle-view/recycle-view","recycle-item":"../../self_npm/@jd/mp-recycle-view/recycle-item","search":"../../components/common/search/index","hot-words":"../../components/search/hotWords/index","history-word":"../../components/search/historyWord/history-word","live-room-card":"../../components/search/liveRoomCard/index","sku-card":"../../components/search/skuCard/index"},"navigationBarBackgroundColor":"#ffffff","navigationBarTextStyle":"black","navigationStyle":"custom","backgroundTextStyle":"dark"});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view',{"component":true,"usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("pages/jd_live/components/channel/index.skeleton",["pages/jd_live/components/channel/liveCardTpl"]);__wxCodeSpace__.addTemplateDependencies("pages/jd_live/components/channel/index",["pages/jd_live/components/channel/index.skeleton"]);__wxCodeSpace__.addTemplateDependencies("pages/jd_live/components/liveRoom/index",["pages/jd_live/components/liveRoom/liveRoomTpl"]);__wxCodeSpace__.addTemplateDependencies("pages/jd_live/components/shopBag/product/content/index",["pages/jd_live/components/shopBag/product/content/compTpl"]);__wxCodeSpace__.addTemplateDependencies("pages/jd_live/pages/search/index",["pages/jd_live/pages/search/wrapperTpl"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83 || [];
function gz$gwx83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_1)return __WXML_GLOBAL__.ops_cached.$gwx83_1
__WXML_GLOBAL__.ops_cached.$gwx83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skeleton'])
Z([3,'channel-skeleton'])
Z([3,'liveRoomCard'])
Z(z[2])
Z(z[2])
Z(z[2])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx83_1);return __WXML_GLOBAL__.ops_cached.$gwx83_1
}
function gz$gwx83_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_2)return __WXML_GLOBAL__.ops_cached.$gwx83_2
__WXML_GLOBAL__.ops_cached.$gwx83_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'liveRoomCard'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_2);return __WXML_GLOBAL__.ops_cached.$gwx83_2
}
function gz$gwx83_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_3)return __WXML_GLOBAL__.ops_cached.$gwx83_3
__WXML_GLOBAL__.ops_cached.$gwx83_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'LiveRoom'])
Z([3,'show-live'])
Z([[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'secret']],[1,1]])
Z([3,'暂不支持进入限定专享直播间，请在最新版京东app观看'])
Z([1,false])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,1]],[[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,10]]],[[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,11]]])
Z([3,'changePullFlowData'])
Z([3,'setShareInfo'])
Z([3,'onReload'])
Z([[6],[[7],[3,'pullFlow']],[3,'liveId']])
Z([[6],[[7],[3,'pullFlow']],[3,'blurredImg']])
Z([[7],[3,'pullFlow']])
Z([[7],[3,'show']])
Z([[6],[[7],[3,'pullFlow']],[3,'sku']])
Z([[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,3]])
Z(z[7])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z([[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,0]])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[11])
Z(z[12])
Z(z[13])
Z([[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,2]])
Z(z[7])
Z(z[9])
Z(z[11])
Z(z[12])
Z(z[8])
Z([[7],[3,'errMsg']])
Z([[7],[3,'liveRoomKey']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_3);return __WXML_GLOBAL__.ops_cached.$gwx83_3
}
function gz$gwx83_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_4)return __WXML_GLOBAL__.ops_cached.$gwx83_4
__WXML_GLOBAL__.ops_cached.$gwx83_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity'])
Z([[7],[3,'iconUrl']])
Z([3,'benefitTag'])
Z([[2,'=='],[[7],[3,'benefitTagUiType']],[1,1]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'benefitTagUiType']],[1,2]],[[7],[3,'couponTag']]])
Z([[7],[3,'couponTag']])
Z([3,'price'])
Z([3,'product-price'])
Z([3,'price-main'])
Z([a,[3,'color: '],[[7],[3,'textColor']]])
Z(z[6])
Z([[12],[[6],[[7],[3,'format']],[3,'isPrice']],[[5],[[7],[3,'price']]]])
Z([[2,'!=='],[[12],[[6],[[7],[3,'format']],[3,'getDecimal']],[[5],[[7],[3,'price']]]],[1,'00']])
Z([[7],[3,'priceText']])
Z([[7],[3,'highPrice']])
Z([3,'btn-area'])
Z([[2,'=='],[[6],[[7],[3,'buyBtn']],[3,'buyBtn']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_4);return __WXML_GLOBAL__.ops_cached.$gwx83_4
}
function gz$gwx83_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_5)return __WXML_GLOBAL__.ops_cached.$gwx83_5
__WXML_GLOBAL__.ops_cached.$gwx83_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'Wrapper'])
Z([3,'onExposure'])
Z([3,'search-result_content'])
Z([3,'firstIndex'])
Z([[6],[[7],[3,'result']],[3,'firstLine']])
Z([3,'key'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'templateType']],[1,0]])
Z([[7],[3,'item']])
Z([[2,'*'],[[7],[3,'firstIndex']],[1,2]])
Z([[7],[3,'keyword']])
Z([[7],[3,'mtest']])
Z(z[7])
Z([[2,'*'],[[7],[3,'index']],[1,2]])
Z(z[9])
Z(z[10])
Z([3,'secondIndex'])
Z([[6],[[7],[3,'result']],[3,'secondLine']])
Z(z[5])
Z(z[6])
Z(z[7])
Z([[2,'+'],[[2,'*'],[[7],[3,'secondIndex']],[1,2]],[1,1]])
Z(z[9])
Z(z[10])
Z(z[7])
Z(z[20])
Z(z[9])
Z(z[10])
Z([[7],[3,'isNoMore']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_5);return __WXML_GLOBAL__.ops_cached.$gwx83_5
}
__WXML_GLOBAL__.ops_set.$gwx83=z;
__WXML_GLOBAL__.ops_init.$gwx83=true;
var nv_require=function(){var nnm={"p_./pages/jd_live/components/shopBag/product/content/couponTools.wxs":np_0,"p_./pages/jd_live/utils/wxs/format.wxs":np_1,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/jd_live/components/channel/anchorRecommend/index.wxml']={};
f_['./pages/jd_live/components/channel/anchorRecommend/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/channel/anchorRecommend/index.wxml']['format']();

f_['./pages/jd_live/components/channel/live-card/index.wxml']={};
f_['./pages/jd_live/components/channel/live-card/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/channel/live-card/index.wxml']['format']();

f_['./pages/jd_live/components/channel/liveList/index.wxml']={};
f_['./pages/jd_live/components/channel/liveList/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/channel/liveList/index.wxml']['format']();

f_['./pages/jd_live/components/common/popcard/index.wxml']={};
f_['./pages/jd_live/components/common/popcard/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/common/popcard/index.wxml']['format']();

f_['./pages/jd_live/components/common/snapup-product/content/index.wxml']={};
f_['./pages/jd_live/components/common/snapup-product/content/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/common/snapup-product/content/index.wxml']['format']();

f_['./pages/jd_live/components/common/snapup-product/content/price/index.wxml']={};
f_['./pages/jd_live/components/common/snapup-product/content/price/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/common/snapup-product/content/price/index.wxml']['format']();

f_['./pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml']={};
f_['./pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml']['format']();

f_['./pages/jd_live/components/liveRoom/live/thumbUp/index.wxml']={};
f_['./pages/jd_live/components/liveRoom/live/thumbUp/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/liveRoom/live/thumbUp/index.wxml']['format']();

f_['./pages/jd_live/components/liveRoom/notice/highlightList/index.wxml']={};
f_['./pages/jd_live/components/liveRoom/notice/highlightList/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/liveRoom/notice/highlightList/index.wxml']['format']();

f_['./pages/jd_live/components/liveRoom/notice/shopInfo/index.wxml']={};
f_['./pages/jd_live/components/liveRoom/notice/shopInfo/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/liveRoom/notice/shopInfo/index.wxml']['format']();

f_['./pages/jd_live/components/search/liveRoomCard/index.wxml']={};
f_['./pages/jd_live/components/search/liveRoomCard/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/search/liveRoomCard/index.wxml']['format']();

f_['./pages/jd_live/components/search/skuCard/index.wxml']={};
f_['./pages/jd_live/components/search/skuCard/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/search/skuCard/index.wxml']['format']();

f_['./pages/jd_live/components/shopBag/product/content/compTpl.wxml']={};
f_['./pages/jd_live/components/shopBag/product/content/compTpl.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/shopBag/product/content/compTpl.wxml']['format']();
f_['./pages/jd_live/components/shopBag/product/content/compTpl.wxml']['couponTools'] =f_['./pages/jd_live/components/shopBag/product/content/couponTools.wxs'] || nv_require("p_./pages/jd_live/components/shopBag/product/content/couponTools.wxs");
f_['./pages/jd_live/components/shopBag/product/content/compTpl.wxml']['couponTools']();

f_['./pages/jd_live/components/shopBag/product/content/couponTools.wxs'] = nv_require("p_./pages/jd_live/components/shopBag/product/content/couponTools.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_getCouponClassName(nv_couponName){switch(nv_couponName){case '闪播券':return('coupon has-img flash');case '直播券':return('coupon has-img live');case '待开抢':return('coupon has-img standby');case '已领':return('coupon has-img received');case '已抢光':return('coupon has-img out-sold');default:return('coupon');}};nv_module.nv_exports = ({nv_getCouponClassName:nv_getCouponClassName,});return nv_module.nv_exports;}

f_['./pages/jd_live/components/shopBag/product/content/index.wxml']={};
f_['./pages/jd_live/components/shopBag/product/content/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/shopBag/product/content/index.wxml']['format']();

f_['./pages/jd_live/components/shopBag/shop/index.wxml']={};
f_['./pages/jd_live/components/shopBag/shop/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/shopBag/shop/index.wxml']['format']();

f_['./pages/jd_live/components/statusBar/anchorCard/index.wxml']={};
f_['./pages/jd_live/components/statusBar/anchorCard/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/statusBar/anchorCard/index.wxml']['format']();

f_['./pages/jd_live/components/topCard/index.wxml']={};
f_['./pages/jd_live/components/topCard/index.wxml']['format'] =f_['./pages/jd_live/utils/wxs/format.wxs'] || nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
f_['./pages/jd_live/components/topCard/index.wxml']['format']();

f_['./pages/jd_live/utils/wxs/format.wxs'] = nv_require("p_./pages/jd_live/utils/wxs/format.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_maxNumber = 99999999;function nv_numberToTenThousand(nv_value,nv_unit){if (!nv_value)return(1);;if (nv_value > nv_maxNumber)return(9999.9 + nv_unit);;return(nv_value < 10000 ? nv_value:nv_parseFloat(nv_value / 10000).nv_toFixed(1) + nv_unit)};function nv_numberWithW(nv_value){return(nv_numberToTenThousand(nv_value,'W'))};function nv_numberWithWan(nv_value){return(nv_numberToTenThousand(nv_value,'万'))};function nv_formatNumber(nv_n){var nv_num = nv_n.nv_toString();return(nv_num[(1)] ? nv_num:'0' + nv_num)};function nv_formatDate(nv_value,nv_hasTime){var nv_date = nv_getDate(nv_value);var nv_year = nv_date.nv_getFullYear();var nv_month = nv_date.nv_getMonth() + 1;var nv_day = nv_date.nv_getDate();var nv_hour = nv_date.nv_getHours();var nv_min = nv_date.nv_getMinutes();var nv_time = ' ';var nv_result = [nv_year,nv_month,nv_day].nv_map(nv_formatNumber).nv_join('.');if (nv_hasTime){nv_time += [nv_hour,nv_min].nv_map(nv_formatNumber).nv_join(':');nv_result += nv_time};return(nv_result)};function nv_formatDateByTpl(nv_time,nv_format){if (!nv_time){return('')};var nv_date = nv_getDate(nv_time);var nv_formatDateStr = nv_format;var nv_items = [({nv_key:'M+',nv_value:nv_date.nv_getMonth() + 1,}),({nv_key:'D+',nv_value:nv_date.nv_getDate(),}),({nv_key:'H+',nv_value:nv_date.nv_getHours(),}),({nv_key:'m+',nv_value:nv_date.nv_getMinutes(),}),({nv_key:'s+',nv_value:nv_date.nv_getSeconds(),}),({nv_key:'q+',nv_value:Math.nv_floor((nv_date.nv_getMonth() + 3) / 3),}),({nv_key:'S',nv_value:nv_date.nv_getMilliseconds(),})];var nv_yearReg = nv_getRegExp('(Y+)');var nv_index;var nv_item;var nv_regExp;if (nv_yearReg.nv_test(nv_formatDateStr)){nv_formatDateStr = nv_formatDateStr.nv_replace(nv_yearReg,function nv_replace(nv_match){return(nv_date.nv_getFullYear().nv_toString().nv_substring(4 - nv_match.nv_length))})};function nv_replaceKeys(nv_value){return(function nv_replace(nv_match){return(nv_match.nv_length === 1 ? nv_value:('00' + nv_value).nv_substring(nv_value.nv_toString().nv_length))})};for(nv_index = 0;nv_index < nv_items.nv_length;nv_index++){nv_item = nv_items[((nt_1=(nv_index),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))];nv_regExp = nv_getRegExp('(' + nv_item.nv_key + ')');if (nv_regExp.nv_test(nv_formatDateStr)){nv_formatDateStr = nv_formatDateStr.nv_replace(nv_regExp,nv_replaceKeys(nv_item.nv_value))}};return(nv_formatDateStr)};function nv_getNumber(nv_value){nv_value=undefined===nv_value?'':nv_value;return(nv_value.nv_replace('¥','').nv_replace('￥',''))};function nv_getInteger(nv_value){var nv_number = nv_parseInt(nv_getNumber(nv_value),10);return(Math.nv_floor(nv_number))};function nv_getDecimal(nv_value){var nv_number = nv_parseFloat(nv_getNumber(nv_value)).nv_toFixed(2);return(nv_number.nv_split('.')[(1)])};function nv_isPrice(nv_value){var nv_priceText = nv_getNumber(nv_value);return(!nv_isNaN(nv_parseInt(nv_priceText,10)))};function nv_getHoursInSecond(nv_sec){var nv_hours = Math.nv_floor(nv_sec / 3600);return(nv_formatNumber(nv_hours))};function nv_getMinutesInSecond(nv_sec){var nv_min = Math.nv_floor((nv_sec % 3600) / 60);return(nv_formatNumber(nv_min))};function nv_getSecondsInSecond(nv_sec){var nv_secs = nv_sec % 60;return(nv_formatNumber(nv_secs))};function nv_formatSecond(nv_sec){var nv_timeGroup = [];nv_timeGroup.nv_push(nv_getHoursInSecond(nv_sec));nv_timeGroup.nv_push(nv_getMinutesInSecond(nv_sec));nv_timeGroup.nv_push(nv_getSecondsInSecond(nv_sec));return(nv_timeGroup.nv_join(':'))};function nv_sliceArray(nv_list,nv_count){return(nv_list.nv_length <= nv_count ? nv_list:nv_list.nv_slice(0,nv_count))};function nv_numberToPersent(nv_num){var nv_persent = nv_num * 100;if (nv_num <= 1){return(nv_persent.nv_toString() + '%')};return(nv_num.nv_toString() + '%')};nv_module.nv_exports = ({nv_numberWithW:nv_numberWithW,nv_formatDate:nv_formatDate,nv_numberWithWan:nv_numberWithWan,nv_getInteger:nv_getInteger,nv_getDecimal:nv_getDecimal,nv_getNumber:nv_getNumber,nv_isPrice:nv_isPrice,nv_getHoursInSecond:nv_getHoursInSecond,nv_getMinutesInSecond:nv_getMinutesInSecond,nv_getSecondsInSecond:nv_getSecondsInSecond,nv_formatSecond:nv_formatSecond,nv_formatDateByTpl:nv_formatDateByTpl,nv_sliceArray:nv_sliceArray,nv_numberToPersent:nv_numberToPersent,});return nv_module.nv_exports;}

var x=['./pages/jd_live/components/channel/index.skeleton.wxml','liveCardTpl.wxml','./pages/jd_live/components/channel/liveCardTpl.wxml','./pages/jd_live/components/liveRoom/liveRoomTpl.wxml','./pages/jd_live/components/shopBag/product/content/compTpl.wxml','./pages/jd_live/pages/search/wrapperTpl.wxml'];d_[x[0]]={}
d_[x[0]]["skeleton"]=function(e,s,r,gg){
var z=gz$gwx83_1()
var b=x[0]+':skeleton'
r.wxVkey=b
gg.f=$gdc(f_["./pages/jd_live/components/channel/index.skeleton.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],2,4)
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var oD=_v()
_(xC,oD)
var fE=_oz(z,2,e,s,gg)
var cF=_gd(x[0],fE,e_,d_)
if(cF){
var hG={}
var cur_globalf=gg.f
oD.wxXCkey=3
cF(hG,hG,oD,gg)
gg.f=cur_globalf
}
else _w(fE,x[0],16,18)
var oH=_v()
_(xC,oH)
var cI=_oz(z,3,e,s,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK={}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],17,18)
var aL=_v()
_(xC,aL)
var tM=_oz(z,4,e,s,gg)
var eN=_gd(x[0],tM,e_,d_)
if(eN){
var bO={}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[0],18,18)
var oP=_v()
_(xC,oP)
var xQ=_oz(z,5,e,s,gg)
var oR=_gd(x[0],xQ,e_,d_)
if(oR){
var fS={}
var cur_globalf=gg.f
oP.wxXCkey=3
oR(fS,fS,oP,gg)
gg.f=cur_globalf
}
else _w(xQ,x[0],19,18)
var cT=_v()
_(xC,cT)
var hU=_oz(z,6,e,s,gg)
var oV=_gd(x[0],hU,e_,d_)
if(oV){
var cW={}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[0],20,18)
_(r,xC)
oB.pop()
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx83_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["liveRoomCard"]=function(e,s,r,gg){
var z=gz$gwx83_2()
var b=x[2]+':liveRoomCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/jd_live/components/channel/liveCardTpl.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx83_2()
return r
}
e_[x[2]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["LiveRoom"]=function(e,s,r,gg){
var z=gz$gwx83_3()
var b=x[3]+':LiveRoom'
r.wxVkey=b
gg.f=$gdc(f_["./pages/jd_live/components/liveRoom/liveRoomTpl.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'error',['errMsg',3,'showReload',1],[],e,s,gg)
_(xC,oD)
}
else if(_oz(z,5,e,s,gg)){xC.wxVkey=2
var fE=_mz(z,'live',['bind:changepullflow',6,'bind:updateshareinfo',1,'bindreload',2,'liveId',3,'poster',4,'pullFlow',5,'show',6,'sku',7],[],e,s,gg)
_(xC,fE)
}
else if(_oz(z,14,e,s,gg)){xC.wxVkey=3
var cF=_mz(z,'replay',['bind:updateshareinfo',15,'liveId',1,'poster',2,'pullFlow',3,'show',4],[],e,s,gg)
_(xC,cF)
}
else if(_oz(z,20,e,s,gg)){xC.wxVkey=4
var hG=_mz(z,'notice',['bind:updateshareinfo',21,'bindreload',1,'liveId',2,'pullFlow',3,'show',4,'sku',5],[],e,s,gg)
_(xC,hG)
}
else if(_oz(z,27,e,s,gg)){xC.wxVkey=5
var oH=_mz(z,'closed',['bind:updateshareinfo',28,'liveId',1,'pullFlow',2,'show',3],[],e,s,gg)
_(xC,oH)
}
else{xC.wxVkey=6
var cI=_mz(z,'error',['bindreload',32,'errMsg',1,'liveRoomKey',2],[],e,s,gg)
_(xC,cI)
}
xC.wxXCkey=1
xC.wxXCkey=3
xC.wxXCkey=3
xC.wxXCkey=3
xC.wxXCkey=3
xC.wxXCkey=3
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx83_3()
return r
}
e_[x[3]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["activity"]=function(e,s,r,gg){
var z=gz$gwx83_4()
var b=x[4]+':activity'
r.wxVkey=b
gg.f=$gdc(f_["./pages/jd_live/components/shopBag/product/content/compTpl.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["benefitTag"]=function(e,s,r,gg){
var z=gz$gwx83_4()
var b=x[4]+':benefitTag'
r.wxVkey=b
gg.f=$gdc(f_["./pages/jd_live/components/shopBag/product/content/compTpl.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,3,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,4,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
if(_oz(z,5,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["price"]=function(e,s,r,gg){
var z=gz$gwx83_4()
var b=x[4]+':price'
r.wxVkey=b
gg.f=$gdc(f_["./pages/jd_live/components/shopBag/product/content/compTpl.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',7,e,s,gg)
var oD=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',10,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,11,e,s,gg)){hG.wxVkey=1
var oH=_v()
_(hG,oH)
if(_oz(z,12,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
}
else{hG.wxVkey=2
}
hG.wxXCkey=1
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,13,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,14,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["btn-area"]=function(e,s,r,gg){
var z=gz$gwx83_4()
var b=x[4]+':btn-area'
r.wxVkey=b
gg.f=$gdc(f_["./pages/jd_live/components/shopBag/product/content/compTpl.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,16,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx83_4()
return r
}
e_[x[4]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["Wrapper"]=function(e,s,r,gg){
var z=gz$gwx83_5()
var b=x[5]+':Wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/jd_live/pages/search/wrapperTpl.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var xC=_mz(z,'view',['bind:exposure',1,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_n('view')
var lK=_v()
_(oJ,lK)
if(_oz(z,6,hG,cF,gg)){lK.wxVkey=1
var aL=_mz(z,'live-room-card',['entity',7,'idx',1,'keyword',2,'mtest',3],[],hG,cF,gg)
_(lK,aL)
}
else{lK.wxVkey=2
var tM=_mz(z,'sku-card',['entity',11,'idx',1,'keyword',2,'mtest',3],[],hG,cF,gg)
_(lK,tM)
}
lK.wxXCkey=1
lK.wxXCkey=3
lK.wxXCkey=3
_(oH,oJ)
return oH
}
oD.wxXCkey=4
_2z(z,4,fE,e,s,gg,oD,'item','firstIndex','key')
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
if(_oz(z,18,xQ,oP,gg)){cT.wxVkey=1
var hU=_mz(z,'live-room-card',['entity',19,'idx',1,'keyword',2,'mtest',3],[],xQ,oP,gg)
_(cT,hU)
}
else{cT.wxVkey=2
var oV=_mz(z,'sku-card',['entity',23,'idx',1,'keyword',2,'mtest',3],[],xQ,oP,gg)
_(cT,oV)
}
cT.wxXCkey=1
cT.wxXCkey=3
cT.wxXCkey=3
return oR
}
eN.wxXCkey=4
_2z(z,16,bO,e,s,gg,eN,'item','secondIndex','key')
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,27,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx83_5()
return r
}
e_[x[5]]={f:m4,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/index.skeleton.wxml'] = [$gwx83, './pages/jd_live/components/channel/index.skeleton.wxml'];else __wxAppCode__['pages/jd_live/components/channel/index.skeleton.wxml'] = $gwx83( './pages/jd_live/components/channel/index.skeleton.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/liveCardTpl.wxml'] = [$gwx83, './pages/jd_live/components/channel/liveCardTpl.wxml'];else __wxAppCode__['pages/jd_live/components/channel/liveCardTpl.wxml'] = $gwx83( './pages/jd_live/components/channel/liveCardTpl.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/liveRoomTpl.wxml'] = [$gwx83, './pages/jd_live/components/liveRoom/liveRoomTpl.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/liveRoomTpl.wxml'] = $gwx83( './pages/jd_live/components/liveRoom/liveRoomTpl.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/shopBag/product/content/compTpl.wxml'] = [$gwx83, './pages/jd_live/components/shopBag/product/content/compTpl.wxml'];else __wxAppCode__['pages/jd_live/components/shopBag/product/content/compTpl.wxml'] = $gwx83( './pages/jd_live/components/shopBag/product/content/compTpl.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/pages/search/wrapperTpl.wxml'] = [$gwx83, './pages/jd_live/pages/search/wrapperTpl.wxml'];else __wxAppCode__['pages/jd_live/pages/search/wrapperTpl.wxml'] = $gwx83( './pages/jd_live/pages/search/wrapperTpl.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/api/common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(){if(!d){var t=wx.getAccountInfoSync().miniProgram.envVersion;d="develop"===t?"https://beta-api.m.jd.com/client.action":"https://api.m.jd.com/client.action"}return d}Object.defineProperty(exports,"__esModule",{value:!0}),exports.SERVER_ERROR_CODE=exports.SUCCESS_CODE=exports.JG_APP_ID=void 0;var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(t[i]=o[i])}return t};exports.verify=function(e){return(0,o.default)({method:"post",url:t(),data:{appid:r,functionId:"liveauth",body:JSON.stringify(e),t:n.LiveDate.now()},header:{"content-type":"application/x-www-form-urlencoded"},eidReport:!0})},exports.getImmedeatePlayToM=function(e){return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"getImmediatePlayToM",body:e,t:n.LiveDate.now()}})},exports.liveDetailToM=function(e){var a=(0,i.getRegionId)();return(0,o.default)({method:"get",url:t(),verifyCode:"47773",data:{appid:r,functionId:"liveDetailToM",area:a,body:e,t:n.LiveDate.now()}}).then(function(t){var e=t.data;return e&&e.timestamp&&n.LiveDate.updateServerTime(e.timestamp),t})},exports.liveCartDetailToM=function(d){var u=(0,i.getAddress)(),p={lat:"",lng:""};return u&&(p.lat=(0,i.encrypt)(u.latitude,a.LocationEncryptOptions),p.lng=(0,i.encrypt)(u.longitude,a.LocationEncryptOptions)),(0,o.default)({method:"get",url:t(),verifyCode:"9a0f8",data:{appid:r,functionId:"liveCartDetailToXCX",area:u.areaId,body:e({},d,p),t:n.LiveDate.now()}})},exports.liveShoppingBasketCouponWithEidToM=function(e){return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"liveShoppingBasketCouponToM",body:e,t:n.LiveDate.now()},eidReport:!0})},exports.liveListWithTabToM=function(a){var d=(0,i.getRegionId)();return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"liveListWithTabToM",t:n.LiveDate.now(),area:d,body:e({},a,{appId:r})}})},exports.liveRecommendListToM=function(e){return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"liveRecommendListToM",t:n.LiveDate.now(),body:e}})},exports.livePlayBackToM=function(e){return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"livePlayBackToM",t:n.LiveDate.now(),body:e}})},exports.followAuthorToM=function(e){return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"followAuthorToM",t:n.LiveDate.now(),body:e}})},exports.getLiveSearchHotWordToM=function(){return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"liveSearchHotWordToM",t:n.LiveDate.now()}})},exports.getAssociationalWordToM=function(e){return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"liveSearchAssociationalWordToM",t:n.LiveDate.now(),body:e}})},exports.getLiveSearchToM=function(e){return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"liveSearchToM",t:n.LiveDate.now(),body:e}})},exports.liveCartPromotionToM=function(e){var a=(0,i.getRegionId)();return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"liveCartPromotionToM",area:a,body:e,t:n.LiveDate.now()}}).then(function(t){var e=t.data;return e&&e.timestamp&&n.LiveDate.updateServerTime(e.timestamp),t})},exports.liveAnchorPromotionSkuListToM=function(e){return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"liveAnchorPromotionSkuListToM",body:e,t:n.LiveDate.now()}})},exports.ReserveExplainToM=function(e){return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"reserveExplainToM",body:e,t:n.LiveDate.now()}})},exports.askForExplanationV1020=function(e){return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"askForExplanationV1020",body:e,t:n.LiveDate.now()}})},exports.checkLogin=function(){return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"miniBaseSvr_verifyLogin",body:JSON.stringify({source:"live"}),t:n.LiveDate.now()},header:{"content-type":"application/x-www-form-urlencoded"}})},exports.msgFilterWithEidToM=function(i){return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"msgFilterToM",t:n.LiveDate.now(),body:e({},i,{type:"viewer_send_message"})},eidReport:!0})},exports.subscribeReport=function(e){var i=e.liveId,a=e.type;return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"live_subscribe_report",t:n.LiveDate.now(),body:{liveId:i,type:a}}})},exports.subscribeCheck=function(e){return(0,o.default)({method:"get",url:t(),data:{appid:r,functionId:"live_subscribe_show",t:n.LiveDate.now(),body:{liveId:e}}})};var o=function(t){return t&&t.__esModule?t:{default:t}}(require("../utils/request")),i=require("../utils/common"),n=require("../utils/util"),a=require("../config/global"),r=exports.JG_APP_ID="hot_channel",d=(exports.SUCCESS_CODE=0,exports.SERVER_ERROR_CODE=-1,void 0);
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/api/common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/behaviors/exposureBP.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.exposureBP=function(e,t){return Behavior({lifetimes:{ready:function(){var r=this;this._observer=this.createIntersectionObserver({observeAll:!0,thresholds:[.5,.9]}).relativeToViewport({top:50,bottom:50}).observe(e,function(e){return"function"==typeof t?t(e):r[t](e)})},detached:function(){this._observer&&this._observer.disconnect()}}})};exports.exposureBPAfterAction=Behavior({methods:{createExposureBP:function(e,t){var r=this;this._observer=this.createIntersectionObserver({observeAll:!0,thresholds:[.5,.9]}).relativeToViewport({top:50,bottom:50}).observe(e,function(e){return"function"==typeof t?t(e):r[t](e)})}},lifetimes:{detached:function(){this._observer&&this._observer.disconnect()}}});
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/behaviors/exposureBP.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/behaviors/pv.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.componentPV=function(t,n){return Behavior({lifetimes:{detached:function(){e.default.pageUnload()}},pageLifetimes:{show:function(){var i="";"function"==typeof this[n]&&(i=this[n]()),e.default.pv({pageId:t,pparam:i})},hide:function(){e.default.pageUnload()}}})};var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../utils/mping"));
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/behaviors/pv.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/components/common/player/player-behavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(t[o]=i[o])}return t},e=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e.default=t,e}(require("../../../../../common/localStorage"));exports.default=Behavior({behaviors:[],properties:{src:{type:String,value:""},fillMode:{type:String,value:"fill"},objectFit:{type:String,value:"cover"},safeArea:{type:Object,value:{top:0,bottom:0}},autoPlay:{type:Boolean,value:!1},poster:{type:String,value:""},showMini:{type:Boolean,value:!1}},data:{canPlay:!1,waiting:!1,_videoWidth:1920,_videoHeight:1080,_contairWidth:0,_contairHeight:0,videoHeight:"0px"},methods:{getContairSize:function(){var t=this.properties.safeArea.top,e=void 0===t?0:t,i=wx.getSystemInfoSync();i&&this.setData({_contairWidth:i.safeArea.width,_contairHeight:i.safeArea.height-e})},changeVideoHeight:function(){var t=this.data,e=t._contairWidth,i=t._contairHeight,o=t._videoHeight,n=t._videoWidth,a=o/n*e||0;this.setData({videoHeight:(a>i?i:a)+"px"}),this.updateMiniInfo({screen:n>o?"1":"0"})},play:function(){this.context&&this.context.play()},pause:function(){this.context&&this.context.stop()},attachContextToApp:function(){var t=getApp();t.playerContext=this.context,console.log("PLAYER in PIP",t.playerContext)},removeContextToApp:function(){var t=getApp();t.playerContext=null,console.log("PLAYER quit PIP",t.playerContext)},updateMiniInfo:function(i){this.miniInfo&&(this.miniInfo=t({},this.miniInfo,i),e.set("jd-live-mini-player-info",this.miniInfo))},removeMini:function(){e.remove("jd-live-mini-player-info")}}});
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/components/common/player/player-behavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/components/liveRoom/live-behavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(e[a]=i[a])}return e},i=require("../../api/common"),a=require("../../utils/common"),s=require("../../utils/webSocket"),r=e(require("../../emitter/index")),o=e(require("../../utils/jumpUtils")),n=require("../../utils/util");exports.default=Behavior({behaviors:[],properties:{pullFlow:{type:Object,value:{}},liveId:{type:String,value:""},show:{type:Boolean,value:!0}},data:{live:{},viewer:0,thumbUpNum:0,showError:!1,errMsg:"",showMini:!0},lifetimes:{ready:function(){this.liveDetailToMini(),this.changeShowMini=this.changeShowMini.bind(this),r.default.on("changeShowMini",this.changeShowMini)},detached:function(){this.$clearInterval(this.historyInterval),this.$clearInterval(this.historyChatInterval),r.default.off("changeShowMini",this.changeShowMini)}},pageLifetimes:{show:function(){r.default.trigger("changeShowMini",!0)}},methods:{liveDetailToMini:function(){var e=this,t=void 0,a=void 0,s=this.properties,r=s.pullFlow,o=s.liveId,n=s.sku,h=r.status;(0,i.liveDetailToM)({liveId:o,sku:n}).then(function(s){var r=s.code,n=s.subCode,l=s.data;r===i.SUCCESS_CODE&&n===i.SUCCESS_CODE&&l&&(t=l.pin,a=l.nickName,e.setData({live:l})),!e.properties.show||1!==h&&10!==h||(e.connectWebSocket({liveId:o,pin:t,nickName:a}),e.echoHistoryChat())})},connectWebSocket:function(e){var t=this,i=e.liveId,r=e.pin,o=e.nickName;this.ws=(0,s.createWebSocket)({liveId:i,pin:r}),0===this.ws.msgHandlers.length&&this.ws.addListener(function(e){t.msgHandler(e)}),this.ws.changeHandlerSwitch(!0),this.ws.sendMsg((0,a.getChatGroupUpData)({type:"join_live_broadcast",nickName:o,groupid:i,pin:r}))},msgHandler:function(e){if(e.from.secretPin!==this.ws.secretPin)if(e.body.needAck&&this.ws.sendMsg((0,a.getBaseUpData)({type:"vip_msg_ack",downTs:e.body.ts,upTs:n.LiveDate.serverNow(),groupid:this.data.live.liveId,pin:this.data.live.pin,id:e.id})),"get_statistics_result"!==e.type)switch(e.body.type){case"new_anchor_cart_number":this.setData({"live.newSkuNum":e.body.number});break;case"anchor_send_notice":this.setData({"live.slogan":e.body.content});break;case"clean_chat_view":this.setData({"live.cleanChatView":"on"===e.body.switch});break;case"suspend_live_broadcast":this.triggerEvent("changepullflow",t({},this.properties.pullFlow,{status:10}));break;case"resume_live_broadcast":this.triggerEvent("changepullflow",t({},this.properties.pullFlow,{status:1}));break;case"stop_live_broadcast":this.triggerEvent("changepullflow",t({},this.properties.pullFlow,{status:2})),this.setData({"live.status":2});break;case"anchor_new_popup_product":"anchor_new_popup_product_V12010"==e.body.bType&&this.displayPopCard(e.body.data);break;case"anchor_new_explain_product_over":this.hiddenPopCard(e.body.data);break;case"jdlive_platform_top_remind":this.displayNoticeRemind(e.body.data);break;default:this.setData({chat:e})}else this.setData({viewer:e.body.total_viwer,thumbUpNum:e.body.thumbs_up_num})},echoHistoryChat:function(){var e=this;if(!this.echo){var i=this.properties.pullFlow.status,a=this.data.live.historyChat,s=void 0===a?[]:a,r=s.length;if((1===i||10===i)&&s&&r>0){var o=0;this.historyInterval=this.$setInterval(function(){var i="";"4"===s[o].type?i="viewer_send_message":"9"===s[o].type&&(i="anchor_send_message");var a={from:{pin:s[o].pin},body:t({},s[o],{type:i,content:s[o].msg})};e.setData({chat:a}),(o+=1)===r&&(e.$clearInterval(e.historyInterval),e.echo=!0)},200),this.$clearInterval(this.historyChatInterval)}}},getShareInfo:function(){var e=this.data.live,t=void 0;t=e.liveId?(0,a.setShareInfo)({path:o.default.getUrl("liveroom",e),image:e.indexImage,status:e.status,title:e.title,author:e.author.name}):(0,a.setShareInfo)({type:"error"}),this.triggerEvent("updateshareinfo",t)},changeShowMini:function(e){this.setData({showMini:e})}}});
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/components/liveRoom/live-behavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/components/search/historyCache.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../../../common/localStorage")),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../emitter/index")),r="jd-live-history_word_cache";exports.default={add:function(n){var c=e.getSync(r)||[];if(c.includes(n)){var i=c.indexOf(n);c.splice(i,1)}c.length>9&&c.splice(9),c.unshift(n),e.setSync(r,c),t.default.trigger("history_cache_update")},clear:function(){wx.removeStorageSync(r),t.default.trigger("history_cache_update")},remove:function(t){var n=e.getSync(r)||[];n.splice(t,1),e.setSync(r,n)},get:function(){return e.getSync(r)||[]}};
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/components/search/historyCache.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/config/default.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default={channelIsTab:!1,functionSwitch:{noticeRemind:!0,exclusivePrice:!1,reserveExplain:!1},url:{index:"/pages/index/index",h5:"/pages/login/wv-common/wv-common?h5_url={{encode:page}}",shop:"/pages/demo/index",cart:"/pages/cart/cart/cart",unionProxy:"/pages/union/proxy/proxy?spreadUrl={{encode:jump}}&isTrade={{isTrade}}&tradeUrl={{encode:tradeUrl}}",trade:"/pages/trade/trade?wareId={{product.sku}}&wareNum=1&isGlobalPayment={{isGlobalPayment}}&skuSource={{product.skuSource}}&sourceType=2&accessor=2&roomId={{product.roomId}}",channel:"/pages/jd_live/pages/channel/index",liveroom:"/pages/jd_live/pages/liveRoom/index?liveId={{liveId}}&blurredImg={{encode:blurredImg}}&sku={{sku}}",explain:"/pages/jd_live/pages/explain/index?liveId={{liveId}}&sku={{sku}}&inner={{inner}}",search:"/pages/jd_live/pages/search/index"},bubbleList:["https://img12.360buyimg.com/livecms/jfs/t1/131595/30/39165/4172/647ffb5eF244c9809/61a31a8d9d0ff4ad.png","https://img12.360buyimg.com/livecms/jfs/t1/133911/24/34270/4356/647ffb5eF799f4266/c9cae4bcc0453a13.png","https://img12.360buyimg.com/livecms/jfs/t1/6350/14/20028/4764/647ffb5eF342b4013/95129df616e5f680.png","https://img12.360buyimg.com/livecms/jfs/t1/120545/21/35509/14676/647ffb5eFf77a3aca/fb8853215e6ee813.png","https://img12.360buyimg.com/livecms/jfs/t1/133991/6/34897/2880/647ffb5eF8900d198/1475ffd1ac27c5d5.png","https://img12.360buyimg.com/livecms/jfs/t1/221980/33/28916/7442/647ffb5eF8438a8b4/de412b292aae7393.png"],shareInfo:{channel:{title:"当红主播看不停，明星直播抢先看！一起边玩边看～",imageUrl:"https://privatedomain.storage.jd.com/prod/miniprogram/assets/channel-share_5190e656.png",path:"{{path}}"},notice:{title:"来京东直播看【{{title}}】马上开始直播，邀请你速来看看",imageUrl:"{{image}}",path:"{{path}}"},live:{title:"来京东直播看【{{title}}】正在直播，邀请你速来看看",imageUrl:"{{image}}",path:"{{path}}"},close:{title:"来京东直播看【{{title}}】正在直播，邀请你速来看看",imageUrl:"{{image}}",path:"{{path}}"},replay:{title:"来京东直播看【{{title}}】直播好精彩，邀请你速来看看",imageUrl:"{{image}}",path:"{{path}}"},error:{title:"直播好精彩，邀请你速来看看",imageUrl:"https://privatedomain.storage.jd.com/prod/miniprogram/assets/channel-share_5190e656.png",path:"{{path}}"}},loginType:"union",logPluginName:""};
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/config/default.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/config/global.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.websocketConfig={appId:"jd.mall",secretKey:"RYm2dMPMWD9AxYFk",pyl:"0102030405060708"},exports.LocationEncryptOptions={key:"u9nNLma0+ZSdHBpX",noPadding:!0,urlSafe:!0},exports.SKU_TYPE_BLOCK={type_11:{name:"拼购商品",allowJump:!1},type_14:{name:"到家商品",allowJump:!0},type_25:{name:"专享价商品",allowJump:!0},type_27:{name:"拍卖商品",allowJump:!1}};
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/config/global.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/emitter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0});var t=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}(),n=function(){function n(){e(this,n),this.eventMap=new Map}return t(n,[{key:"on",value:function(e,t,n){if(this.eventMap.has(e)){var r=this.eventMap.get(e);r.some(function(e){return e===t})||r.push(t)}else this.eventMap.set(e,[t])}},{key:"off",value:function(e,t){if(this.eventMap.has(e)){var n=this.eventMap.get(e),r=n.findIndex(function(e){return e===t});r>-1&&n.splice(r,1)}}},{key:"trigger",value:function(e,t){console.log("trigger",e),this.eventMap.has(e)&&this.eventMap.get(e).forEach(function(n){console.log("trigger,",e,this),n(t)})}}]),n}();exports.default=new n;
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/emitter/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/self_npm/@jd/mp-recycle-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};module.exports=function(t){function r(e){if(o[e])return o[e].exports;var i=o[e]={i:e,l:!1,exports:{}};return t[e].call(i.exports,i,i.exports,r),i.l=!0,i.exports}var o={};return r.m=t,r.c=o,r.d=function(e,t,o){r.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:o})},r.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},r.t=function(t,o){if(1&o&&(t=r(t)),8&o)return t;if(4&o&&"object"===(void 0===t?"undefined":e(t))&&t&&t.__esModule)return t;var i=Object.create(null);if(r.r(i),Object.defineProperty(i,"default",{enumerable:!0,value:t}),2&o&&"string"!=typeof t)for(var n in t)r.d(i,n,function(e){return t[e]}.bind(null,n));return i},r.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return r.d(t,"a",t),t},r.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},r.p="",r(r.s=2)}([function(e,t,r){var o=!1,i=void 0,n=void 0;!function(){var e=wx.getSystemInfoSync();o="ios"===e.platform;var t=e.screenWidth||375,r=e.pixelRatio||2;t===i&&r===n||(i=t,n=r)}();var h=function(e){return 0===e?0:(e=e/750*i,0===(e=Math.floor(e+1e-4))?1!==n&&o?.5:1:e)},a=/([+-]?\d+(?:\.\d+)?)rpx/gi;e.exports={transformRpx:function(e,t){if("string"!=typeof e)return e;var r=a;return e.replace(r,function(e,r){return h(Number(r))+(t?"px":"")})}}},function(e,t,r){e.exports={}},function(e,t,r){var o=r(3);e.exports=function(e){return new o(e)}},function(t,r,o){function i(e){var t=this,r=e.id,o=e.dataKey,i=e.page,n=e.itemSize,h=e.useInPage,a=e.placeholderClass,s=e.root;if(!(r&&o&&i&&n))throw new Error("parameter id, dataKey, page, itemSize is required");if("function"!=typeof n&&"object"!==(void 0===n?"undefined":l(n)))throw new Error("parameter itemSize must be function or object with key width and height");if(!("object"!==(void 0===n?"undefined":l(n))||n.width&&n.height||n.props&&n.queryClass&&n.dataKey))throw new Error("parameter itemSize must be function or object with key width and height");if(this.id=r,this.dataKey=o,this.page=i,this.root=s,this.placeholderClass=a,i._recycleViewportChange=u,this.comp=i.selectComponent("#"+r),this.itemSize=n,this.itemSizeOpt=n,this.useInPage=h||!1,this.comp&&(this.comp.context=this,this.comp.setPage(i),this.comp.setUseInPage(this.useInPage)),this.useInPage&&!this.root)throw new Error("parameter root is required when useInPage is true");this.useInPage&&(this.oldPageScroll=this.root.onPageScroll,this.root.onPageScroll=function(e){t.comp&&t.comp._scrollViewDidScroll({detail:{scrollLeft:0,scrollTop:e.scrollTop}}),t.oldPageScroll.apply(t.root,[e])},this.oldReachBottom=this.root.onReachBottom,this.root.onReachBottom=function(e){t.comp&&t.comp.triggerEvent("scrolltolower",{}),t.oldReachBottom.apply(t.root,[e])},this.oldPullDownRefresh=this.root.onPullDownRefresh,this.root.onPullDownRefresh=function(e){t.comp&&t.comp.triggerEvent("scrolltoupper",{}),t.oldPullDownRefresh.apply(t.root,[e])})}function n(e,t){if(!t)return e;if(void 0!==e[t])return e[t];for(var r=t.split("."),o=0;o<r.length;o++)if(void 0===(e=e[r[o]])||"object"===(void 0===e?"undefined":l(e))&&!e)return;return e}function h(e,t){"[object Array]"!==Object.prototype.toString.call(t)&&(t=[t]);for(var r={},o=0;o<t.length;o++)r[t[o]]=n(e,t[o]);return r}function a(e){return"[object Array]"===Object.prototype.toString.call(e)}function s(e,t){if((void 0===e?"undefined":l(e))!==(void 0===t?"undefined":l(t)))return!1;if(a(e)&&a(t)){if(e.length!==t.length)return!1;for(var r=0;r<e.length;r++)if(e[r]!==t[r])return!1;return!0}return e===t}function c(e,t,r){a(r)||(r=[r]);for(var o=0;o<r.length;o++)if(!s(n(e,r[o]),n(t,r[o])))return!1;return!0}var l="function"==typeof Symbol&&"symbol"===e(Symbol.iterator)?function(t){return void 0===t?"undefined":e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":void 0===t?"undefined":e(t)},p=o(1),u=o(4),f=o(0);i.prototype.checkComp=function(){if(!this.comp){if(this.comp=this.page.selectComponent("#"+this.id),!this.comp)throw new Error("the recycle-view correspond to this context is detached, pls create another RecycleContext");this.comp.setUseInPage(this.useInPage),this.comp.context=this,this.comp.setPage(this.page)}},i.prototype.appendList=function(e,t){this.checkComp();var r=this.id,o=this.dataKey;return p[r]?(p[r].dataKey=o,p[r].list=p[r].list.concat(e)):p[r]={key:o,id:r,list:e,sizeMap:{},sizeArray:[]},this._forceRerender(r,t),this},i.prototype._forceRerender=function(e,t){function r(){if(n&&h){for(var e=[],t=0;t<a;t++)e.push({left:n[t].left-h.left,top:n[t].top-h.top,width:n[t].width,height:n[t].height});i.comp.setPlaceholderImage(e,{width:h.width,height:h.height})}}function o(){if(t&&t(),i.autoCalculateSize&&i.placeholderClass){var e=[];i.placeholderClass.forEach(function(t){e.push("."+i.itemSizeOpt.queryClass+" ."+t)}),a=e.length,wx.createSelectorQuery().selectAll(e.join(",")).boundingClientRect(function(e){e.length<a||(n=e,r())}).exec(),wx.createSelectorQuery().select("."+i.itemSizeOpt.queryClass).boundingClientRect(function(e){h=e,r()}).exec()}}this.isDataReady=!0;var i=this,n=null,h=null,a=0;if("[object Object]"!==Object.prototype.toString.call(this.itemSizeOpt)||!this.itemSizeOpt||this.itemSizeOpt.width){var s=this._recalculateSize(p[e].list);p[e].sizeMap=s.map,p[e].sizeArray=s.array,this.comp.forceUpdate(t)}else this._recalculateSizeByProp(p[e].list,function(t){p[e].sizeMap=t.map,p[e].sizeArray=t.array,i.comp.forceUpdate(o)})},i.prototype._recalculateSizeByProp=function(e,t){function r(e,t){var r=l[t];if(!r)throw console.error("[recycle-view] auto calculate size array error, no map size found",e,t,l),new Error("[recycle-view] auto calculate size array error, no map size found");var o=n[r.sizeIndex];if(!o)throw console.log("[recycle-view] auto calculate size array error, no size found",e,t,r,n),new Error("[recycle-view] auto calculate size array error, no size found");return{width:o.width,height:o.height}}function o(o){o.forEach(function(e,t){var r=s[t];n[r].width=e.width,n[r].height=e.height}),m.itemSize=r;var h=m._recalculateSize(e);i.cacheKey&&wx.setStorageSync(i.cacheKey,n),t&&t(h)}var i=this.itemSizeOpt,n=this.propValueMap||[],a=[],s=[];i.cacheKey&&(n=wx.getStorageSync(i.cacheKey)||[]),this.autoCalculateSize=!0;for(var l=[],p=0;p<e.length;p++){var u=n.length;if(n.length){for(var f=!1,d=0;d<n.length;d++)if(c(n[d],e[p],i.props)){u=d,f=!0;break}if(!f){var g=h(e[p],i.props);g.__index__=p,n.push(g),a.push(e[p]),s.push(u)}l.push({index:p,sizeIndex:u})}else{var y=h(e[p],i.props);y.__index__=p,n.push(y),a.push(e[p]),s.push(u),l.push({index:p,sizeIndex:u})}}this.propValueMap=n,n.length>10&&console.warn("[recycle-view] get itemSize count exceed maximum of 10, now got",n);var m=this;if(a.length){var v={};v[i.dataKey]=a,this.page.setData(v,function(){wx.createSelectorQuery().selectAll("."+i.queryClass).boundingClientRect(function(e){o(e)}).exec()})}else{m.itemSize=r;var w=m._recalculateSize(e);t&&t(w)}},i.prototype._recalculateSize=function(e){for(var t={},r=this.itemSize,o="function"==typeof r,i=this.comp,n=i.data,h=0,a=0,s=0,c=0,l=[],p=e.length,u=0;u<p;u++){e[u].__index__=u;var f={};if(f=o?r&&r.call(this,e[u],u):{width:r.width,height:r.height},f=Object.assign({},f),l.push(f),h+f.width>n.width){if(c=0,h=f.width,l.length>=2?a+=l[l.length-2].height||0:a+=f.height,a>=200*(s+1)){var d=u-1,g=s;s+=parseInt((a-200*s)/200,10);for(var y=g;y<s;y++){var m=y+"."+c;t[m]||(t[m]=[]),t[m].push(d)}}if(0===u)f.beforeHeight=0;else{var v=l[l.length-2];f.beforeHeight=v.beforeHeight+v.height}}else h>=200*(c+1)&&c++,h+=f.width,f.beforeHeight=0===u?0:l[l.length-2].beforeHeight;var w=s+"."+c;if(t[w]||(t[w]=[]),t[w].push(u),p-1===u&&f.height>200){var S=s;a+=f.height,s+=parseInt((a-200*s)/200,10);for(var b=S;b<=s;b++){var x=b+"."+c;t[x]||(t[x]=[]),t[x].push(u)}}}var z={array:l,map:t,totalHeight:l.length?l[l.length-1].beforeHeight+l[l.length-1].height:0};return i.setItemSize(z),z},i.prototype.deleteList=function(e,t,r){this.checkComp();var o=this.id;return p[o]?(p[o].list.splice(e,t),this._forceRerender(o,r),this):this},i.prototype.updateList=function(e,t,r){this.checkComp();var o=this.id;if(!p[o])return this;for(var i=p[o].list.length,n=0;n<t.length&&e<i;n++)p[o].list[e++]=t[n];return this._forceRerender(o,r),this},i.prototype.update=i.prototype.updateList,i.prototype.splice=function(e,t,r,o){this.checkComp();var i=this.id,n=this.dataKey;if("object"===(void 0===e?"undefined":l(e))&&e.length&&(o=t,r=e),"function"==typeof r&&(o=r,r=[]),p[i]){p[i].dataKey=n;var h=p[i].list;r&&r.length?h.splice.apply(h,[e,t].concat(r)):h.splice(e,t)}else p[i]={key:n,id:i,list:r||[],sizeMap:{},sizeArray:[]};return this._forceRerender(i,o),this},i.prototype.append=i.prototype.appendList,i.prototype.destroy=function(){return this.useInPage&&(this.page.onPullDownRefresh=this.oldPullDownRefresh,this.page.onReachBottom=this.oldReachBottom,this.page.onPageScroll=this.oldPageScroll,this.oldPageScroll=this.oldReachBottom=this.oldPullDownRefresh=null),this.page=null,this.comp=null,p[this.id]&&delete p[this.id],this},i.prototype.forceUpdate=function(e,t){var r=this;return this.checkComp(),t?this.comp.reRender(function(){r._forceRerender(r.id,e)}):this._forceRerender(this.id,e),this},i.prototype.getBoundingClientRect=function(e){if(this.checkComp(),!p[this.id])return null;var t=p[this.id].sizeArray;if(!t||!t.length)return null;if(void 0===e){for(var r=[],o=0;o<t.length;o++)r.push({left:0,top:t[o].beforeHeight,width:t[o].width,height:t[o].height});return r}return(e=parseInt(e,10))>=t.length||e<0?null:{left:0,top:t[e].beforeHeight,width:t[e].width,height:t[e].height}},i.prototype.getScrollTop=function(){return this.checkComp(),this.comp.currentScrollTop||0},i.prototype.transformRpx=i.transformRpx=function(e,t){return"number"==typeof e&&(e+="rpx"),parseFloat(f.transformRpx(e,t))},i.prototype.getViewportItems=function(e){this.checkComp();var t=this.comp.getIndexesInViewport(e);if(t.length<=0)return[];for(var r=[],o=p[this.id].list,i=0;i<t.length;i++)r.push(o[t[i]]);return r},i.prototype.getTotalHeight=function(){return this.checkComp(),this.comp.getTotalHeight()},i.prototype.getList=function(){return p[this.id]?p[this.id].list:[]},t.exports=i},function(e,t,r){var o=r(1);e.exports=function(e,t){var r=e.detail,i=[],n=o[r.id];if(n&&n.list){var h=n.list,a=r.data,s=a.beginIndex,c=a.endIndex;if(n.pos=a,void 0===s||-1===s||void 0===c||-1===c)i=[];else{var l=-1;for(l=s;l<h.length&&l<=c;l++)l>=a.ignoreBeginIndex&&l<=a.ignoreEndIndex||i.push(h[l])}var p={};p[n.key]=i;var u=this.selectComponent("#"+r.id);p[u.data.batchKey]=!this.data.batchSetRecycleData,u._setInnerBeforeAndAfterHeight({beforeHeight:a.minTop,afterHeight:a.afterHeight}),this.setData(p,function(){"function"==typeof t&&t()})}}}]);
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/self_npm/@jd/mp-recycle-view/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/self_npm/fast-deep-equal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};module.exports=function(){var r={},e=function(e,o){if(!r[e])return require(o);if(!r[e].status){var n=r[e].m;n._exports=n._tempexports;var i=Object.getOwnPropertyDescriptor(n,"exports");i&&i.configurable&&Object.defineProperty(n,"exports",{set:function(r){"object"===(void 0===r?"undefined":t(r))&&r!==n._exports&&(n._exports.__proto__=r.__proto__,Object.keys(r).forEach(function(t){n._exports[t]=r[t]})),n._tempexports=r},get:function(){return n._tempexports}}),r[e].status=1,r[e].func(r[e].req,n,n.exports)}return r[e].m.exports};return function(t,e,o){var n={exports:{},_tempexports:{}};r[t]={status:0,func:e,req:o,m:n}}(1625455106496,function(r,e,o){var n=Array.isArray,i=Object.keys,f=Object.prototype.hasOwnProperty;e.exports=function r(e,o){if(e===o)return!0;if(e&&o&&"object"==(void 0===e?"undefined":t(e))&&"object"==(void 0===o?"undefined":t(o))){var u=n(e),p=n(o),s=void 0,c=void 0,a=void 0;if(u&&p){if((c=e.length)!=o.length)return!1;for(s=c;0!=s--;)if(!r(e[s],o[s]))return!1;return!0}if(u!=p)return!1;var y=e instanceof Date,m=o instanceof Date;if(y!=m)return!1;if(y&&m)return e.getTime()==o.getTime();var x=e instanceof RegExp,b=o instanceof RegExp;if(x!=b)return!1;if(x&&b)return e.toString()==o.toString();var v=i(e);if((c=v.length)!==i(o).length)return!1;for(s=c;0!=s--;)if(!f.call(o,v[s]))return!1;for(s=c;0!=s--;)if(a=v[s],!r(e[a],o[a]))return!1;return!0}return e!==e&&o!==o}},function(t){return e({}[t],t)}),e(1625455106496)}();
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/self_npm/fast-deep-equal/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/self_npm/miniprogram-computed/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};module.exports=function(t){function n(e){if(r[e])return r[e].exports;var o=r[e]={i:e,l:!1,exports:{}};return t[e].call(o.exports,o,o.exports,n),o.l=!0,o.exports}var r={};return n.m=t,n.c=r,n.d=function(e,t,r){n.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:r})},n.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},n.t=function(t,r){if(1&r&&(t=n(t)),8&r)return t;if(4&r&&"object"===(void 0===t?"undefined":e(t))&&t&&t.__esModule)return t;var o=Object.create(null);if(n.r(o),Object.defineProperty(o,"default",{enumerable:!0,value:t}),2&r&&"string"!=typeof t)for(var i in t)n.d(o,i,function(e){return t[e]}.bind(null,i));return o},n.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return n.d(t,"a",t),t},n.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},n.p="",n(n.s=0)}([function(e,t,n){e.exports=n(1).behavior},function(t,n,r){var o="function"==typeof Symbol&&"symbol"===e(Symbol.iterator)?function(t){return void 0===t?"undefined":e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":void 0===t?"undefined":e(t)},i=r(2)({proto:!0}),a=r(3),u=r(4),c=r(5),f=[String,Number,Boolean,Object,Array,null],d=["",0,!1,null,[],null],l=function(e,t){var n=e;return t.forEach(function(e){n="object"!==(void 0===n?"undefined":o(n))||null===n?void 0:n[e]}),n},s=function(e,t,n){for(var r=e,i=0;i<t.length-1;){var a=t[i++];"number"==typeof a?r[a]instanceof Array||(r[a]=[]):"object"===o(r[a])&&null!==r[a]||(r[a]={}),r=r[a]}r[t[i]]=n},p=function(e,t){var n={};return Object.keys(e).forEach(function(t){n[t]=e[t]}),t&&Object.keys(t).forEach(function(e){var r=null,o=t[e],i=f.indexOf(o);if(i>=0)r=d[i];else if(o.value)r=o.value;else{var a=f.indexOf(o.type);a>=0&&(r=d[a])}n[e]=r}),n};n.behavior=Behavior({lifetimes:{created:function(){this._initComputedWatchInfo()}},definitionFilter:function(e){var t=e.computed||{},n=e.watch||{},r=[];if(e.methods||(e.methods={}),e.data||(e.data={}),e.methods._initComputedWatchInfo)throw new Error("Please do not use this behavior more than once in a single component");var f=[];e.methods._initComputedWatchInfo=function(){var e=this;this._computedWatchInfo||(this._computedWatchInfo={computedRelatedPathValues:{},watchCurVal:{}},f.forEach(function(t){return t.call(e)}))};var d=[];if(Object.keys(t).forEach(function(n){var r=u.parseSingleDataPath(n).path,o=t[n],i=[],a=p(e.data,e.properties),h=o(c.create(a,i));s(e.data,r,c.unwrap(h)),f.push(function(){var e=this,t=i.map(function(t){var n=t.path;return{path:n,value:l(e.data,n)}});this._computedWatchInfo.computedRelatedPathValues[n]=t}),d.push(function(){for(var e=void 0,t=this._computedWatchInfo.computedRelatedPathValues[n],r=!1,i=0;i<t.length;i++){var a=t[i],u=a.path;if(a.value!==l(this.data,u)){r=!0;break}}if(!r)return!1;var f=[],d=o(c.create(this.data,f));return this.setData((e={},e[n]=d,e)),this._computedWatchInfo.computedRelatedPathValues[n]=f,!0})}),d.length&&r.push({fields:"**",observer:function(){var e=this;if(this._computedWatchInfo){var t=void 0;do{t=!1,d.forEach(function(n){n.call(e)&&(t=!0)})}while(t)}}}),Object.keys(n).forEach(function(e){var t=u.parseMultiDataPaths(e);f.push(function(){var n=this,r=t.map(function(e){var t=e.path,r=e.options,o=l(n.data,t);return r.deepCmp?i(o):o});this._computedWatchInfo.watchCurVal[e]=r}),r.push({fields:e,observer:function(){var r=this;if(this._computedWatchInfo){var o=this._computedWatchInfo.watchCurVal[e],u=t.map(function(e){var t=e.path,n=e.options;return{val:l(r.data,t),options:n}}),c=u.map(function(e){var t=e.val;return e.options.deepCmp?i(t):t});this._computedWatchInfo.watchCurVal[e]=c;for(var f=!1,d=0;d<c.length;d++)if(t[d].options.deepCmp?!a(o[d],c[d]):o[d]!==c[d]){f=!0;break}f&&n[e].apply(this,u.map(function(e){return e.val}))}}})}),"object"!==o(e.observers)&&(e.observers={}),e.observers instanceof Array){var h=void 0;(h=e.observers).push.apply(h,r)}else r.forEach(function(t){e.observers[t.fields]=t.observer})}})},function(e,t){e.exports=require("../rfdc/index")},function(e,t){e.exports=require("../fast-deep-equal/index")},function(e,t,n){var r=/^\s/,o=function(e,t){throw new Error('Parsing data path "'+e+'" failed at char "'+e[t]+'" (index '+t+")")},i=function(e,t){for(var n=t.index;t.index<t.length;){var r=e[t.index];{if(!/^[0-9]/.test(r))break;t.index++}}return n===t.index&&o(e,t.index),parseInt(e.slice(n,t.index),10)},a=function(e,t){var n=t.index,r=e[n];if(/^[_a-zA-Z$]/.test(r))for(t.index++;t.index<t.length;){var i=e[t.index];{if(!/^[_a-zA-Z0-9$]/.test(i))break;t.index++}}else o(e,t.index);return e.slice(n,t.index)},u=function(e,t){for(var n=[a(e,t)],r={deepCmp:!1};t.index<t.length;){var u=e[t.index];if("["===u)t.index++,n.push(i(e,t)),"]"!==e[t.index]&&o(e,t.index),t.index++;else{if("."!==u)break;if(t.index++,"*"===e[t.index]){if(t.index++,"*"===e[t.index]){t.index++,r.deepCmp=!0;break}o(e,t.index)}n.push(a(e,t))}}return{path:n,options:r}},c=function(e,t){for(;r.test(e[t.index]);)t.index++;for(var n=[u(e,t)],i=!1;t.index<t.length;){var a=e[t.index];r.test(a)?t.index++:","===a?(i=!0,t.index++):i?(i=!1,n.push(u(e,t))):o(e,t.index)}return n},f=function(e,t){t.index<t.length&&o(e,t.index)};t.parseSingleDataPath=function(e){var t={length:e.length,index:0},n=u(e,t);return f(e,t),n},t.parseMultiDataPaths=function(e){var t={length:e.length,index:0},n=c(e,t);return f(e,t),n}},function(t,n,r){var o="function"==typeof Symbol&&"symbol"===e(Symbol.iterator)?function(t){return void 0===t?"undefined":e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":void 0===t?"undefined":e(t)},i=function e(t,n,r){if("object"!==(void 0===t?"undefined":o(t))||null===t)return t;var i=t instanceof Array,a={};Object.keys(t).forEach(function(o){var i=null;a[o]={get:function(){if(!i){var a=r.concat(o);n.push({path:a,value:t[o]}),i=e(t[o],n,a)}return i},set:function(){throw new Error("Setting data is not allowed")},enumerable:!0}}),i&&(a.length={value:t.length,enumerable:!1}),a.__rawObject__={get:function(){return t},set:function(){throw new Error("Setting data is not allowed")},enumerable:!1};var u=i?Array.prototype:Object.prototype;return Object.create(u,a)};n.create=function(e,t){return i(e,t,[])},n.unwrap=function(e){return"object"!==(void 0===e?"undefined":o(e))||null===e||"object"!==o(e.__rawObject__)?e:e.__rawObject__}}]);
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/self_npm/miniprogram-computed/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/self_npm/rfdc/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};module.exports=function(){var n={},t=function(t,r){if(!n[t])return require(r);if(!n[t].status){var o=n[t].m;o._exports=o._tempexports;var i=Object.getOwnPropertyDescriptor(o,"exports");i&&i.configurable&&Object.defineProperty(o,"exports",{set:function(n){"object"===(void 0===n?"undefined":e(n))&&n!==o._exports&&(o._exports.__proto__=n.__proto__,Object.keys(n).forEach(function(e){o._exports[e]=n[e]})),o._tempexports=n},get:function(){return o._tempexports}}),n[t].status=1,n[t].func(n[t].req,o,o.exports)}return n[t].m.exports};return function(e,t,r){var o={exports:{},_tempexports:{}};n[e]={status:0,func:t,req:r,m:o}}(1625455106499,function(n,t,r){function o(n){function t(n,t){for(var r=Object.keys(n),o=new Array(r.length),u=0;u<r.length;u++){var a=r[u],c=n[a];if("object"!==(void 0===c?"undefined":e(c))||null===c)o[a]=c;else if(c instanceof Date)o[a]=new Date(c);else{var s=i.indexOf(c);o[a]=-1!==s?f[s]:t(c)}}return o}function r(n){if("object"!==(void 0===n?"undefined":e(n))||null===n)return n;if(n instanceof Date)return new Date(n);if(Array.isArray(n))return t(n,r);var o={};i.push(n),f.push(o);for(var u in n)if(!1!==Object.hasOwnProperty.call(n,u)){var a=n[u];if("object"!==(void 0===a?"undefined":e(a))||null===a)o[u]=a;else if(a instanceof Date)o[u]=new Date(a);else{var c=i.indexOf(a);o[u]=-1!==c?f[c]:r(a)}}return i.pop(),f.pop(),o}function o(n){if("object"!==(void 0===n?"undefined":e(n))||null===n)return n;if(n instanceof Date)return new Date(n);if(Array.isArray(n))return t(n,o);var r={};i.push(n),f.push(r);for(var u in n){var a=n[u];if("object"!==(void 0===a?"undefined":e(a))||null===a)r[u]=a;else if(a instanceof Date)r[u]=new Date(a);else{var c=i.indexOf(a);r[u]=-1!==c?f[c]:o(a)}}return i.pop(),f.pop(),r}var i=[],f=[];return n.proto?o:r}t.exports=function(n){function t(n,t){for(var r=Object.keys(n),o=new Array(r.length),i=0;i<r.length;i++){var f=r[i],u=n[f];"object"!==(void 0===u?"undefined":e(u))||null===u?o[f]=u:u instanceof Date?o[f]=new Date(u):o[f]=t(u)}return o}function r(n){if("object"!==(void 0===n?"undefined":e(n))||null===n)return n;if(n instanceof Date)return new Date(n);if(Array.isArray(n))return t(n,r);var o={};for(var i in n)if(!1!==Object.hasOwnProperty.call(n,i)){var f=n[i];"object"!==(void 0===f?"undefined":e(f))||null===f?o[i]=f:f instanceof Date?o[i]=new Date(f):o[i]=r(f)}return o}function i(n){if("object"!==(void 0===n?"undefined":e(n))||null===n)return n;if(n instanceof Date)return new Date(n);if(Array.isArray(n))return t(n,i);var r={};for(var o in n){var f=n[o];"object"!==(void 0===f?"undefined":e(f))||null===f?r[o]=f:f instanceof Date?r[o]=new Date(f):r[o]=i(f)}return r}return(n=n||{}).circles?o(n):n.proto?i:r}},function(e){return t({}[e],e)}),t(1625455106499)}();
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/self_npm/rfdc/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/utils/PopUpUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,p){if(!(t instanceof p))throw new TypeError("Cannot call a class as a function")}function p(){for(var t=arguments.length,p=Array(t),e=0;e<t;e++)p[e]=arguments[e];Array.call.apply(Array,[this].concat(p))}Object.defineProperty(exports,"__esModule",{value:!0});var e=function(){function t(t,p){for(var e=0;e<p.length;e++){var o=p[e];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(t,o.key,o)}}return function(p,e,o){return e&&t(p.prototype,e),o&&t(p,o),p}}();exports.PopUpItem=function p(e,o,i){t(this,p),this.type=e,this.openPopUp=o,this.closePopUp=i},exports.PopUpType={SHOPBAG:"shopBag",INPUT:"input"};p.prototype=Object.create(Array.prototype),p.prototype.constructor=p,p.prototype.pushPop=function(){for(var t=this[0],p=arguments.length,e=Array(p),o=0;o<p;o++)e[o]=arguments[o];return t||e[0].openPopUp(),this.push.apply(this,e)},p.prototype.shiftPop=function(){this[0].closePopUp();var t=this.shift.apply(this,arguments);return this.length>0&&this[0].openPopUp(),t};var o=function(){function o(){t(this,o),this.popUpList=new p}return e(o,[{key:"push",value:function(t){-1===this.popUpList.indexOf(t)&&this.popUpList.pushPop(t)}},{key:"shift",value:function(t){var p=this.popUpList[0],e=this.popUpList.indexOf(t);p&&p.type===t.type?this.popUpList.shiftPop():-1!==e&&this.popUpList.splice(e,1)}},{key:"toggle",value:function(t){this.popUpList.length>0&&t.type===this.popUpList[0].type?this.popUpList.shiftPop():this.popUpList.pushPop(t)}},{key:"isOpened",value:function(t){return!!this.popUpList[0]&&t.type===this.popUpList[0].type}}]),o}();exports.default=new o;
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/utils/PopUpUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/utils/common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function r(e,r){var t={};for(var n in e)r.indexOf(n)>=0||Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t}function t(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{noPadding:!1,urlSafe:!1},t=e.words,n=e.sigBytes,o="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"+(r.urlSafe?"-_":"+/");e.clamp();for(var i=[],a=0;a<n;a+=3)for(var u=(t[a>>>2]>>>24-a%4*8&255)<<16|(t[a+1>>>2]>>>24-(a+1)%4*8&255)<<8|t[a+2>>>2]>>>24-(a+2)%4*8&255,s=0;s<4&&a+.75*s<n;s++)i.push(o.charAt(u>>>6*(3-s)&63));if(!r.noPadding)for(;i.length%4;)i.push("=");return i.join("")}function n(){var e=getCurrentPages(),r=getCurrentPages();return e.map(function(e,t){return e||r[t]})}function o(){var e=n();return e[e.length-1]}function i(){var e=n();return(e[e.length-1]||{}).options||{}}function a(e,r){return r?a(r,e%r):e}function u(){return(0,f.getCookieAddress)()}Object.defineProperty(exports,"__esModule",{value:!0}),exports.subscribeMsgType=void 0;var s=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n])}return e},p=function(){function e(e,r){var t=[],n=!0,o=!1,i=void 0;try{for(var a,u=e[Symbol.iterator]();!(n=(a=u.next()).done)&&(t.push(a.value),!r||t.length!==r);n=!0);}catch(e){o=!0,i=e}finally{try{!n&&u.return&&u.return()}finally{if(o)throw i}}return t}return function(r,t){if(Array.isArray(r))return r;if(Symbol.iterator in Object(r))return e(r,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}();exports.encrypt=function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{key:"",iv:"",noPadding:!1,urlSafe:!1},n=g.default.enc.Utf8,o=n.parse(r.key||""),i=n.parse(r.iv||""),a=n.parse(e);return t(g.default.AES.encrypt(a,o,{iv:i,mode:g.default.mode.CBC,padding:g.default.pad.Pkcs7}).ciphertext,{noPadding:!!r.noPadding,urlSafe:!!r.urlSafe})},exports.getPagesList=n,exports.getCurrentPage=o,exports.getCurrentPagePath=function(e){var r=e;r||(r=o());var t=r,n=t.route,i=t.options,a=t.pageParams,u=i;a&&(u={},Object.keys(a).filter(function(e){return!v.includes(e)}).forEach(function(e){u[e]=a[e]}));var s=Object.entries(u).map(function(e){var r=p(e,2);return r[0]+"="+r[1]});return s.length>0?"/"+n+"?"+s.join("&"):"/"+n},exports.getOption=i,exports.getChatGroupUpData=function(e){var r=e.content,t=e.type,n=e.productId,o=e.nickName,a=e.sort,u=e.groupid,p=e.pin,d=e.plus,g=void 0===d?0:d,f=e.extraTag,l=e.skuId,v={join_live_broadcast:{body:{type:t,nickName:o,groupid:u}},viewer_send_message:{body:{type:t,content:r,nickName:o,plus:g.toString(),groupid:u,extraTag:f}},viewer_ask_explain:{body:{groupid:u,nickName:o,type:t,skuId:l,sort:a,plus:g.toString(),extraTag:f}},thumbs_up:{body:{type:t,number:1,groupid:u}},viewer_buy_product:{body:{groupid:u,product_id:n,sort:a,type:t,nickName:o,content:r}},viewer_add_product_to_cart:{body:{groupid:u,product_id:n,sort:a,type:t,nickName:o,content:r}},viewer_get_coupon:{body:{groupid:u,type:t,nickName:o,content:r}}},y=i().origin;return{aid:"dongdong",ver:"1.0.0",from:{app:"jd.live",clientType:"wx",pin:p},groupid:u,type:"chat_group_message",id:c.LiveDate.serverNow().toString(),body:s({},v[t].body,{ext:{ver:"1.1",appid:"jd.mall",entrace:y||999}})}},exports.getBaseUpData=function(e){var t=e.msgType,n=e.pin,o=r(e,["msgType","pin"]);return s({aid:"dongdong",ver:"1.0.0",from:{app:"jd.live",clientType:"wx",pin:n},type:t,id:c.LiveDate.serverNow().toString()},o)},exports.setShareInfo=function(e){var r=e.type,t=e.status,n=l[t]||r,o=d.default.getConfig("shareInfo."+n,e)||d.default.getConfig("shareInfo.error",e);return Object.keys(o).forEach(function(e){void 0===o[e]&&delete o[e]}),o},exports.getGCD=a,exports.getSmallUrl=function(e,r){var t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:r;if(!e)return"";var n=/jfs/.test(e),o=/\.gif/.test(e),i=/\/s\d+x\d+_/.test(e);if(n&&!o&&!i){for(var a=e.replace(/^.*\/jfs/,"jfs"),u=e.replace(/(^http(s?):\/\/[a-z0-9]+)|(\/jfs\/.*$)/g,""),s=0,p=0;p<e.length;p++)s+=e.charCodeAt(p);var d=s%y.length;return"https://"+y[d]+u+"/"+(r?"s"+r+"x"+t+"_":"")+a}return e},exports.getAddress=u,exports.getRegionId=function(){return(u()||{}).areaId},exports.prefixZero=function(e){return(Array(2).join(0)+e).slice(-2)},exports.isComputer=function(){var e=wx.getSystemInfoSync().platform;return"mac"===e||"windows"===e};require("../config/global");var d=e(require("./configUtils")),c=require("./util"),g=e(require("../../../common/crypto-js/crypto-js")),f=require("../../../common/address_api/address_api_v3"),l={0:"notice",1:"live",2:"close",3:"replay",10:"live"},v=["navStart","originOpts","originParams","originUrl","referer"],y=["img10","img11","img12","img13","img14","img20","img30","m"];exports.subscribeMsgType={LIVE_NOTICE:"liveNotice",RESERVE_EXPLAIN:"reserveExplain"};
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/utils/common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/utils/configUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0});var t=function(){function e(e,t){var n=[],r=!0,o=!1,i=void 0;try{for(var a,u=e[Symbol.iterator]();!(r=(a=u.next()).done)&&(n.push(a.value),!t||n.length!==t);r=!0);}catch(e){o=!0,i=e}finally{try{!r&&u.return&&u.return()}finally{if(o)throw i}}return n}return function(t,n){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,n);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},o=function(){function e(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,n,r){return n&&e(t.prototype,n),r&&e(t,r),t}}(),i=require("@base/object"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../config/default")),u=function(){function u(){e(this,u),this.listener=[],this.init()}return o(u,[{key:"init",value:function(){this.config=r({},a.default)}},{key:"assigenConfig",value:function(e,t){var r=this;Object.keys(e).forEach(function(o){n(e[o])===n(t[o])&&("object"!==n(e[o])?t[o]=e[o]:Array.isArray(e[o])&&Array.isArray(t[o])?0!==t[o].length&&0===e[o].length||(t[o]=e[o]):Array.isArray(e[o])||Array.isArray(t[o])||r.assigenConfig(e[o],t[o]))})}},{key:"getConfig",value:function(e,t){var n=(0,i.gets)(this.config,e);return this.getConfigByTpl(n,t)}},{key:"getConfigByTpl",value:function(e,t){return"object"!==(void 0===e?"undefined":n(e))?u.configTplConvert(e,t):Array.isArray(e)?this.arrayConfigTpl(e,t):this.foreachConfigTpl(e,t)}},{key:"foreachConfigTpl",value:function(e,n){var r=this,o={};return Object.entries(e).forEach(function(e){var i=t(e,2),a=i[0],u=i[1];o[a]=r.getConfigByTpl(u,n)}),o}},{key:"arrayConfigTpl",value:function(e,t){var n=this,r=[];return e.forEach(function(e,o){r[o]=n.getConfigByTpl(e,t)}),r}}],[{key:"configTplConvert",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=r({},t),o=/\{\{([A-Za-z0-9._]+)\}\}/g,a=/\{\{encode:([A-Za-z0-9._]+)\}\}/g,u=e;return o.test(e)&&(u=u.replace(o,function(e,t){return(0,i.gets)(n,t,"")})),a.test(e)&&(u=u.replace(a,function(e,t){return encodeURIComponent((0,i.gets)(n,t,""))})),u}}]),u}();exports.default=new u;
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/utils/configUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/utils/format.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){return e?e>a?9999.9+t:e<1e4?e:parseFloat(e/1e4).toFixed(1)+t:1}function t(e){var t=e.toString();return t[1]?t:"0"+t}function n(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:"").replace("¥","").replace("￥","")}function r(e){return t(Math.floor(e/3600))}function u(e){return t(Math.floor(e%3600/60))}function o(e){return t(e%60)}Object.defineProperty(exports,"__esModule",{value:!0});var a=99999999;exports.default={numberWithW:function(t){return e(t,"W")},formatDate:function(e,n){var r=getDate(e),u=r.getFullYear(),o=r.getMonth()+1,a=r.getDate(),i=r.getHours(),g=r.getMinutes(),l=" ",c=[u,o,a].map(t).join(".");return n&&(c+=l+=[i,g].map(t).join(":")),c},numberWithWan:function(t){return e(t,"万")},getInteger:function(e){var t=parseInt(n(e),10);return Math.floor(t)},getDecimal:function(e){return parseFloat(n(e)).toFixed(2).split(".")[1]},getNumber:n,isPrice:function(e){var t=n(e);return!isNaN(parseInt(t,10))},getHoursInSecond:r,getMinutesInSecond:u,getSecondsInSecond:o,formatSecond:function(e){var t=[];return t.push(r(e)),t.push(u(e)),t.push(o(e)),t.join(":")},formatDateByTpl:function(e,t){if(!e)return"";var n,r,u,o=getDate(e),a=t,i=[{key:"M+",value:o.getMonth()+1},{key:"D+",value:o.getDate()},{key:"H+",value:o.getHours()},{key:"m+",value:o.getMinutes()},{key:"s+",value:o.getSeconds()},{key:"q+",value:Math.floor((o.getMonth()+3)/3)},{key:"S",value:o.getMilliseconds()}],g=getRegExp("(Y+)");for(g.test(a)&&(a=a.replace(g,function(e){return o.getFullYear().toString().substring(4-e.length)})),n=0;n<i.length;n++)r=i[n],(u=getRegExp("("+r.key+")")).test(a)&&(a=a.replace(u,function(e){return function(t){return 1===t.length?e:("00"+e).substring(e.toString().length)}}(r.value)));return a},sliceArray:function(e,t){return e.length<=t?e:e.slice(0,t)},numberToPersent:function(e){var t=100*e;return e<=1?t.toString()+"%":e.toString()+"%"}};
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/utils/format.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/utils/jumpBubble.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0});var e=function(){function t(t,e){for(var i=0;i<e.length;i++){var a=e[i];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(t,a.key,a)}}return function(e,i,a){return i&&t(e.prototype,i),a&&t(e,a),e}}(),i=function(){function i(e){var a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=arguments[2];if(t(this,i),!e||!e.getContext)return this.error=!0,!1;var r=this,h=e.width,s=e.height,o={width:40,left:h/2+10,top:s-10,alpha:.9,effect:"ease",speed:"slow",max:45,isToAlapha:!0,diffWidth:15,cavHeight:s,cavWidth:h};Object.assign(r,{canvasInfo:{canvas:e,width:h,height:s},config:Object.assign(o,a),ctx:e.getContext("2d"),bubbleArr:[],allImg:{lists:[],doms:[],loadState:[]}}),n&&n(r)}return e(i,[{key:"create",value:function(t,e,i){var n=this,r=n.ctx,h=n.error;if(!r||h)return!1;var s=n.bubbleArr,o=n.canvasInfo,l=o.canvas,c=n.config,u=c.width,f=c.max,d=c.dpr,v=Math.floor(Math.random()*u*d*.2)+u*d*.3;return n.createImg(t,l).then(function(t){var h={el:t,width:v,height:v};s.length>f||(n.bubbleArr.push(new a(r,h,l,n.config)),e&&e(o.canvas,t,s),n.setInter||n.setInterFn(i))}),this}},{key:"createImg",value:function(t,e){var i=this;return new Promise(function(a){var n=i.allImg,r=n.lists,h=n.doms,s=n.loadState,o=r.indexOf(t);if(o>-1&&s[o])a(h[o]);else{var l=e.createImage();l.src=t,r.push(t),h.push(l),l.onload=function(){s.push(!0),a(l)}}})}},{key:"setInterFn",value:function(t){var e=this,i=e.ctx,a=e.canvasInfo,n=a.width,r=a.height;e.setInter=setInterval(function(){try{i.clearRect(0,0,n,r),e.bubbleArr=e.bubbleArr.filter(function(e){return e.addCtx(),e.updateCtx(),!(e.y<10)||(t&&t(),!1)}),0===e.bubbleArr.length&&(clearInterval(e.setInter),e.setInter=null,i.clearRect(0,0,n,r))}catch(t){console.log(t),clearInterval(e.setInter)}},25)}}]),i}();exports.default=i;var a=function(){function i(e,a,n,r){var h=r.left,s=r.top,o=r.alpha,l=r.speed,c=r.cavWidth,u=r.cavHeight,f=r.effect,d=r.isToAlapha,v=(r.diffWidth,r.dpr);t(this,i),Object.assign(this,{canvas:n,whichUnit:null,ctx:e,originWidth:a.width,img:a.el,imgWidth:0,imgHeight:0,x:h,y:s,alpha:o,speed:l,effect:f,isToAlapha:d,cavWidth:c,oneUnit:u/4,toRight:!(Math.random()>.5),xPx:Math.random(),yPx:null,yPxArr:null,diffAlapa:null,dpr:v}),this.updateCtx=this.updateCtx.bind(this),this.effectCommon=this.effectCommon.bind(this)}return e(i,[{key:"getSpeed",value:function(){arguments.length>0&&void 0!==arguments[0]&&arguments[0];var t=[1.6,2,2.4];return t[Math.floor(Math.random()*t.length)]}},{key:"addCtx",value:function(){var t=this,e=t.ctx;e.save(),e.globalAlpha=t.alpha,e.drawImage(t.img,t.x,t.y-37,t.imgWidth,t.imgHeight),e.restore()}},{key:"setImgWidth",value:function(){var t=this.originWidth;this.imgWidth<t&&(this.imgWidth+=6,this.imgHeight+=6,this.x-=3)}},{key:"setAlapa",value:function(){var t=this,e=(t.y,t.isToAlapha),i=t.whichUnit;if(!e)return!1;var a=t.diffAlapa;i>=1&&(a||(t.diffAlapa=a=t.countDiffAlapa()),t.alpha<=a?t.alpha=0:t.alpha-=a)}},{key:"countDiffAlapa",value:function(){return this.alpha/(2*this.oneUnit/this.yPx)}},{key:"setYpx",value:function(){var t=this,e=t.y,i=t.oneUnit,a=void 0;switch(!0){case e<i:a=2;break;case e>i&&e<2*i:a=1;break;default:a=0}t.whichUnit!==a&&(t.yPx=t.yPxArr[a],t.whichUnit=a),t.y-=t.yPxArr[a]}},{key:"setYpxArr",value:function(){if(this.yPxArr)return!1;this.yPxArr=this.countYpxArr(this.effect,this.getSpeed(this.speed))}},{key:"countYpxArr",value:function(t){function e(t){return t.map(function(t){return t*i})}var i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1,a=this.dpr,n=a,r=.3*a,h=[n-r,n,n+r],s=[.6*n,.6*n,.6*n];switch(t){case"ease":return e(h);case"linear":return e(s);default:return e(h)}}},{key:"pullback",value:function(){var t=this,e=(t.y,t.cavWidth),i=t.xPx,a=t.originWidth;switch(!0){case t.x+a>=e-2:t.toRight=!1,t.x-=i;break;case t.x<=2:t.toRight=!0,t.x+=i;break;case t.toRight:t.x+=i;break;default:t.x-=i}this.effectCommon()}},{key:"effectCommon",value:function(){this.setYpxArr(),this.setYpx(),this.setAlapa(),this.setImgWidth()}},{key:"updateCtx",value:function(){this.pullback()}}]),i}();
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/utils/jumpBubble.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/utils/jumpUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){var t=e.target,n=e.mode;return(0,a.goto)(t,{},{method:n}),t}function n(e,t){return g.default.getConfig("url."+e,t)||""}Object.defineProperty(exports,"__esModule",{value:!0});var r=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},o=require("../../../common/login/login"),a=require("../../../common/navigator"),i=e(require("../emitter/index")),u=require("./common"),g=e(require("./configUtils")),c=e(require("./loginUtils"));exports.default={getUrl:n,navigateToH5:function(e){return t({mode:"navigateTo",target:n("h5",e)})},redirectToLogin:function(e){return(0,o.doLogin)({isNeedOfficialPin:!0,navigateType:"redirectTo",returnUrl:decodeURIComponent(e.returnPage)}).then(function(){c.default.updateLogin(!0)})},navigateToProduct:function(e){(0,a.gotoItem)({sku:e.skuId,name:e.title,cover:e.skuImg,sourceType:"wx-live"})},navigateToShop:function(e){return t({mode:"navigateTo",target:n("shop",e)})},navigateToCart:function(){return t({mode:"navigateTo",target:n("cart")})},navigateProxy:function(e){return t({mode:"navigateTo",target:n("unionProxy",e)})},navigateToLiveRoom:function(e){return t({mode:"navigateTo",target:n("liveroom",e)})},redirectToLiveRoom:function(e){return t({mode:"redirectTo",target:n("liveroom",e)})},navigateToExplain:function(e,o){return t(r({mode:"navigateTo",target:n("explain",e)},o))},navigateToSearch:function(){return t({mode:"navigateTo",target:n("search")})},navigateToTrade:function(e){return t({mode:"navigateTo",target:n("trade",e)})},navigateToAny:function(e){return t({mode:"navigateTo",target:e})},redirectToChannel:function(e){return t({mode:g.default.getConfig("channelIsTab")?"switchTab":"redirectTo",target:n("channel"),params:e})},redirectToHome:function(){return t({target:n("index")})},navigateBack:function(e){var t=(0,u.getPagesList)(),n=t[t.length-2];return console.log("trigger, navigateBack"),wx.navigateBack(e),n?n.route:""},reLaunch:function(e){var t=e||{};t.url||(t.url=n("index")),i.default.trigger("goPage",{jumpMode:"reLaunch",jumpOption:t})},checkUrl:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";return n(e).replace(/(^\/)|(\?.*$)/g,"")===t.replace("__plugin__/","plugin-private://")}};
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/utils/jumpUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/utils/liveRoomTools.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getLiveRoomKey=function(e){return"liveroom-"+e},exports.getLiveId=function(e){return parseInt(e.replace("liveroom-",""),10)};
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/utils/liveRoomTools.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/utils/loginUtils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function n(n,e){if(!(n instanceof e))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0});var e=function(){function n(n,e){for(var i=0;i<e.length;i++){var t=e[i];t.enumerable=t.enumerable||!1,t.configurable=!0,"value"in t&&(t.writable=!0),Object.defineProperty(n,t.key,t)}}return function(e,i,t){return i&&n(e.prototype,i),t&&n(e,t),e}}(),i=require("../api/common"),t=function(){function t(){n(this,t),this.isLogin=!1}return e(t,[{key:"checkLogin",value:function(){var n=this;return new Promise(function(e,t){n.isLogin?e(n.isLogin):(0,i.checkLogin)().then(function(i){var t=i.code,o=i.subCode,r=i.data;n.isLogin=0===t&&0===o&&1===r.loginStatus&&2===r.accountType,e(n.isLogin)}).catch(function(){e(n.isLogin)})})}},{key:"updateLogin",value:function(n){this.isLogin=n}}]),t}();exports.default=new t;
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/utils/loginUtils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/utils/mping.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,o){if(!(e instanceof o))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0});var o=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var t=arguments[o];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},t=function(){function e(e,o){var t=[],i=!0,r=!1,a=void 0;try{for(var n,l=e[Symbol.iterator]();!(i=(n=l.next()).done)&&(t.push(n.value),!o||t.length!==o);i=!0);}catch(e){r=!0,a=e}finally{try{!i&&l.return&&l.return()}finally{if(r)throw a}}return t}return function(o,t){if(Array.isArray(o))return o;if(Symbol.iterator in Object(o))return e(o,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),i=function(){function e(e,o){for(var t=0;t<o.length;t++){var i=o[t];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(e,i.key,i)}}return function(o,t,i){return t&&e(o.prototype,t),i&&e(o,i),o}}(),r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/JDReport/JDReport")),a=require("@base/object"),n=function(){function o(){e(this,o),this.clickCounter=0,this.pvCounter=0,this.exposureCounter=0,this.setCounter=0,this.pageUnloadCounter=0}return i(o,[{key:"click",value:function(e){this.clickCounter+=1,console.log("上报点击埋点",e)}},{key:"pv",value:function(e){this.pvCounter+=1,console.log("上报PV埋点",e)}},{key:"exposure",value:function(e){this.exposureCounter+=1,console.count("上报曝光埋点"),console.log("上报曝光埋点",e)}},{key:"set",value:function(e){this.setCounter+=1,console.log("设置全局埋点参数",e)}},{key:"pageUnload",value:function(){this.pageUnloadCounter+=1,console.log("上报页面留存时间")}},{key:"init",value:function(){return this}}]),o}(),l={W_jdgwxcx_Liveroom_ProductList:{eid:"W_jdgwxcx_Liveroom_ProductList",pname:"W_jdgwxcx_Live1",eparamTpl:{liveStatus:"store.live.status",liveId:"store.live.liveId",authorId:"store.live.author.authorId",origin:"pageParam.liveRoom.origin"}},W_jdgwxcx_LiveRoomChatClick:{eid:"W_jdgwxcx_LiveRoomChatClick",pname:"W_jdgwxcx_Live1",eparamTpl:{liveStatus:"store.live.status",liveId:"store.live.liveId",authorId:"store.live.author.authorId",origin:"pageParam.liveRoom.origin"}},W_jdgwxcx_Liveroom_popupproductcard:{eid:"W_jdgwxcx_Liveroom_popupproductcard",pname:"W_jdgwxcx_Live1",eparamTpl:{liveId:"store.live.liveId",authorId:"store.live.author.authorId",liveStatus:"store.live.status",skuid:"payload.item.skuId",pop_type:"payload.item.popType",origin:"pageParam.liveRoom.origin"}},W_jdgwxcx_Liveroom_popupproductcardclick:{eid:"W_jdgwxcx_Liveroom_popupproductcardclick",pname:"W_jdgwxcx_Live1",eparamTpl:{liveId:"store.live.liveId",authorId:"store.live.author.authorId",liveStatus:"store.live.status",skuid:"payload.item.skuId",pop_type:"payload.item.popType",origin:"pageParam.liveRoom.origin"}},W_jdgwxcx_Liveroom_ProductListCardClick:{eid:"W_jdgwxcx_Liveroom_ProductListCardClick",pname:"W_jdgwxcx_Live1",eparamTpl:{liveId:"store.live.liveId",liveStatus:"store.live.status",authorId:"store.live.author.authorId",skuid:"payload.item.skuId",origin:"pageParam.liveRoom.origin"}},W_jdgwxcx_Liveroom_ProductListCardExpo:{eid:"W_jdgwxcx_Liveroom_ProductListCardExpo",pname:"W_jdgwxcx_Live1",eparamTpl:{liveId:"store.live.liveId",liveStatus:"store.live.status",authorId:"store.live.author.authorId",skuid:"payload.item.skuId",origin:"pageParam.liveRoom.origin"}},W_jdgwxcx_LiveRoomFollowClick:{eid:"W_jdgwxcx_LiveRoomFollowClick",pname:"W_jdgwxcx_Live1",eparamTpl:{liveId:"store.live.liveId",liveStatus:"store.live.status",authorId:"store.live.author.authorId",origin:"pageParam.liveRoom.origin"}},W_jdgwxcx_LiveRoomFollowExpo:{eid:"W_jdgwxcx_LiveRoomFollowExpo",pname:"W_jdgwxcx_Live1",eparamTpl:{liveId:"store.live.liveId",liveStatus:"store.live.status",authorId:"store.live.author.authorId",origin:"pageParam.liveRoom.origin"}},W_jdgwxcx_LiveReserveButton1:{eid:"W_jdgwxcx_LiveReserveButton1",pname:"W_jdgwxcx_Live1",eparamTpl:{liveId:"store.live.liveId",liveStatus:"store.live.status",authorId:"store.live.author.authorId",buttonStatus:"payload.type",origin:"pageParam.liveRoom.origin"}},W_jdgwxcx_LiveReserveButtonExpo:{eid:"W_jdgwxcx_LiveReserveButtonExpo",pname:"W_jdgwxcx_Live1",eparamTpl:{liveId:"store.live.liveId",liveStatus:"store.live.status",authorId:"store.live.author.authorId",buttonStatus:"payload.type",origin:"pageParam.liveRoom.origin"}},W_jdgwxcx_LiveAbnormalButton1:{eid:"W_jdgwxcx_LiveAbnormalButton1",pname:"W_jdgwxcx_Live1",eparamTpl:{liveId:"payload.liveId",origin:"pageParam.liveRoom.origin"}},W_jdgwxcx_LiveRoomEnterExpo:{eid:"W_jdgwxcx_LiveRoomEnterExpo",pname:"W_jdgwxcx_Live1",eparamTpl:{liveId:"store.live.liveId",liveStatus:"store.live.status",authorId:"store.live.author.authorId",origin:"pageParam.liveRoom.origin"}},W_jdgwxcx_LiveRoomLeaveExpo:{eid:"W_jdgwxcx_LiveRoomLeaveExpo",pname:"W_jdgwxcx_Live1",eparamTpl:{liveId:"store.live.liveId",liveStatus:"store.live.status",authorId:"store.live.author.authorId",origin:"pageParam.liveRoom.origin",liveRoomPlayTime:"payload.duration"}}},u=function(){function u(){e(this,u);var o=wx.getSystemInfoSync().platform;this.logUtils="devtools"===o?new n:r.default,this.pending=[],this.pageParam={},this.init()}return i(u,[{key:"init",value:function(){this.log=this.logUtils.init(),this.reportPending()}},{key:"reportPending",value:function(){var e=this;this.pending.forEach(function(o){var i=t(o,2),r=i[0],a=i[1];e.log[r](a)})}},{key:"setLogAppInfo",value:function(e){this.log?this.log.set(e):this.pending.push(["set",e])}},{key:"click",value:function(e,t){var i=e.eventId,r=e.store,a=e.payload,n=e.target,v=e.event,s=l[i];if(s){var d=o({},u.getEventOption(s,a,r,this.pageParam),{target:n,event:v});if(!this.log)return void this.pending.push(["click",d]);this.log.click(d)}t&&t()}},{key:"exposure",value:function(e){var o=e.eventId,t=e.store,i=e.payload,r=l[o];if(r){var a=u.getEventOption(r,i,t,this.pageParam);if(!this.log)return void this.pending.push(["exposure",a]);this.log.exposure(a)}}},{key:"pv",value:function(e){this.log?this.log.pv(o({},e)):this.pending.push(["pv",o({},e)])}},{key:"pageUnload",value:function(){this.log?this.log.pageUnload():this.pending.push(["pageUnload"])}},{key:"setPageParam",value:function(e,o){this.pageParam[e]=o}}],[{key:"getEventOption",value:function(e,o,i,r){var n={eid:e.eid,pname:e.pname};if(e.eparamTpl){var l={};Object.entries(e.eparamTpl).forEach(function(e){var n=t(e,2),u=n[0],v=n[1];l[u]=(0,a.gets)({store:i,payload:o,pageParam:r},v)}),n.eparam=l}return n}}]),u}();exports.default=new u;
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/utils/mping.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/utils/remindTools.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0});var t=function(){function e(e,t){for(var i=0;i<t.length;i++){var n=t[i];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,i,n){return i&&e(t.prototype,i),n&&e(t,n),t}}(),i=require("./util"),n=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}(require("../../../common/localStorage")),r=function(){function r(){e(this,r),this.remindCache=[],this.remindIdSet=new Set,this.initCache(),this.updateCache()}return t(r,[{key:"initCache",value:function(){this.remindCache=n.getSync("jd-live-remindCache")||[]}},{key:"updateCache",value:function(){var e=this,t=i.LiveDate.serverNow();this.remindCache=this.remindCache.filter(function(i){var n=i.timestamp>t;return n?e.remindIdSet.add(i.id):e.remindIdSet.delete(i.id),n}),n.set("jd-live-remindCache",this.remindCache)}},{key:"addRemind",value:function(e,t){this.remindCache.push({id:e,timestamp:t}),this.updateCache()}},{key:"removeRemind",value:function(e){var t=this.remindCache.findIndex(function(t){return t.id===e});this.remindCache.splice(t,1),this.remindIdSet.delete(e),this.updateCache()}},{key:"checkRemind",value:function(e){return this.remindIdSet.has(e)}}]),r}();exports.default=new r;
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/utils/remindTools.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/utils/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var o=e.body,r="string"!=typeof o?o:{};return t({},r,{code:parseInt(r.code||0,10),subCode:parseInt(r.subCode||0,10)})}Object.defineProperty(exports,"__esModule",{value:!0});var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},t=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var t=arguments[o];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e};exports.default=function(n){return console.log("发送请求",n.url),"object"===o(n.data.body)&&(n.data.body=JSON.stringify(n.data.body)),(0,r.request)(t({},n,{retry:0,color:!0,channel:"http-direct"})).then(function(o){return e(o)}).catch(function(e){return console.log(e.code,e.message),{code:-1,echo:e.message}})};var r=require("../../../common/request/request");
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/utils/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/utils/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function t(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=typeof t&&"function"!=typeof t?e:t}function r(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+typeof t);e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}function n(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date,t=arguments[1],r={"M+":e.getMonth()+1,"D+":e.getDate(),"H+":e.getHours(),"m+":e.getMinutes(),"s+":e.getSeconds(),"q+":Math.floor((e.getMonth()+3)/3),S:e.getMilliseconds()};return/(Y+)/.test(t)&&(t=t.replace(RegExp.$1,(""+e.getFullYear()).substr(4-RegExp.$1.length))),Object.entries(r).forEach(function(e){var r=i(e,2),n=r[0],o=r[1];new RegExp("("+n+")").test(t)&&(t=t.replace(RegExp.$1,1===RegExp.$1.length?o:("00"+o).substr((""+o).length)))}),t}Object.defineProperty(exports,"__esModule",{value:!0});var o=function(){function e(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,r,n){return r&&e(t.prototype,r),n&&e(t,n),t}}(),i=function(){function e(e,t){var r=[],n=!0,o=!1,i=void 0;try{for(var a,u=e[Symbol.iterator]();!(n=(a=u.next()).done)&&(r.push(a.value),!t||r.length!==t);n=!0);}catch(e){o=!0,i=e}finally{try{!n&&u.return&&u.return()}finally{if(o)throw i}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}();exports.formatDate=n,exports.formatTime=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,t=arguments[1];return e?n(new Date(e),t):""},exports.formatPeriod=function(e){var t=Math.floor(e/36e5),r=Math.floor((e-1e3*t*60*60)/6e4),n=Math.floor((e-1e3*t*60*60-1e3*r*60)/1e3);return t=t<10?"0"+t:t,r=r<10?"0"+r:r,n=n<10?"0"+n:n,t+":"+r+":"+n},(exports.LiveDate=function(n){function i(){return e(this,i),t(this,(i.__proto__||Object.getPrototypeOf(i)).apply(this,arguments))}return r(i,Date),o(i,null,[{key:"serverNow",value:function(){return this.now()+i.serverTimeDelta}},{key:"updateServerTime",value:function(e){i.serverTimeDelta=e-this.now()}}]),i}()).serverTimeDelta=0;
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/utils/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/jd_live/utils/webSocket.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function t(e){return"liveroom-"+e}Object.defineProperty(exports,"__esModule",{value:!0});var n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(e[s]=n[s])}return e},s=function(){function e(e,t){for(var n=0;n<t.length;n++){var s=t[n];s.enumerable=s.enumerable||!1,s.configurable=!0,"value"in s&&(s.writable=!0),Object.defineProperty(e,s.key,s)}}return function(t,n,s){return n&&e(t.prototype,n),s&&e(t,s),t}}();exports.createWebSocket=function(e){var n=t(e.liveId);if(!c.has(n)){var s=new u(e);return c.set(n,s),s}return c.get(n)},exports.globalChangeSwitch=function(e,n){var s=t(e),i=c.get(s);i&&i.changeHandlerSwitch(n)},exports.globalSendMsg=function(e,n,s){var i=t(e),r=c.get(i);r&&r.sendMsg(n,s)},exports.globalDestroy=function(e){var n=t(e),s=c.get(n);s&&s.destroy(),c.delete(n)};var i=require("./common"),r=require("../api/common"),a=require("../config/global"),o={appId:"jd.mall",secretKey:"RYm2dMPMWD9AxYFk",pyl:"0102030405060708"},c=new Map,u=function(){function t(n){e(this,t);var s=n.liveId,i=n.pin;this.liveId=s,this.pin=i||"",this.retryCount=0,this.task=null,this.msgQueue=[],this.wsOpenFlag=!1,this.msgHandlers=[],this.msgHandlerSwitch=!1,this.msgMaskKey="",this.secretPin="",this.init()}return s(t,[{key:"init",value:function(){var e=this;this.oauth().then(function(t){e.createWebSocket(t)})}},{key:"createWebSocket",value:function(e){var t=this;e&&(this.task=wx.connectSocket({url:e,tcpNoDelay:!0,perMessageDeflate:!0,success:this.onCreateSuccess.bind(this),fail:this.onCreateFail.bind(this)}),this.task.onOpen(function(e){t.wsOpenFlag=!0,t.sendMsgQueue()}),this.task.onMessage(this.onMessage.bind(this)),this.task.onClose(this.onClose.bind(this)),this.task.onError(this.onError.bind(this)))}},{key:"onCreateSuccess",value:function(){console.log("[liveWS] webSocket connect success !",this.task)}},{key:"onCreateFail",value:function(e){console.log("[liveWS] webSocket connect fail !",e,this.task)}},{key:"oauth",value:function(){var e=this,t={appId:o.appId,secretKey:o.secretKey,groupId:this.liveId,clientType:"wx",timestamp:(new Date).getTime(),pin:this.pin,encryptPin:!0,random:Math.random().toString().slice(-6)};return(0,r.verify)({appId:o.appId,content:(0,i.encrypt)(JSON.stringify(t),{key:a.websocketConfig.secretKey,iv:a.websocketConfig.pyl})}).then(function(t){var n=t.code,s=t.data;return 0===n?(e.msgMaskKey=s.msgMaskKey,e.secretPin=s.secretPin,s.liveUrl+"?token="+s.token):e.retryOAuth()})}},{key:"retryOAuth",value:function(){var e=this;return console.log("[liveWS] retry oauth"),new Promise(function(t){e.retryCount<3?(e.retryCount+=1,setTimeout(function(){t(e.oauth())},2e3)):t("")})}},{key:"sendMsg",value:function(e,t){console.log(e);var s={data:JSON.stringify(e)};if(t){var i=n({},e);i.from.pin="",this.onMessage({data:JSON.stringify(i)})}this.task&&this.wsOpenFlag?this.task.send(s):this.msgQueue.push(s)}},{key:"sendMsgQueue",value:function(){for(;this.msgQueue.length>0;){var e=this.msgQueue.pop();this.task.send(e)}}},{key:"pad",value:function(e){return e.length<2?"0"+e:e}},{key:"handleMask",value:function(e,t){for(var n=0;n<t.length;n++)t[n]^=e[n%e.length];for(var s="",i=0,r=t.length;i<r;++i)s+="%"+this.pad(t[i].toString(16));return s=decodeURIComponent(s)}},{key:"stringToUint8Array",value:function(e){for(var t=[],n=0,s=e.length;n<s;++n)t.push(e.charCodeAt(n));return new Uint8Array(t)}},{key:"onMessage",value:function(e){if(this.msgHandlerSwitch){var t=e.data;try{if(t instanceof ArrayBuffer){var n=new Uint8Array(t);t=this.handleMask(this.stringToUint8Array(this.msgMaskKey),n)}this.msgHandlers.forEach(function(e){e(JSON.parse(t))})}catch(t){this.msgHandlers.forEach(function(t){t(JSON.parse(e.data))})}}}},{key:"onError",value:function(e){this.wsOpenFlag&&(this.task.close(),this.init())}},{key:"addListener",value:function(e){this.msgHandlers.push(e)}},{key:"changeHandlerSwitch",value:function(e){this.msgHandlerSwitch=e}},{key:"close",value:function(){this.wsOpenFlag&&(this.task.close({code:1e3,reason:"Normal shutdown~~"}),this.wsOpenFlag=!1)}},{key:"onClose",value:function(e){this.wsOpenFlag&&this.init()}},{key:"destroy",value:function(){this.msgHandlers=[],this.close()}}]),t}();
},{isPage:false,isComponent:false,currentFile:'pages/jd_live/utils/webSocket.js'});$gwx83_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_0 || [];
function gz$gwx83_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'skuList']])
Z([3,'sku'])
Z([3,'goToDetail'])
Z([3,'sku-item'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([3,'sku-item-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'indexImage']])
Z([3,'128'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_0=true;
var x=['./pages/jd_live/components/channel/anchorRecommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_0_1()
var hG=_v()
_(r,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_mz(z,'view',['bindtap',2,'class',1,'data-detail',2,'data-position',3],[],oJ,cI,gg)
var eN=_mz(z,'jfs-image',['lazyLoad',-1,'class',6,'mode',1,'src',2,'width',3],[],oJ,cI,gg)
_(tM,eN)
_(lK,tM)
return lK
}
hG.wxXCkey=4
_2z(z,0,oH,e,s,gg,hG,'item','index','sku')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/anchorRecommend/index.wxml'] = [$gwx83_XC_0, './pages/jd_live/components/channel/anchorRecommend/index.wxml'];else __wxAppCode__['pages/jd_live/components/channel/anchorRecommend/index.wxml'] = $gwx83_XC_0( './pages/jd_live/components/channel/anchorRecommend/index.wxml' );
	;__wxRoute = "pages/jd_live/components/channel/anchorRecommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/channel/anchorRecommend/index.js";define("pages/jd_live/components/channel/anchorRecommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../bases/component"),o=e(require("../../../utils/mping")),i=require("../../../behaviors/exposureBP"),r=e(require("../../../utils/jumpUtils"));new t.JDComponent({options:{styleIsolation:"shared"},behaviors:[(0,i.exposureBP)(".sku-item","exposureBanner")],properties:{skuList:{type:Array,value:[]},floor:{type:Number,value:0},withBanner:{type:Boolean,value:!1}},data:{},methods:{exposureBanner:function(e){var t=this.properties.floor,o=e.dataset,i=o.detail,r=o.position,n=i.sku,s={eventId:"WJDLive_List_AnchorRecommendExpo",payload:{item:i,position:r,floor:t}};this.triggerEvent("exposure",{eventOption:s,eventId:"WJDLive_List_AnchorRecommendExpo_"+n+"_"+t+"_"+r},{bubbles:!0})},goToDetail:function(e){var t=e.currentTarget.dataset,i=t.detail,n=t.position,s=i.liveId,a=i.sku,u=r.default.navigateToLiveRoom({liveId:s,sku:a});o.default.click({eventId:"WJDLive_List_AnchorRecommend",payload:{position:n,item:i},target:u,event:e})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/channel/anchorRecommend/index.js'});require("pages/jd_live/components/channel/anchorRecommend/index.js");$gwx83_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_1 || [];
function gz$gwx83_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onChange'])
Z([3,'swiper'])
Z([3,'400'])
Z([3,'3000'])
Z([[7],[3,'list']])
Z([3,'bannerId'])
Z([a,[3,'swiper-item-container '],[[2,'?:'],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]],[1,'swiper-item-container_active'],[1,'']]])
Z([[2,'!=='],[[7],[3,'current']],[[7],[3,'index']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'bannerType']],[1,2]],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_1=true;
var x=['./pages/jd_live/components/channel/banner/banner.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_1_1()
var oP=_mz(z,'swiper',['autoplay',-1,'circular',-1,'bind:change',0,'class',1,'duration',1,'interval',2],[],e,s,gg)
var xQ=_v()
_(oP,xQ)
var oR=function(cT,fS,hU,gg){
var cW=_n('view')
_rz(z,cW,'class',6,cT,fS,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,7,cT,fS,gg)){oX.wxVkey=1
}
var lY=_v()
_(cW,lY)
if(_oz(z,8,cT,fS,gg)){lY.wxVkey=1
}
oX.wxXCkey=1
lY.wxXCkey=1
_(hU,cW)
return hU
}
xQ.wxXCkey=2
_2z(z,4,oR,e,s,gg,xQ,'item','index','bannerId')
_(r,oP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/banner/banner.wxml'] = [$gwx83_XC_1, './pages/jd_live/components/channel/banner/banner.wxml'];else __wxAppCode__['pages/jd_live/components/channel/banner/banner.wxml'] = $gwx83_XC_1( './pages/jd_live/components/channel/banner/banner.wxml' );
	;__wxRoute = "pages/jd_live/components/channel/banner/banner";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/channel/banner/banner.js";define("pages/jd_live/components/channel/banner/banner.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../bases/component"),n=e(require("../../../self_npm/miniprogram-computed/index")),r=e(require("../../../utils/jumpUtils")),i=e(require("../../../utils/mping")),a=require("../../../behaviors/exposureBP");new t.JDComponent({properties:{list:{type:Array,value:[]},floor:{type:Number,value:0}},behaviors:[(0,a.exposureBP)(".swiper-item","exposureBanner"),n.default],data:{current:0},computed:{showLiveIcon:function(e){var t=e.current,n=e.list;return!(!n[t]||!n[t].bannerType||2!==n[t].bannerType||1!==n[t].status)}},methods:{exposureBanner:function(e){var t=this.properties.floor,n=e.dataset,r=n.detail,i=n.position,a=r.bannerId,o={eventId:"WJDLive_List_BannerExpo",payload:{floor:t,position:i,item:r}};this.triggerEvent("exposure",{eventOption:o,eventId:"WJDLive_List_BannerExpo_"+a+"_"+t+"_"+i},{bubbles:!0})},onChange:function(e){this.setData({current:e.detail.current})},onTap:function(e){var t=e.target.dataset,n=t.detail,a=t.position,o=n.bannerType,s=n.liveId,u=n.jump,p="";p=2===o?r.default.navigateToLiveRoom({liveId:s}):r.default.navigateToH5({page:u}),i.default.click({eventId:"WJDLive_List_Banner",payload:{position:a,item:n},target:p,event:e})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/channel/banner/banner.js'});require("pages/jd_live/components/channel/banner/banner.js");$gwx83_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_2 || [];
function gz$gwx83_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'channel-container'])
Z([[7],[3,'navBarData']])
Z([3,'scroll-view'])
Z([3,'channel-list'])
Z([a,[3,'top: '],[[2,'+'],[[7],[3,'titleTop']],[1,76]],[3,'px; bottom: 0;']])
Z([[7],[3,'loading']])
Z([3,'skeleton'])
Z([3,'onAbort'])
Z([3,'onPulling'])
Z([3,'onRefresh'])
Z([3,'lodeMore'])
Z([[7],[3,'canRefresher']])
Z([[7],[3,'scrollHeight']])
Z([[7],[3,'dataList']])
Z([[7],[3,'newDataList']])
Z([[2,'!'],[[7],[3,'isNetworkError']]])
Z([[7],[3,'triggered']])
Z([[7],[3,'scrollTop']])
Z([[7],[3,'showFinish']])
Z([[7],[3,'showLoading']])
Z([[7],[3,'isNetworkError']])
Z([3,'onReload'])
Z([[7],[3,'errMsg']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_2=true;
var x=['./pages/jd_live/components/channel/index.wxml','index.skeleton.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_2_1()
var t1=e_[x[0]].i
_ai(t1,x[1],e_,x[0],1,1)
var e2=_n('view')
_rz(z,e2,'class',0,e,s,gg)
var o4=_n('nav-bar')
_rz(z,o4,'navBarData',1,e,s,gg)
_(e2,o4)
var x5=_mz(z,'view',['class',2,'id',1,'style',2],[],e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,5,e,s,gg)){o6.wxVkey=1
var f7=_v()
_(o6,f7)
var c8=_oz(z,6,e,s,gg)
var h9=_gd(x[0],c8,e_,d_)
if(h9){
var o0={}
var cur_globalf=gg.f
f7.wxXCkey=3
h9(o0,o0,f7,gg)
gg.f=cur_globalf
}
else _w(c8,x[0],18,18)
}
var cAB=_mz(z,'live-list',['bind:refresherabort',7,'bind:refresherpulling',1,'bind:refresherrefresh',2,'bind:scrolltolower',3,'canRefresher',4,'height',5,'list',6,'newList',7,'refresherEnabled',8,'refresherTriggered',9,'scrollTop',10,'showFinish',11,'showLoading',12],[],e,s,gg)
_(x5,cAB)
o6.wxXCkey=1
_(e2,x5)
var b3=_v()
_(e2,b3)
if(_oz(z,20,e,s,gg)){b3.wxVkey=1
var oBB=_mz(z,'error',['bind:reload',21,'errMsg',1,'showBack',2],[],e,s,gg)
_(b3,oBB)
}
b3.wxXCkey=1
b3.wxXCkey=3
_(r,e2)
t1.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/index.wxml'] = [$gwx83_XC_2, './pages/jd_live/components/channel/index.wxml'];else __wxAppCode__['pages/jd_live/components/channel/index.wxml'] = $gwx83_XC_2( './pages/jd_live/components/channel/index.wxml' );
	;__wxRoute = "pages/jd_live/components/channel/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/channel/index.js";define("pages/jd_live/components/channel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=function(){function t(t,e){var n=[],i=!0,a=!1,o=void 0;try{for(var r,s=t[Symbol.iterator]();!(i=(r=s.next()).done)&&(n.push(r.value),!e||n.length!==e);i=!0);}catch(t){a=!0,o=t}finally{try{!i&&s.return&&s.return()}finally{if(a)throw o}}return n}return function(e,n){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return t(e,n);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),n=require("../../../../bases/component"),i=require("../../api/common"),a=require("../../utils/common"),o=require("../../behaviors/pv"),r=t(require("../../utils/jumpUtils")),s=t(require("../../utils/mping")),l=t(require("../../emitter/index"));new n.JDComponent({options:{pureDataPattern:/^_/,styleIsolation:"shared"},behaviors:[(0,o.componentPV)("WJDLive_List")],properties:{option:{type:Object,value:{}},showBack:{type:Boolean,value:!0}},data:{_currentCount:0,titleTop:0,scrollHeight:0,pageNo:1,timeStamp:"",dataList:[],newDataList:[],triggered:!1,showLoading:!1,showFinish:!1,isNetworkError:!1,errMsg:"",loading:!0,scrollTop:0,haveMore:!0,pageColor:"",navBarData:{backgroundValue:"rgba(255, 255, 255, 0)",capsuleType:"return",isCustom:!0,navigationBarTextStyle:"white"}},lifetimes:{attached:function(){var t=Date.now(),e=wx.getMenuButtonBoundingClientRect(),n=e.top,i=e.height;this.setData({timeStamp:t,titleTop:n+i/4}),this.isScrolling=!1,this.channelBackToTop=this.channelBackToTop.bind(this),l.default.on("channelBackToTop",this.channelBackToTop)},ready:function(){var t=this,e=(0,a.setShareInfo)({type:"channel"});this.triggerEvent("updateshareinfo",e),this.$setTimeout(function(){t.createSelectorQuery().select("#channel-list").boundingClientRect(function(e){t.setData({scrollHeight:e.height}),t.getChannelList()}).exec()},10)},detached:function(){l.default.off("channelBackToTop",this.channelBackToTop)}},pageLifetimes:{show:function(){}},methods:{getChannelList:function(){var t=this,n=this.data,a=n.dataList,o=n.pageNo,r=n.timeStamp,s=n.option,l=n._currentCount,h=void 0===l?0:l,u=s.innerLink,c={tabId:1,page:o,currentCount:h,timestamp:r,innerLink:u};(0,i.liveListWithTabToM)(c).then(function(n){var r=n.code,s=n.subCode,l=n.data;if(r===i.SUCCESS_CODE&&s===i.SUCCESS_CODE){var h=l.list,u=void 0===h?[]:h,c=l.currentCount,g=void 0===c?0:c,p=l.pageColor,d=void 0===p?{}:p;o>1&&0===u.length&&t.setData({haveMore:!1});var f=u.filter(function(t){return-100!==t.templateType&&(4===t.templateType?t.skuList&&t.skuList.length>2:9!==t.templateType||(t.list=t.list?t.list.filter(function(t){return-100!==t.bannerId}):[],t.list&&t.list.length>2))});if(1===o&&f.length){var v=e(f,2),T=v[0],m=v[1];9===T.templateType&&m&&m.templateType&&(1===m.templateType||3===m.templateType)&&(f[1].isFirst=!0),1!==T.templateType&&3!==T.templateType||(f[0].isFirst=!0),t.setData({_currentCount:g,dataList:f,pageColor:Object.keys(d)?"linear-gradient(90deg, "+d.startColor+", "+d.endColor+")":""})}else t.setData({newDataList:f,showLoading:!1,showFinish:0===u.length,_currentCount:g})}else 0===a.length&&t.setData({isNetworkError:!0,errMsg:"哎呀，直播列表不见了，刷新试试吧"});t.setData({loading:!1}),t.data.triggered&&1===o&&t.$setTimeout(function(){t.setData({triggered:!1}),t._freshing=!1},500),t.setData({showLoading:!1})})},onPulling:function(t){this.setData({canRefresher:t.detail.dy>60})},onRefresh:function(){this._freshing||(this._freshing=!0,this.setData({haveMore:!0,pageNo:1,_currentCount:0,triggered:!0}),this.getChannelList())},onAbort:function(){this._freshing=!1,this.setData({triggered:!1})},lodeMore:function(){this.data.haveMore&&(this.setData({showLoading:!0}),this.isScrolling||(this.isScrolling=!0,this.onScrollToLower()))},onScrollToLower:function(){var t=this,e=this.data.pageNo;this.setData({showLoading:!0,pageNo:e+1},function(){t.getChannelList(),t.isScrolling=!1})},onReload:function(){var t=this;this.setData({haveMore:!0,isNetworkError:!1},function(){t.getChannelList(),t.isScrolling=!1})},gotoSearch:function(t){var e=r.default.navigateToSearch();s.default.click({eventId:"WJDLive_List_Search",target:e,event:t})},goBack:function(){getCurrentPages().length>1?r.default.navigateBack({delta:1}):r.default.reLaunch()},channelBackToTop:function(){this.setData({scrollTop:0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/channel/index.js'});require("pages/jd_live/components/channel/index.js");$gwx83_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_3 || [];
function gz$gwx83_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'jumpTo'])
Z([3,'liveroom-card'])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'benefitTag']],[[6],[[6],[[7],[3,'data']],[3,'benefitTag']],[3,'tagIcon']]])
Z([3,'liveroom-card-cover'])
Z([3,'cover-image'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'data']],[3,'indexImage']])
Z([3,'252'])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'status']],[1,1]])
Z([[6],[[7],[3,'data']],[3,'micLinkType']])
Z([3,'liveroom-card-info'])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'skus']],[[6],[[6],[[7],[3,'data']],[3,'skus']],[3,'length']]])
Z([[12],[[6],[[7],[3,'format']],[3,'sliceArray']],[[5],[[5],[[6],[[7],[3,'data']],[3,'skus']]],[1,3]]])
Z([3,'sku'])
Z([3,'sku-item'])
Z([3,'sku-item-bg'])
Z(z[5])
Z([[6],[[7],[3,'item']],[3,'img']])
Z([3,'118'])
Z([[6],[[7],[3,'item']],[3,'historyLowestTag']])
Z([3,'shop-info'])
Z([3,'shop-avatar-image'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'data']],[3,'userPic']])
Z([3,'48'])
Z([[6],[[7],[3,'data']],[3,'userName']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_3=true;
var x=['./pages/jd_live/components/channel/live-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_3_1()
var aDB=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,2,e,s,gg)){tEB.wxVkey=1
}
var eFB=_n('view')
_rz(z,eFB,'class',3,e,s,gg)
var xIB=_mz(z,'jfs-image',['lazyLoad',-1,'class',4,'mode',1,'src',2,'width',3],[],e,s,gg)
_(eFB,xIB)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,8,e,s,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,9,e,s,gg)){oHB.wxVkey=1
}
bGB.wxXCkey=1
oHB.wxXCkey=1
_(aDB,eFB)
var oJB=_n('view')
_rz(z,oJB,'class',10,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,11,e,s,gg)){fKB.wxVkey=1
var cLB=_v()
_(fKB,cLB)
var hMB=function(cOB,oNB,oPB,gg){
var aRB=_n('span')
_rz(z,aRB,'class',14,cOB,oNB,gg)
var eTB=_mz(z,'jfs-image',['lazyLoad',-1,'class',15,'mode',1,'src',2,'width',3],[],cOB,oNB,gg)
_(aRB,eTB)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,19,cOB,oNB,gg)){tSB.wxVkey=1
}
tSB.wxXCkey=1
_(oPB,aRB)
return oPB
}
cLB.wxXCkey=4
_2z(z,12,hMB,e,s,gg,cLB,'item','index','sku')
}
else{fKB.wxVkey=2
}
var bUB=_n('view')
_rz(z,bUB,'class',20,e,s,gg)
var xWB=_mz(z,'jfs-image',['lazyLoad',-1,'class',21,'mode',1,'src',2,'width',3],[],e,s,gg)
_(bUB,xWB)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,25,e,s,gg)){oVB.wxVkey=1
}
oVB.wxXCkey=1
_(oJB,bUB)
fKB.wxXCkey=1
fKB.wxXCkey=3
_(aDB,oJB)
tEB.wxXCkey=1
_(r,aDB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/live-card/index.wxml'] = [$gwx83_XC_3, './pages/jd_live/components/channel/live-card/index.wxml'];else __wxAppCode__['pages/jd_live/components/channel/live-card/index.wxml'] = $gwx83_XC_3( './pages/jd_live/components/channel/live-card/index.wxml' );
	;__wxRoute = "pages/jd_live/components/channel/live-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/channel/live-card/index.js";define("pages/jd_live/components/channel/live-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var r=require("../../../../../bases/component"),t=e(require("../../../utils/jumpUtils")),o=e(require("../../../utils/mping")),i=require("../../../behaviors/exposureBP");new r.JDComponent({properties:{data:{type:Object,default:{}},floor:{type:Number,default:0}},behaviors:[(0,i.exposureBP)(".liveroom-card","exposureBanner")],data:{},methods:{exposureBanner:function(){var e=this.properties,r=e.floor,t=e.data,o={eventId:"WJDLive_List_TrailerExpo",payload:{item:t,skuid:t.skus.map(function(e){return e.sku}).join("#"),floor:r}};this.triggerEvent("exposure",{eventOption:o,eventId:"WJDLive_List_TrailerExpo_"+t.liveId+"_"+r},{bubbles:!0})},jumpTo:function(e){var r=this.properties,i=r.data,u=r.floor,s=i.liveId,a=i.blurredImg,n=i.skus,l=t.default.navigateToLiveRoom({liveId:s,blurredImg:a});console.log(l),o.default.click({eventId:"WJDLive_List_Trailer",payload:{floor:u,skuid:n.map(function(e){return e.sku}).join("#"),item:i},target:l,event:e})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/channel/live-card/index.js'});require("pages/jd_live/components/channel/live-card/index.js");$gwx83_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_4 || [];
function gz$gwx83_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'batchSetRecycleData']])
Z([3,'onScrollToLower'])
Z([3,'live-list'])
Z([[7],[3,'height']])
Z([3,'recycleId'])
Z([3,'none'])
Z([[7],[3,'refresherEnabled']])
Z([[7],[3,'refresherTriggered']])
Z([[7],[3,'scrollTop']])
Z([[2,'||'],[[7],[3,'showLoading']],[[7],[3,'showFinish']]])
Z([3,'loading-text'])
Z([3,'after'])
Z([[7],[3,'showLoading']])
Z([[2,'&&'],[[7],[3,'showFinish']],[[2,'!'],[[7],[3,'showLoading']]]])
Z([[7],[3,'recycleList']])
Z([3,'cardId'])
Z([3,'onExposure'])
Z([a,[3,'type-'],[[6],[[7],[3,'item']],[3,'templateType']],[3,' recycle-item item-'],[[6],[[7],[3,'item']],[3,'__index__']]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'templateType']],[1,1]],[[2,'==='],[[6],[[7],[3,'item']],[3,'templateType']],[1,3]]])
Z([3,'live-list-item'])
Z([[6],[[7],[3,'item']],[3,'data']])
Z(z[17][4])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'templateType']],[1,9]])
Z(z[17][4])
Z([[6],[[7],[3,'item']],[3,'list']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'templateType']],[1,4]],[[2,'>='],[[6],[[6],[[7],[3,'item']],[3,'skuList']],[3,'length']],[1,4]]])
Z(z[17][4])
Z([[12],[[6],[[7],[3,'format']],[3,'sliceArray']],[[5],[[5],[[6],[[7],[3,'item']],[3,'skuList']]],[1,4]]])
Z([[7],[3,'hasBanner']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_4=true;
var x=['./pages/jd_live/components/channel/liveList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_4_1()
var fYB=_mz(z,'recycle-view',['enableBackToTop',-1,'scrollWithAnimation',-1,'batch',0,'bindscrolltolower',1,'class',1,'height',2,'id',3,'refresherDefaultStyle',4,'refresherEnabled',5,'refresherTriggered',6,'scrollTop',7],[],e,s,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,9,e,s,gg)){cZB.wxVkey=1
var h1B=_mz(z,'view',['class',10,'slot',1],[],e,s,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,12,e,s,gg)){o2B.wxVkey=1
}
var c3B=_v()
_(h1B,c3B)
if(_oz(z,13,e,s,gg)){c3B.wxVkey=1
}
o2B.wxXCkey=1
c3B.wxXCkey=1
_(cZB,h1B)
}
var o4B=_v()
_(fYB,o4B)
var l5B=function(t7B,a6B,e8B,gg){
var o0B=_mz(z,'recycle-item',['bind:exposure',16,'class',1],[],t7B,a6B,gg)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,18,t7B,a6B,gg)){xAC.wxVkey=1
var cDC=_mz(z,'liveroom-card',['class',19,'data',1,'floor',2],[],t7B,a6B,gg)
_(xAC,cDC)
}
var oBC=_v()
_(o0B,oBC)
if(_oz(z,22,t7B,a6B,gg)){oBC.wxVkey=1
var hEC=_mz(z,'banner',['floor',23,'list',1],[],t7B,a6B,gg)
_(oBC,hEC)
}
var fCC=_v()
_(o0B,fCC)
if(_oz(z,25,t7B,a6B,gg)){fCC.wxVkey=1
var oFC=_mz(z,'anchor',['floor',26,'skuList',1,'withBanner',2],[],t7B,a6B,gg)
_(fCC,oFC)
}
xAC.wxXCkey=1
xAC.wxXCkey=3
oBC.wxXCkey=1
oBC.wxXCkey=3
fCC.wxXCkey=1
fCC.wxXCkey=3
_(e8B,o0B)
return e8B
}
o4B.wxXCkey=4
_2z(z,14,l5B,e,s,gg,o4B,'item','index','cardId')
cZB.wxXCkey=1
_(r,fYB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/liveList/index.wxml'] = [$gwx83_XC_4, './pages/jd_live/components/channel/liveList/index.wxml'];else __wxAppCode__['pages/jd_live/components/channel/liveList/index.wxml'] = $gwx83_XC_4( './pages/jd_live/components/channel/liveList/index.wxml' );
	;__wxRoute = "pages/jd_live/components/channel/liveList/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/channel/liveList/index.js";define("pages/jd_live/components/channel/liveList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../bases/component"),i=e(require("../../../self_npm/miniprogram-computed/index")),r=e(require("../../../utils/mping")),s=e(require("../../../self_npm/@jd/mp-recycle-view/index"));new t.JDComponent({behaviors:[i.default],properties:{list:{type:Array,value:[]},newList:{type:Array,value:[]},height:{type:Number},scrollTop:{type:Number},showFinish:{type:Boolean,value:!1},showLoading:{type:Boolean,value:!1},refresherEnabled:{type:Boolean,value:!1},refresherTriggered:{type:Boolean,value:!1},canRefresher:{type:Boolean,value:!1}},data:{hasBanner:!1},watch:{list:function(e){if(e.length){var t=e.filter(function(e){return 9===e.templateType});t.length&&t[0].list.length>=3&&this.setData({hasBanner:!0});var i=this.ctx.getList();this.ctx.splice(0,i.length,e),this.expoList=[]}},newList:function(e){e.length&&this.ctx.append(e)}},lifetimes:{ready:function(){this.ctx=(0,s.default)({id:"recycleId",dataKey:"recycleList",page:this,itemSize:function(e){return[1,3].includes(e.templateType)?{width:this.transformRpx(750),height:this.transformRpx(375)+this.transformRpx(24)+(e.isFirst?this.transformRpx(24):0)}:9===e.templateType?{width:this.transformRpx(750),height:this.transformRpx(387)}:4===e.templateType?{width:this.transformRpx(750),height:this.transformRpx(136)+this.transformRpx(24)+this.transformRpx(24)}:{width:this.transformRpx(750),height:this.transformRpx(0)}}}),this.ctx.append([]),this.expoList=[]},detached:function(){this.ctx.destroy()}},methods:{onExposure:function(e){var t=e.detail,i=t.eventId,s=t.eventOption;this.expoList.includes(i)||(this.expoList.push(i),r.default.exposure(s))},onScrollToLower:function(){this.triggerEvent("scrolltolower")}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/channel/liveList/index.js'});require("pages/jd_live/components/channel/liveList/index.js");$gwx83_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_5 || [];
function gz$gwx83_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'btn-group'])
Z([[7],[3,'showReload']])
Z([[7],[3,'showBack']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_5=true;
var x=['./pages/jd_live/components/common/error/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_5_1()
var oHC=_n('view')
_rz(z,oHC,'class',0,e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,1,e,s,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(oHC,aJC)
if(_oz(z,2,e,s,gg)){aJC.wxVkey=1
}
lIC.wxXCkey=1
aJC.wxXCkey=1
_(r,oHC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/error/index.wxml'] = [$gwx83_XC_5, './pages/jd_live/components/common/error/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/error/index.wxml'] = $gwx83_XC_5( './pages/jd_live/components/common/error/index.wxml' );
	;__wxRoute = "pages/jd_live/components/common/error/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/error/index.js";define("pages/jd_live/components/common/error/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../bases/component"),o=e(require("../../../utils/jumpUtils")),i=e(require("../../../utils/mping")),r=require("../../../utils/liveRoomTools");new t.JDComponent({properties:{errMsg:{type:String,value:"直播太火爆啦，请稍后！"},showReload:{type:Boolean,value:!0},showBack:{type:Boolean,value:!0},liveRoomKey:{type:String,value:""}},data:{},methods:{reload:function(){this.triggerEvent("reload",{},{bubbles:!0,composed:!0})},back:function(){if(this.properties.liveRoomKey){var e=(0,r.getLiveId)(this.properties.liveRoomKey);i.default.click({eventId:"W_jdgwxcx_LiveAbnormalButton1",payload:{liveId:e}})}getCurrentPages().length>1?o.default.navigateBack({delta:1}):o.default.redirectToHome()}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/error/index.js'});require("pages/jd_live/components/common/error/index.js");$gwx83_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_6 || [];
function gz$gwx83_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[6],[[7],[3,'skuList']],[3,'length']]]])
Z([[7],[3,'batchSetRecycleData']])
Z([3,'product-inner'])
Z([[7],[3,'height']])
Z([a,[3,'exclusive-price-'],[[7],[3,'liveId']]])
Z([1,false])
Z([[7],[3,'scrollToIndex']])
Z([[7],[3,'recycleItems']])
Z([3,'sku'])
Z([[7],[3,'fixedNotice']])
Z([[6],[[7],[3,'item']],[3,'__index__']])
Z([[7],[3,'item']])
Z([[7],[3,'whiteBg']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_6=true;
var x=['./pages/jd_live/components/common/exclusive-price-panel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_6_1()
var eLC=_n('view')
_rz(z,eLC,'class',0,e,s,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,1,e,s,gg)){bMC.wxVkey=1
}
var oNC=_mz(z,'recycle-view',['scrollWithAnimation',-1,'scrollY',-1,'batch',2,'class',1,'height',2,'id',3,'refresherEnabled',4,'scrollToIndex',5],[],e,s,gg)
var xOC=_v()
_(oNC,xOC)
var oPC=function(cRC,fQC,hSC,gg){
var cUC=_n('recycle-item')
var oVC=_mz(z,'snapup-product',['fixedNotice',10,'position',1,'product',2,'whiteBg',3],[],cRC,fQC,gg)
_(cUC,oVC)
_(hSC,cUC)
return hSC
}
xOC.wxXCkey=4
_2z(z,8,oPC,e,s,gg,xOC,'item','index','sku')
_(eLC,oNC)
bMC.wxXCkey=1
_(r,eLC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/exclusive-price-panel/index.wxml'] = [$gwx83_XC_6, './pages/jd_live/components/common/exclusive-price-panel/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/exclusive-price-panel/index.wxml'] = $gwx83_XC_6( './pages/jd_live/components/common/exclusive-price-panel/index.wxml' );
	;__wxRoute = "pages/jd_live/components/common/exclusive-price-panel/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/exclusive-price-panel/index.js";define("pages/jd_live/components/common/exclusive-price-panel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=function(){function e(e,t){var i=[],r=!0,n=!1,a=void 0;try{for(var o,u=e[Symbol.iterator]();!(r=(o=u.next()).done)&&(i.push(o.value),!t||i.length!==t);r=!0);}catch(e){n=!0,a=e}finally{try{!r&&u.return&&u.return()}finally{if(n)throw a}}return i}return function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),i=require("../../../../../bases/component"),r=e(require("../../../self_npm/@jd/mp-recycle-view/index")),n=e(require("../../../self_npm/miniprogram-computed/index"));new i.JDComponent({behaviors:[n.default],properties:{liveId:{type:String,value:""},skuList:{type:Array,value:[]},height:{type:Number,value:0},fixedNotice:{type:Boolean,value:!1},autoCalcHeight:{type:Boolean,value:!1},loading:{type:Boolean,value:!1},whiteBg:{type:Boolean,value:!1},targetSku:{type:String,value:""}},data:{list:[],scrollToIndex:0},lifetimes:{ready:function(){var e=this;this.properties.autoCalcHeight?this.createSelectorQuery().select(".container").boundingClientRect().select(".container").fields({computedStyle:["top"]}).exec(function(t){e.init(t)}):this.init()},detached:function(){this.ctx.destroy()}},methods:{init:function(e){var i=0;if(e){var n=t(e,2),a=n[0],o=n[1],u=void 0===o?{}:o,l=a.height,s=a.width,c=u.top,d=void 0===c?0:c;i=s,this.setData({height:l-parseInt(d.replace("px",""),10)})}var p=this.properties,h=p.liveId,v=p.skuList,f=p.targetSku;this.ctx=(0,r.default)({id:"exclusive-price-"+h,dataKey:"recycleItems",page:this,itemSize:function(e){var t=e.historyLowest,r=e.marketPrice,n=void 0===r?{}:r,a=void 0;return a=t&&n.text?170.5:t?162.5:n.text?149.5:132,{width:i||this.transformRpx(375),height:a}}}),this.ctx.append(v),f&&this.setData({scrollToIndex:v.findIndex(function(e){return e.sku===f})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/exclusive-price-panel/index.js'});require("pages/jd_live/components/common/exclusive-price-panel/index.js");$gwx83_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_7 || [];
function gz$gwx83_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_7=true;
var x=['./pages/jd_live/components/common/image-loader/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/image-loader/index.wxml'] = [$gwx83_XC_7, './pages/jd_live/components/common/image-loader/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/image-loader/index.wxml'] = $gwx83_XC_7( './pages/jd_live/components/common/image-loader/index.wxml' );
	;__wxRoute = "pages/jd_live/components/common/image-loader/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/image-loader/index.js";define("pages/jd_live/components/common/image-loader/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../bases/component").JDComponent)({properties:{defaultImage:String,originalImage:String,mode:{type:String,value:"aspectFill"}},data:{finishLoadFlag:!1},methods:{finishLoad:function(){this.setData({finishLoadFlag:!0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/image-loader/index.js'});require("pages/jd_live/components/common/image-loader/index.js");$gwx83_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_8 || [];
function gz$gwx83_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'finishLoadFlag']]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_8=true;
var x=['./pages/jd_live/components/common/jfs-image/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_8_1()
var tYC=_v()
_(r,tYC)
if(_oz(z,0,e,s,gg)){tYC.wxVkey=1
}
tYC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/jfs-image/index.wxml'] = [$gwx83_XC_8, './pages/jd_live/components/common/jfs-image/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/jfs-image/index.wxml'] = $gwx83_XC_8( './pages/jd_live/components/common/jfs-image/index.wxml' );
	;__wxRoute = "pages/jd_live/components/common/jfs-image/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/jfs-image/index.js";define("pages/jd_live/components/common/jfs-image/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../self_npm/miniprogram-computed/index")),i=require("../../../utils/common");new e.JDComponent({options:{virtualHost:!0},externalClasses:["class"],behaviors:[t.default],properties:{src:{type:String},lazyLoad:{type:Boolean,value:!0},mode:{type:String,value:"scaleToFill"},width:{type:Number},height:{type:Number}},watch:{"src,width,height":function(e,t,s){e&&this._lastSrc!=e&&(this._lastSrc=e,this.setData({displaySrc:(0,i.getSmallUrl)(e,t,s||t)}))}},data:{displaySrc:"",finishLoadFlag:!1},methods:{onError:function(e){console.log("jfs-image:",e),this.setData({displaySrc:this.properties.src})},finishLoad:function(){this.setData({finishLoadFlag:!0})}},lifetimes:{}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/jfs-image/index.js'});require("pages/jd_live/components/common/jfs-image/index.js");$gwx83_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_9 || [];
function gz$gwx83_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/bg_27ecd880.png'])
Z([[7],[3,'poster']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_9=true;
var x=['./pages/jd_live/components/common/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_9_1()
var b1C=_mz(z,'image-loader',['defaultImage',0,'originalImage',1],[],e,s,gg)
_(r,b1C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/loading/index.wxml'] = [$gwx83_XC_9, './pages/jd_live/components/common/loading/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/loading/index.wxml'] = $gwx83_XC_9( './pages/jd_live/components/common/loading/index.wxml' );
	;__wxRoute = "pages/jd_live/components/common/loading/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/loading/index.js";define("pages/jd_live/components/common/loading/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../bases/component").JDComponent)({properties:{poster:{type:String,value:""},hide:{type:Boolean,value:!1}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/loading/index.js'});require("pages/jd_live/components/common/loading/index.js");$gwx83_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_10 || [];
function gz$gwx83_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'video-player '],[[7],[3,'fillMode']]])
Z([3,'video-player'])
Z([a,[3,'padding-top:'],[[6],[[7],[3,'safeArea']],[3,'top']],[3,'px;']])
Z([[7],[3,'poster']])
Z([[7],[3,'debugMode']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_10=true;
var x=['./pages/jd_live/components/common/player/live-player.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_10_1()
var x3C=_mz(z,'view',['class',0,'id',1,'style',1],[],e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,3,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,4,e,s,gg)){f5C.wxVkey=1
}
o4C.wxXCkey=1
f5C.wxXCkey=1
_(r,x3C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/player/live-player.wxml'] = [$gwx83_XC_10, './pages/jd_live/components/common/player/live-player.wxml'];else __wxAppCode__['pages/jd_live/components/common/player/live-player.wxml'] = $gwx83_XC_10( './pages/jd_live/components/common/player/live-player.wxml' );
	;__wxRoute = "pages/jd_live/components/common/player/live-player";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/player/live-player.js";define("pages/jd_live/components/common/player/live-player.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}(require("../../../../../common/localStorage")),i=require("../../../../../bases/component"),o=e(require("../../../self_npm/miniprogram-computed/index")),r=require("../../../utils/common"),a=e(require("./player-behavior")),n={CONNECTED_SERVER:2001,CONNECTED_RTMP:2002,RECEIVE_FIRST_IDR:2003,PLAY_START:2004,PLAY_PROGRESS:2005,PLAY_END:2006,PLAY_LOADING:2007,DECODE_START:2008,VIDEO_RESOLUTION_CHANGE:2009,NET_CLOSE_RETRY_FAILED:-2301,FETCH_SPEED_UP_LINK_FAILED:-2302,VIDEO_DECODE_FAILED:2101,AUDIO_EDCODE_FAILED:2102,NET_CLOSE_RETRYING:2103,UNSTABLE_NET:2104,PLAY_STUCK:2105,HARD_DECODE_TO_SOFT_DECODE:2106,VIDEO_DISCONTINUITY:2107},s={bubbles:!0,composed:!0};new i.JDComponent({options:{pureDataPattern:/^_/},behaviors:[o.default,a.default],properties:{},data:{debugMode:!1,globalIndex:0,debugInfo:{videoBitrate:0,audioBitrate:0,videoFPS:0,videoGOP:0,netSpeed:0,netJitter:0,videoWidth:0,videoHeight:0},debugPlayCOT:0,debugFirstIdrCOT:0,debugVideoAspectRatio:"0:0",debugStatusCode:[]},watch:{"_videoWidth, _videoHeight, _contairHeight":function(){this.changeVideoHeight()},src:function(){this.setData({canPlay:!1})}},methods:{hiddenPoster:function(){this.posterAnimation.opacity(0).step(),this.setData({posterAnimation:this.posterAnimation.export()})},statechange:function(e){var t=this.data.debugStatusCode,i=e.detail,o=i.code,r=i.message;t.push({code:o,message:r});var a={debugStatusCode:t,globalIndex:t.length-1};switch(o){case n.PLAY_LOADING:a.waiting=!0,this.playStartTime=Date.now();break;case n.PLAY_START:a.waiting=!1,a.canPlay=!0,a.debugPlayCOT=Date.now()-this.playStartTime,this.triggerEvent("play",null,s),this.hiddenPoster(),this.initMini();break;case n.PLAY_END:this.triggerEvent("playend",null,s),this.removeMini();break;case n.RECEIVE_FIRST_IDR:a.debugFirstIdrCOT=Date.now()-this.playStartTime,this.triggerEvent("receivefirstidr",null,s);break;case n.NET_CLOSE_RETRY_FAILED:a.waiting=!1,this.removeMini(),this.triggerEvent("playererror",{code:o,errMsg:"哎呀网络开小差啦，刷新试试吧~"},s);break;case n.NET_CLOSE_RETRYING:this.triggerEvent("retry",{code:o,message:r},s);break;case n.VIDEO_DECODE_FAILED:case n.AUDIO_EDCODE_FAILED:this.removeMini(),this.triggerEvent("playererror",{code:o,errMsg:"视频好像播放不了呢，刷新试一下哦~"},s)}this.setData(a)},error:function(e){console.error("live-player error:",e.detail.errMsg),this.removeMini(),this.triggerEvent("playererror",{errMsg:"视频好像播放不了呢，刷新试试吧~"},s)},netstatus:function(e){var t=e.detail.info,i=t.videoWidth,o=t.videoHeight,r=this.data,a=r._videoWidth,n=r._videoHeight;if(i!==a||o!==n){var d=this.getVideoAspectRatio(i,o);this.setData({_videoWidth:i,_videoHeight:o,debugVideoAspectRatio:d}),this.updateMiniInfo({screen:i>o?"1":"0"}),this.triggerEvent("aspectratiochange",{width:i,height:o,aspectRatio:d},s)}this.setData({debugInfo:e.detail.info})},debugTouchStart:function(){this.debugTouchStartTime=Date.now()},debugTouchEnd:function(){var e=this;Date.now()-this.debugTouchStartTime>6e3&&(this.debugTimerStart=!0,this.$setTimeout(function(){e.debugTimerStart=!1},3e4))},debugCloseStart:function(){this.debugCloseStartTime=Date.now()},debugCloseEnd:function(){Date.now()-this.debugCloseStartTime>6e3&&(this.setData({debugMode:!1}),t.set("jd-live-debug-mode",!1))},debugTouch:function(){this.debugTimerStart&&this.debugTouchCount<6?this.debugTouchCount+=1:this.debugTimerStart?(this.setData({debugMode:!0}),t.set("jd-live-debug-mode",!0)):this.debugTouchCount=0},testChangeSrc:function(){this.context.pause(),this.setData({src:"https://jdpull.jd.com/live/2317506_fhd.flv"})},getVideoAspectRatio:function(e,t){var i=e===Math.round(e),o=t===Math.round(t),a=1;return i&&o&&(a=(0,r.getGCD)(e,t)),0===a?"0:0":e/a+":"+t/a},initMini:function(){if(this.properties.showMini){var e=this.properties,i=e.src,o=e.poster,a=this.data,n=a._videoHeight,s=a._videoWidth,d=(0,r.getPagesList)(),u=d[d.length-1],h=u?u.route:"";console.log("init mini",s,n),this.miniInfo={src:i,poster:o,route:h,screen:s>n?"1":"0",type:"live"},t.set("jd-live-mini-player-info",this.miniInfo)}}},lifetimes:{ready:function(){var e=this;console.log("live ready"),this.getContairSize(),this.context=wx.createLivePlayerContext("myLive",this),this.triggerEvent("contextCreate",{context:this.context}),this.posterAnimation=wx.createAnimation({duration:500,timingFunction:"ease"}),this.debugTouchCount=0,t.get("jd-live-debug-mode",!1).then(function(t){e.setData({debugMode:t})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/player/live-player.js'});require("pages/jd_live/components/common/player/live-player.js");$gwx83_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_11 || [];
function gz$gwx83_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'playVideoBox ^^video-process-bar'])
Z([3,'left'])
Z([3,'right'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_11=true;
var x=['./pages/jd_live/components/common/player/progress-bar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_11_1()
var h7C=_n('view')
_rz(z,h7C,'class',0,e,s,gg)
var o8C=_n('slot')
_rz(z,o8C,'name',1,e,s,gg)
_(h7C,o8C)
var c9C=_n('slot')
_rz(z,c9C,'name',2,e,s,gg)
_(h7C,c9C)
_(r,h7C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/player/progress-bar.wxml'] = [$gwx83_XC_11, './pages/jd_live/components/common/player/progress-bar.wxml'];else __wxAppCode__['pages/jd_live/components/common/player/progress-bar.wxml'] = $gwx83_XC_11( './pages/jd_live/components/common/player/progress-bar.wxml' );
	;__wxRoute = "pages/jd_live/components/common/player/progress-bar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/player/progress-bar.js";define("pages/jd_live/components/common/player/progress-bar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(){function e(e,t){var r=[],i=!0,n=!1,a=void 0;try{for(var o,s=e[Symbol.iterator]();!(i=(o=s.next()).done)&&(r.push(o.value),!t||r.length!==t);i=!0);}catch(e){n=!0,a=e}finally{try{!i&&s.return&&s.return()}finally{if(n)throw a}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),t=require("../../../../../bases/component"),r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../self_npm/miniprogram-computed/index"));new t.JDComponent({options:{multipleSlots:!0,pureDataPattern:/^_/},behaviors:[r.default],properties:{paused:{type:Boolean,value:!1},currentTime:{type:Number,value:0},duration:{type:Number,value:0}},data:{changeTime:0,draggingStartX:0,hideContorls:!1,_searching:!1,videoTimeStart:"00:00",videoTimeEnd:"00:00",videoProgressPercent:"0%"},watch:{currentTime:function(e){this.data._searching||this.setData({changeTime:e})},duration:function(e){!this.hasHour&&e>=3600&&(this.hasHour=!0,this.updateProcessWidth()),this.setData({videoTimeEnd:this.secToTimer(e)})},"changeTime, duration":function(e,t){0===t?this.setData({videoProgressPercent:"0%"}):this.setData({videoTimeStart:this.secToTimer(e),videoProgressPercent:e/t*100+"%"})}},methods:{secToTimer:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;if(e===1/0)return"";var t=Math.floor(e/3600),r=Math.floor(e/60)%60,i=Math.floor(e%60),n=t<10?"0"+t:String(t),a=r<10?"0"+r:String(r),o=i<10?"0"+i:String(i);return(this.hasHour?n+":":"")+a+":"+o},setProgress:function(e){var t=(e-this.progressRect.left)/this.progressRect.width;t<0?t=0:t>1&&(t=1),this.setData({_searching:!0,changeTime:this.data.duration*t})},searchTime:function(){this.setData({_searching:!0})},moveDragging:function(t){var r=e(t.changedTouches,1)[0];this.setProgress(r.clientX)},commitTimeChange:function(){var e=this;this.setData({_searching:!1}),wx.nextTick(function(){e.triggerEvent("timeChange",{value:e.data.changeTime})})},handleProgressClick:function(e){var t=this,r=e.detail.x-8;this.setProgress(r),wx.nextTick(function(){t.triggerEvent("timeChange",{value:t.data.changeTime})})},slider1change:function(e){console.log(e.detail)},togglePlaying:function(){this.triggerEvent("togglePlaying")},updateProcessWidth:function(){var t=this;this.createSelectorQuery().select("#progress").boundingClientRect().exec(function(r){var i=e(r,1)[0];t.progressRect=i})}},lifetimes:{attached:function(){console.log("p-attached"),this.hasHour=this.properties.duration>=3600},ready:function(){console.log("p-ready"),this.updateProcessWidth()}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/player/progress-bar.js'});require("pages/jd_live/components/common/player/progress-bar.js");$gwx83_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_12 || [];
function gz$gwx83_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showControl']])
Z([3,'seekPlayTime'])
Z([3,'togglePlaying'])
Z([3,'video-progress'])
Z([[7],[3,'currentTime']])
Z([[7],[3,'duration']])
Z([[7],[3,'isPaused']])
Z([3,'left'])
Z(z[7])
Z([3,'right'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_12=true;
var x=['./pages/jd_live/components/common/player/video-player.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_12_1()
var lAD=_v()
_(r,lAD)
if(_oz(z,0,e,s,gg)){lAD.wxVkey=1
var aBD=_mz(z,'progress-bar',['bind:timeChange',1,'bind:togglePlaying',1,'class',2,'currentTime',3,'duration',4,'paused',5],[],e,s,gg)
var tCD=_n('view')
_rz(z,tCD,'slot',7,e,s,gg)
var eDD=_n('slot')
_rz(z,eDD,'name',8,e,s,gg)
_(tCD,eDD)
_(aBD,tCD)
var bED=_n('view')
_rz(z,bED,'slot',9,e,s,gg)
var oFD=_n('slot')
_rz(z,oFD,'name',10,e,s,gg)
_(bED,oFD)
_(aBD,bED)
_(lAD,aBD)
}
lAD.wxXCkey=1
lAD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/player/video-player.wxml'] = [$gwx83_XC_12, './pages/jd_live/components/common/player/video-player.wxml'];else __wxAppCode__['pages/jd_live/components/common/player/video-player.wxml'] = $gwx83_XC_12( './pages/jd_live/components/common/player/video-player.wxml' );
	;__wxRoute = "pages/jd_live/components/common/player/video-player";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/player/video-player.js";define("pages/jd_live/components/common/player/video-player.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e.default=t,e}(require("../../../../../common/localStorage")),i=require("../../../../../bases/component"),n=t(require("../../../self_npm/miniprogram-computed/index")),o=require("../../../utils/common"),a=t(require("./player-behavior")),s={bubbles:!0,composed:!0};new i.JDComponent({options:{multipleSlots:!0,styleIsolation:"apply-shared",pureDataPattern:/^_/},behaviors:[n.default,a.default],properties:{showControl:{type:Boolean,value:!0},initialTime:{type:Number,value:0}},data:{currentTime:0,duration:0,isPaused:!0,playBtnAnimation:null},watch:{"_videoWidth, _videoHeight, _contairHeight":function(){this.changeVideoHeight()},src:function(){this.setData({canPlay:!1})}},methods:{onLoadMetaData:function(t){this.hiddenPoster();var e=t.detail.width||1920,i=t.detail.height||1080;this.setData({canPlay:!0,waiting:!1,_videoWidth:e,_videoHeight:i}),this.updateMiniInfo({screen:e>i?"1":"0"})},onTimeUpdate:function(t){var e={currentTime:t.detail.currentTime,duration:t.detail.duration};this.data.waiting&&e.currentTime>this._seekTime&&(e.waiting=!1),this.updateMiniInfo({current:e.currentTime}),this.setData(e)},onPlay:function(){this.setData({isPaused:!1,waiting:!1}),console.log("play"),this.playBtnHide(),this.initMini(),this.triggerEvent("play",null,s)},onPause:function(){this.playBtnShow(),this.setData({isPaused:!0,waiting:!1}),this.removeMini(),this.triggerEvent("paused",null,s)},onWaiting:function(){this.setData({waiting:!0})},onSeekComplete:function(){this.setData({waiting:!1})},onPlayEnd:function(){console.log("video c playend"),this.context.seek(0),this.removeMini(),this.triggerEvent("playend",null,s)},requestFullScreen:function(){console.log("requestFullScreen"),this.context.requestFullScreen()},togglePlaying:function(){this.data.isPaused?this.play():this.pause()},seekPlayTime:function(t){this._seekTime=t.detail.value,this.context.seek(t.detail.value)},videoErrorCallback:function(t){this.triggerEvent("error",t.detail,s)},hiddenPoster:function(){this.posterAnimation.opacity(0).step(),this.setData({posterAnimation:this.posterAnimation.export()})},playBtnShow:function(){this.playBtnAnimation.scale(1).opacity(1).step(),this.setData({playBtnAnimation:this.playBtnAnimation.export()})},playBtnHide:function(){this.playBtnAnimation.scale(1.5).opacity(0).step(),this.setData({playBtnAnimation:this.playBtnAnimation.export()})},onEventTest:function(t,e){console.log(t,e)},initMini:function(){if(this.properties.showMini){var t=this.properties,i=t.src,n=t.poster,a=this.data,s=a._videoHeight,r=a._videoWidth,l=(0,o.getPagesList)(),c=l[l.length-1],u=c?c.route:"";this.miniInfo={src:i,poster:n,route:u,screen:r>s?"1":"0",type:"video"},e.set("jd-live-mini-player-info",this.miniInfo)}}},lifetimes:{ready:function(){console.log("video ready",this.properties.src),this.context=wx.createVideoContext("myVideo",this),this.playBtnAnimation=wx.createAnimation({duration:500,timingFunction:"ease"}),this.posterAnimation=wx.createAnimation({duration:500,timingFunction:"ease"}),this._seekTime=0,this.setData({isPaused:!this.properties.autoPlay,waiting:this.properties.autoPlay}),this.properties.autoPlay||this.playBtnShow(),this.getContairSize(),this.triggerEvent("contextCreate",{context:this.context})},detached:function(){console.log("video detached")},created:function(){console.log("video created")},attached:function(){console.log("video attached")},moved:function(){console.log("video moved")}},pageLifetimes:{show:function(){var t=e.getSync("jd-live-mini-player-info");if(t){var i=this.properties.src,n=this.properties.currentTime,o=t.src,a=t.current;i===o&&n<a&&0!==n&&this.context.seek(a)}}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/player/video-player.js'});require("pages/jd_live/components/common/player/video-player.js");$gwx83_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_13 || [];
function gz$gwx83_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gotoProduct'])
Z([3,'explain-popcard_body'])
Z([[2,'&&'],[[6],[[7],[3,'popupSkuCardV1']],[3,'decorationInfo']],[[2,'>'],[[7],[3,'coupStatus']],[[2,'-'],[1,1]]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showCount']],[[2,'=='],[[6],[[6],[[7],[3,'popupSkuCardV1']],[3,'decorationInfo']],[3,'decorationInfoType']],[1,1]]],[[2,'||'],[[2,'=='],[[7],[3,'coupStatus']],[1,1]],[[2,'=='],[[7],[3,'coupStatus']],[1,2]]]])
Z([3,'explain-popcard_body__skupic'])
Z([[6],[[7],[3,'popupSkuCardV1']],[3,'imgTag']])
Z([3,'skupic-sort'])
Z([[6],[[6],[[7],[3,'popupSkuCardV1']],[3,'imgTag']],[3,'tagContent']])
Z([[2,'=='],[[6],[[7],[3,'popupSkuCardV1']],[3,'explainStatus']],[1,3]])
Z([[2,'&&'],[[6],[[7],[3,'popupSkuCardV1']],[3,'businessTag']],[[6],[[6],[[7],[3,'popupSkuCardV1']],[3,'businessTag']],[3,'businessUrl']]])
Z([[2,'&&'],[[6],[[7],[3,'popupSkuCardV1']],[3,'benefitTag']],[[2,'=='],[[6],[[6],[[7],[3,'popupSkuCardV1']],[3,'benefitTag']],[3,'benefitTagType']],[1,2]]])
Z([3,'explain-popcard_body__price'])
Z([3,'content-price-area'])
Z([[12],[[6],[[7],[3,'format']],[3,'isPrice']],[[5],[[6],[[7],[3,'popupSkuCardV1']],[3,'price']]]])
Z([[2,'!=='],[[12],[[6],[[7],[3,'format']],[3,'getDecimal']],[[5],[[6],[[7],[3,'popupSkuCardV1']],[3,'price']]]],[1,'00']])
Z([[2,'||'],[[2,'=='],[[7],[3,'coupStatus']],[[2,'-'],[1,1]]],[[2,'=='],[[7],[3,'coupStatus']],[1,2]]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_13=true;
var x=['./pages/jd_live/components/common/popcard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_13_1()
var oHD=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var fID=_v()
_(oHD,fID)
if(_oz(z,2,e,s,gg)){fID.wxVkey=1
var hKD=_v()
_(fID,hKD)
if(_oz(z,3,e,s,gg)){hKD.wxVkey=1
}
hKD.wxXCkey=1
}
var oLD=_n('view')
_rz(z,oLD,'class',4,e,s,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,5,e,s,gg)){cMD.wxVkey=1
var lOD=_n('view')
_rz(z,lOD,'class',6,e,s,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,7,e,s,gg)){aPD.wxVkey=1
}
var tQD=_v()
_(lOD,tQD)
if(_oz(z,8,e,s,gg)){tQD.wxVkey=1
}
aPD.wxXCkey=1
tQD.wxXCkey=1
_(cMD,lOD)
}
var oND=_v()
_(oLD,oND)
if(_oz(z,9,e,s,gg)){oND.wxVkey=1
}
cMD.wxXCkey=1
oND.wxXCkey=1
_(oHD,oLD)
var cJD=_v()
_(oHD,cJD)
if(_oz(z,10,e,s,gg)){cJD.wxVkey=1
}
var eRD=_n('view')
_rz(z,eRD,'class',11,e,s,gg)
var oTD=_n('view')
_rz(z,oTD,'class',12,e,s,gg)
var xUD=_v()
_(oTD,xUD)
if(_oz(z,13,e,s,gg)){xUD.wxVkey=1
var oVD=_v()
_(xUD,oVD)
if(_oz(z,14,e,s,gg)){oVD.wxVkey=1
}
oVD.wxXCkey=1
}
else{xUD.wxVkey=2
}
xUD.wxXCkey=1
_(eRD,oTD)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,15,e,s,gg)){bSD.wxVkey=1
}
bSD.wxXCkey=1
_(oHD,eRD)
fID.wxXCkey=1
cJD.wxXCkey=1
_(r,oHD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/popcard/index.wxml'] = [$gwx83_XC_13, './pages/jd_live/components/common/popcard/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/popcard/index.wxml'] = $gwx83_XC_13( './pages/jd_live/components/common/popcard/index.wxml' );
	;__wxRoute = "pages/jd_live/components/common/popcard/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/popcard/index.js";define("pages/jd_live/components/common/popcard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){return e>70?6e4:e>40?3e4:e>20?1e4:e>10?5e3:1e3}var i=require("../../../../../bases/component"),o=e(require("../../../utils/jumpUtils")),n=e(require("../../../utils/mping")),u=require("../../../api/common"),r=require("../../../utils/util"),a=e(require("../../../self_npm/miniprogram-computed/index")),s=require("../../../../../common/utils"),c=e(require("../../../utils/loginUtils")),d=require("../../../utils/common"),p=e(require("../../../utils/format.js"));new i.JDComponent({behaviors:[a.default],properties:{popupSkuCardV1:{type:Object,value:{}},live:{type:Object,value:{}}},data:{coupStatus:-1,currentTime:r.LiveDate.serverNow(),countdown:0,showCount:!1,priceStyle:{}},watch:{popupSkuCardV1:function(){this.initData()}},computed:{showCount:function(e){var t=e.countdown;return t>0&&t<=86400}},lifetimes:{ready:function(){},detached:function(){this.$clearTimeout(this.countdownTimer)}},methods:{initData:function(){this.$clearTimeout(this.countdownTimer);var e=this.properties.popupSkuCardV1,t=(void 0===e?{}:e)||{},i=t.decorationInfo,o=void 0===i?{}:i,n=t.startTime,u=t.endTime,r=t.couponSoldOut,a=t.benefitTag,s=void 0===a?{}:a,c=o.decorationInfoType,d=o.couponStatus,p=-1;if(2==s.benefitTagType)if(1==r)p=4;else{if(1==c&&n&&u)return void this.setCountDown(n,u);2==c&&(p=0==d?0:2)}console.log("》======coupStatus",p),this.setData({coupStatus:p,countdown:0}),this.setPrice(p)},setCountDown:function(e,i){var o=this,n=r.LiveDate.serverNow();if(e&&i){var u=Math.round((i-n)/1e3),a=Math.round((e-n)/1e3),s=-1,c=0;a>0&&a>=86400?(s=0,c=a):a>0?(s=1,c=a):u>0?(s=2,c=u):s=3,this.countdownTimer&&this.$clearTimeout(this.countdownTimer),this.setData({countdown:c,coupStatus:s});var d=0==s?t(c-86400):1e3;c>0&&3!=s&&(this.countdownTimer=this.$setTimeout(function(){o.countdownTimer=null,o.setCountDown(e,i)},d))}},gotoProduct:(0,s.debounce)(function(e){var t=this.properties,i=t.popupSkuCardV1,u=void 0===i?{}:i,a=t.live,s=void 0===a?{}:a,c=u.benefitTag,d=void 0===c?{}:c,p=u.decorationInfo,l=void 0===p?{}:p,f=u.couponJudgeTime,h=u.startTime,v=u.endTime,m=l.decorationInfoType,T=l.couponStatus,g=d.benefitTagType;n.default.click({eventId:"W_jdgwxcx_Liveroom_popupproductcardclick",store:{live:s},payload:{item:u}});var w=-1;if(2==g)if(1==m)if(0==f)w=2;else{var C=r.LiveDate.serverNow();w=C<h?1:C>v?3:2}else w=2==m?1==T?2:1:2;if(2==w)this.getCoupon();else if(1==w||3==w){var y=1==w?"直播专属优惠尚未开始，可以再看看～":"活动已结束，可以去看看其他优惠～";wx.showToast({title:y,icon:"none",duration:2500,mask:!0}),this.$setTimeout(function(){o.default.navigateToProduct(u)},2e3)}else o.default.navigateToProduct(u)},500,{leading:!0,trailing:!1}),getCoupon:function(){var e=this,t=this.properties.popupSkuCardV1,i=void 0===t?{}:t,n=i.coupon,r=void 0===n?{}:n;(0,u.liveShoppingBasketCouponWithEidToM)({receiveType:"1",activityKey:r.activityKey,channelType:r.channelType}).then(function(t){var n=t.code,u=t.subCode,r=t.data;0==n&&3==u?c.default.checkLogin().then(function(t){if(t)e.getCoupon();else{var i=encodeURIComponent((0,d.getCurrentPagePath)());o.default.redirectToLogin({returnPage:i}).then(function(){e.getCoupon()})}}):(wx.showToast({title:r||"专享券没抢到，请您休息一会再来吧~",icon:"none",duration:2500,mask:!0}),e.$setTimeout(function(){o.default.navigateToProduct(i)},2e3))}).catch(function(){wx.showToast({title:"专享券没抢到，请您休息一会再来吧~",icon:"none",duration:2500,mask:!0}),e.$setTimeout(function(){o.default.navigateToProduct(i)},2e3)})},setPrice:function(e){var t=this.properties.popupSkuCardV1,i=void 0===t?{}:t,o=60,n=i.price;if(p.default.isPrice(n)){var u={text:p.default.getInteger(n),size:14},r=0;"00"!==p.default.getDecimal(i.price)&&(r=this.measureTextWidth("."+p.default.getDecimal(n),8)),o-=r,this.adjustPriceContent(u,o)}else{var a={text:p.default.getNumber(n),size:12};this.adjustPriceContent(a,o)}},adjustPriceContent:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:8;this.measureTextWidth(e.text,e.size)>=t&&e.size>i?(e.size--,this.adjustPriceContent(e,t,i)):this.setData({priceStyle:{size:e.size}})},measureTextWidth:function(e,t){var i=wx.createCanvasContext("tempCanvas");return i.setFontSize(t),i.measureText(e).width}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/popcard/index.js'});require("pages/jd_live/components/common/popcard/index.js");$gwx83_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_14 || [];
function gz$gwx83_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'value']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_14=true;
var x=['./pages/jd_live/components/common/search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_14_1()
var cXD=_v()
_(r,cXD)
if(_oz(z,0,e,s,gg)){cXD.wxVkey=1
}
cXD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/search/index.wxml'] = [$gwx83_XC_14, './pages/jd_live/components/common/search/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/search/index.wxml'] = $gwx83_XC_14( './pages/jd_live/components/common/search/index.wxml' );
	;__wxRoute = "pages/jd_live/components/common/search/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/search/index.js";define("pages/jd_live/components/common/search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../bases/component").JDComponent)({properties:{value:{type:String}},data:{keyboardHeightFunc:0,keyboardHeightEvent:"0"},lifetimes:{ready:function(){}},methods:{onInput:function(e){var t=e.detail,n=t.value;n.length>20&&(wx.showToast({title:"最多只能搜索20个字符",icon:"none"}),t.value=n.slice(0,20)),this.triggerEvent("input",t)},onConfirm:function(e){var t=e.detail;this.triggerEvent("confirm",t)},onClear:function(){this.triggerEvent("input",{value:""})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/search/index.js'});require("pages/jd_live/components/common/search/index.js");$gwx83_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_15 || [];
function gz$gwx83_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[1,'product-item-right']],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'product']],[3,'sort']],[1,1]],[1,'no-border']]],[[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'blockInfo']],[3,'name']]]],[1,'disabled']]]])
Z([[6],[[7],[3,'product']],[3,'isOfficial']])
Z([3,'exclusive-price-notice'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'product']],[3,'promotionStatus']],[1,0]],[[7],[3,'fixedNotice']]])
Z([[6],[[7],[3,'product']],[3,'promotionStock']])
Z([3,'product-bottom_higher'])
Z([[7],[3,'product']])
Z(z[3])
Z([[2,'!'],[[12],[[6],[[7],[3,'format']],[3,'isPrice']],[[5],[[6],[[6],[[7],[3,'product']],[3,'promotionPrice']],[3,'text']]]]])
Z([[2,'==='],[[6],[[7],[3,'product']],[3,'promotionStatus']],[1,1]])
Z([3,'triggerTrade'])
Z([3,'action-btn action-btn_ing'])
Z([[7],[3,'showCountdown']])
Z([[2,'==='],[[6],[[7],[3,'product']],[3,'promotionStatus']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_15=true;
var x=['./pages/jd_live/components/common/snapup-product/content/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_15_1()
var oZD=_n('view')
_rz(z,oZD,'class',0,e,s,gg)
var c1D=_v()
_(oZD,c1D)
if(_oz(z,1,e,s,gg)){c1D.wxVkey=1
}
var o2D=_n('view')
_rz(z,o2D,'class',2,e,s,gg)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,3,e,s,gg)){l3D.wxVkey=1
}
var a4D=_v()
_(o2D,a4D)
if(_oz(z,4,e,s,gg)){a4D.wxVkey=1
}
l3D.wxXCkey=1
a4D.wxXCkey=1
_(oZD,o2D)
var t5D=_n('view')
_rz(z,t5D,'class',5,e,s,gg)
var b7D=_n('price')
_rz(z,b7D,'product',6,e,s,gg)
_(t5D,b7D)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,7,e,s,gg)){e6D.wxVkey=1
}
else if(_oz(z,8,e,s,gg)){e6D.wxVkey=2
}
else if(_oz(z,9,e,s,gg)){e6D.wxVkey=3
var o8D=_mz(z,'view',['catch:tap',10,'class',1],[],e,s,gg)
var x9D=_v()
_(o8D,x9D)
if(_oz(z,12,e,s,gg)){x9D.wxVkey=1
}
x9D.wxXCkey=1
_(e6D,o8D)
}
else if(_oz(z,13,e,s,gg)){e6D.wxVkey=4
}
else{e6D.wxVkey=5
}
e6D.wxXCkey=1
_(oZD,t5D)
c1D.wxXCkey=1
_(r,oZD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/snapup-product/content/index.wxml'] = [$gwx83_XC_15, './pages/jd_live/components/common/snapup-product/content/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/snapup-product/content/index.wxml'] = $gwx83_XC_15( './pages/jd_live/components/common/snapup-product/content/index.wxml' );
	;__wxRoute = "pages/jd_live/components/common/snapup-product/content/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/snapup-product/content/index.js";define("pages/jd_live/components/common/snapup-product/content/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../bases/component"),o=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../self_npm/miniprogram-computed/index")),e=require("../../../../../../common/fe_helper"),n=require("../../../../config/global"),i=require("../../../../utils/util");new t.JDComponent({options:{virtualHost:!0},behaviors:[o.default],properties:{product:{type:Object,value:{}},fixedNotice:{type:Boolean,value:!1}},computed:{countdown:function(t){var o=t.product.promotionEnd-t.currentTime;return Math.round(o/1e3)},noticeCountdown:function(t){var o=t.product.promotionStart-t.currentTime;return Math.round(o/1e3)},blockInfo:function(t){var o=t.product,e=o.type;return 0!==o.isJumpSkuDetail?{name:"此商品",allowJump:!1}:n.SKU_TYPE_BLOCK["type_"+e]||{allowJump:!0}}},watch:{product:function(){this.initData()},currentTime:function(){var t=this;this.$clearTimeout(this.countdownTimer),this.countdownTimer=this.$setTimeout(function(){t.setData({currentTime:(0,e.getServerTime)()})},1e3)},countdown:function(t){var o=this.data.product;t<=0&&1===o.promotionStatus&&(this.setData({showCountdown:!1}),this.triggerEvent("changestatus",2))},noticeCountdown:function(t){var o=this.data.product;t<=0&&0===o.promotionStatus&&(this.setData({showNoticeCountdown:!1}),this.triggerEvent("changestatus",1))}},data:{countDownTime:"",noticeTime:"",currentTime:i.LiveDate.serverNow(),showCountdown:!1,showNoticeCountdown:!1,countdown:0},lifetimes:{ready:function(){this.initData()},detached:function(){this.countdownTimer&&this.$clearTimeout(this.countdownTimer)}},methods:{initData:function(){var t=i.LiveDate.serverNow(),o=this.data,e=o.product,n=o.fixedNotice,r=e.promotionStart,u=e.promotionEnd,a={currentTime:t};if(!n){var c=u-t,s=r-t;c>1e3&&c<864e5&&(a.showCountdown=!0),s>1e3&&s<864e5&&(a.showNoticeCountdown=!0),this.setData(a)}},noop:function(){},triggerTrade:function(){this.triggerEvent("gotrade")}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/snapup-product/content/index.js'});require("pages/jd_live/components/common/snapup-product/content/index.js");$gwx83_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_16 || [];
function gz$gwx83_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'product-item-price'])
Z([3,'product-item-normal'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'product']],[3,'promotionPrice']],[3,'isStrikeThru']],[1,'product-item-underline']])
Z([a,[3,'color: '],[[6],[[6],[[7],[3,'product']],[3,'promotionPrice']],[3,'textColor']]])
Z([[12],[[6],[[7],[3,'format']],[3,'isPrice']],[[5],[[6],[[6],[[7],[3,'product']],[3,'promotionPrice']],[3,'text']]]])
Z([[2,'!=='],[[12],[[6],[[7],[3,'format']],[3,'getDecimal']],[[5],[[6],[[6],[[7],[3,'product']],[3,'promotionPrice']],[3,'text']]]],[1,'00']])
Z([[2,'&&'],[[12],[[6],[[7],[3,'format']],[3,'isPrice']],[[5],[[6],[[6],[[7],[3,'product']],[3,'promotionPrice']],[3,'text']]]],[[6],[[6],[[7],[3,'product']],[3,'promotionPriceTag']],[3,'text']]])
Z(z[1])
Z([[6],[[6],[[7],[3,'product']],[3,'marketPrice']],[3,'text']])
Z(z[5])
Z([[6],[[6],[[7],[3,'product']],[3,'marketPriceTag']],[3,'tagImg']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_16=true;
var x=['./pages/jd_live/components/common/snapup-product/content/price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_16_1()
var fAE=_n('view')
_rz(z,fAE,'class',0,e,s,gg)
var cBE=_n('view')
_rz(z,cBE,'class',1,e,s,gg)
var oDE=_mz(z,'span',['class',2,'style',1],[],e,s,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,4,e,s,gg)){cEE.wxVkey=1
var oFE=_v()
_(cEE,oFE)
if(_oz(z,5,e,s,gg)){oFE.wxVkey=1
}
oFE.wxXCkey=1
}
else{cEE.wxVkey=2
}
cEE.wxXCkey=1
_(cBE,oDE)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,6,e,s,gg)){hCE.wxVkey=1
}
hCE.wxXCkey=1
_(fAE,cBE)
var lGE=_n('view')
_rz(z,lGE,'class',7,e,s,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,8,e,s,gg)){aHE.wxVkey=1
var eJE=_v()
_(aHE,eJE)
if(_oz(z,9,e,s,gg)){eJE.wxVkey=1
}
eJE.wxXCkey=1
}
var tIE=_v()
_(lGE,tIE)
if(_oz(z,10,e,s,gg)){tIE.wxVkey=1
}
aHE.wxXCkey=1
tIE.wxXCkey=1
_(fAE,lGE)
_(r,fAE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/snapup-product/content/price/index.wxml'] = [$gwx83_XC_16, './pages/jd_live/components/common/snapup-product/content/price/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/snapup-product/content/price/index.wxml'] = $gwx83_XC_16( './pages/jd_live/components/common/snapup-product/content/price/index.wxml' );
	;__wxRoute = "pages/jd_live/components/common/snapup-product/content/price/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/snapup-product/content/price/index.js";define("pages/jd_live/components/common/snapup-product/content/price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../../../bases/component").JDComponent)({options:{virtualHost:!0},properties:{product:{type:Object,value:{}}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/snapup-product/content/price/index.js'});require("pages/jd_live/components/common/snapup-product/content/price/index.js");$gwx83_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_17 || [];
function gz$gwx83_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'debounceDetail'])
Z([a,[3,'product-item '],[[2,'?:'],[[7],[3,'whiteBg']],[1,'white-bg'],[1,'']]])
Z([3,'product-item-left'])
Z([3,'product-item-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'product']],[3,'img']])
Z([3,'236'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'product']],[3,'promotionStatus']],[1,2]],[[2,'==='],[[6],[[7],[3,'product']],[3,'promotionStatus']],[1,4]]])
Z([3,'debounceTrade'])
Z([3,'updateStatus'])
Z([[7],[3,'fixedNotice']])
Z([[7],[3,'live']])
Z([[7],[3,'product']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_17=true;
var x=['./pages/jd_live/components/common/snapup-product/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_17_1()
var oLE=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var xME=_n('view')
_rz(z,xME,'class',2,e,s,gg)
var fOE=_mz(z,'jd-image',['lazyLoad',-1,'class',3,'mode',1,'src',2,'width',3],[],e,s,gg)
_(xME,fOE)
var oNE=_v()
_(xME,oNE)
if(_oz(z,7,e,s,gg)){oNE.wxVkey=1
}
oNE.wxXCkey=1
_(oLE,xME)
var cPE=_mz(z,'content',['bind:gotrade',8,'bindchangestatus',1,'fixedNotice',2,'live',3,'product',4],[],e,s,gg)
_(oLE,cPE)
_(r,oLE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/snapup-product/index.wxml'] = [$gwx83_XC_17, './pages/jd_live/components/common/snapup-product/index.wxml'];else __wxAppCode__['pages/jd_live/components/common/snapup-product/index.wxml'] = $gwx83_XC_17( './pages/jd_live/components/common/snapup-product/index.wxml' );
	;__wxRoute = "pages/jd_live/components/common/snapup-product/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/snapup-product/index.js";define("pages/jd_live/components/common/snapup-product/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component"),o=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../self_npm/miniprogram-computed/index")),t=require("../../../../../common/utils"),i=require("../../../behaviors/exposureBP"),n=require("../../../config/global");new e.JDComponent({behaviors:[(0,i.exposureBP)(".product-item","exposure"),o.default],properties:{product:{type:Object,value:{}},position:{type:Number},fixedNotice:{type:Boolean,value:!1},whiteBg:{type:Boolean,value:!1}},options:{addGlobalClass:!1,virtualHost:!0},computed:{blockInfo:function(e){var o=e.product,t=o.type,i=o.isJumpSkuDetail;return 0!==(void 0===i?0:i)?{name:"此商品",allowJump:!1}:n.SKU_TYPE_BLOCK["type_"+t]||{allowJump:!0}}},data:{},methods:{exposure:function(){var e=this.properties,o=e.product,t=e.position,i={eventOption:{eventId:"WJDLive_List_PromoSkuExpo",payload:{item:o,position:t}},eventId:"WJDLive_List_PromoSkuExpo_"+o.sku+"_"+t};this.triggerEvent("exposure",i,{bubbles:!0,composed:!0})},updateStatus:function(e){console.log(e);var o=e.detail;this.setData({"product.promotionStatus":o})},debounceDetail:(0,t.debounce)(function(){var e=this.data,o=e.product,t=e.blockInfo,i={product:o,position:e.position};t.allowJump?this.triggerEvent("godetail",i,{bubbles:!0,composed:!0}):wx.showToast({title:"此渠道不支持购买"+t.name,icon:"none"})},500,{leading:!0,trailing:!1}),debounceTrade:(0,t.debounce)(function(){var e=this.data,o=e.product,t=e.blockInfo,i={product:o,position:e.position};t.name?wx.showToast({title:"此渠道不支持购买"+t.name,icon:"none"}):this.triggerEvent("gotrade",i,{bubbles:!0,composed:!0})},500,{leading:!0,trailing:!1})}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/snapup-product/index.js'});require("pages/jd_live/components/common/snapup-product/index.js");$gwx83_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_18 || [];
function gz$gwx83_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'live']])
Z([[7],[3,'pullFlow']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_18=true;
var x=['./pages/jd_live/components/liveRoom/closed/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_18_1()
var oRE=_mz(z,'status-bar',['live',0,'pullFlow',1],[],e,s,gg)
_(r,oRE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/closed/index.wxml'] = [$gwx83_XC_18, './pages/jd_live/components/liveRoom/closed/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/closed/index.wxml'] = $gwx83_XC_18( './pages/jd_live/components/liveRoom/closed/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/closed/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/closed/index.js";define("pages/jd_live/components/liveRoom/closed/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../bases/component"),i=e(require("../../../self_npm/miniprogram-computed/index")),a=require("../../../api/common"),n=e(require("../live-behavior")),o=e(require("../../../utils/jumpUtils"));new t.JDComponent({behaviors:[i.default,n.default],properties:{pullFlow:{type:Object,value:{}},liveId:{type:String,value:""}},data:{recommendList:[],live:{}},watch:{show:function(e){e&&this.getShareInfo(),e&&this.player?this.player.play():this.player&&this.player.pause()},live:function(e){e.liveId&&this.data.show&&this.getShareInfo()}},lifetimes:{created:function(){},attached:function(){this.properties.liveId},ready:function(){},moved:function(){},detached:function(){}},methods:{fetchRecommendList:function(e){var t=this,i={liveId:e};(0,a.liveRecommendListToM)(i).then(function(e){var i=e.code,n=e.subCode,o=e.data;i===a.SUCCESS_CODE&&n===a.SUCCESS_CODE&&t.setData({recommendList:o})})},goBack:function(){getCurrentPages().length>1?o.default.navigateBack({delta:1}):o.default.redirectToHome()}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/closed/index.js'});require("pages/jd_live/components/liveRoom/closed/index.js");$gwx83_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_19 || [];
function gz$gwx83_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'height: 100vh'])
Z([[7],[3,'live']])
Z([[7],[3,'pullFlow']])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'pullFlow']],[3,'screen']],[1,0]],[1,'fill'],[1,'contain']])
Z([3,'video'])
Z([[6],[[7],[3,'pullFlow']],[3,'blurredImg']])
Z([[7],[3,'safeArea']])
Z([[7],[3,'showMini']])
Z([[7],[3,'videoUrl']])
Z([3,'left'])
Z(z[9])
Z([[6],[[7],[3,'product']],[3,'sku']])
Z(z[1])
Z([[7],[3,'product']])
Z([3,'right'])
Z(z[14])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_19=true;
var x=['./pages/jd_live/components/liveRoom/explain/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_19_1()
var oTE=_n('view')
_rz(z,oTE,'style',0,e,s,gg)
var lUE=_mz(z,'status-bar',['live',1,'pullFlow',1],[],e,s,gg)
_(oTE,lUE)
var aVE=_mz(z,'player',['autoPlay',-1,'fillMode',3,'mode',1,'poster',2,'safeArea',3,'showMini',4,'src',5],[],e,s,gg)
var tWE=_mz(z,'view',['class',9,'slot',1],[],e,s,gg)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,11,e,s,gg)){eXE.wxVkey=1
var bYE=_mz(z,'pop-card',['live',12,'popCard',1],[],e,s,gg)
_(eXE,bYE)
}
eXE.wxXCkey=1
eXE.wxXCkey=3
_(aVE,tWE)
var oZE=_mz(z,'view',['class',14,'slot',1],[],e,s,gg)
var x1E=_n('share')
_(oZE,x1E)
_(aVE,oZE)
_(oTE,aVE)
_(r,oTE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/explain/index.wxml'] = [$gwx83_XC_19, './pages/jd_live/components/liveRoom/explain/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/explain/index.wxml'] = $gwx83_XC_19( './pages/jd_live/components/liveRoom/explain/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/explain/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/explain/index.js";define("pages/jd_live/components/liveRoom/explain/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var i=require("../../../../../bases/component"),t=e(require("../../../self_npm/miniprogram-computed/index")),n=e(require("../../../utils/jumpUtils")),a=e(require("../../../utils/mping")),o=e(require("../../../emitter/index")),r=require("../../../utils/common");new i.JDComponent({behaviors:[t.default],properties:{pullFlow:{type:Object,value:{}},liveId:{type:String,value:""},live:{type:Object,value:{}},product:{type:Object,value:{}},videoUrl:{type:String,value:""}},data:{safeArea:{top:0},showMini:!0},lifetimes:{ready:function(){this.changeShowMini=this.changeShowMini.bind(this),o.default.on("changeShowMini",this.changeShowMini),this.initSafeArea()},detached:function(){o.default.off("changeShowMini",this.changeShowMini)}},pageLifetimes:{show:function(){o.default.trigger("changeShowMini",!0)}},methods:{initSafeArea:function(){if("1"===this.properties.pullFlow.screen){var e=wx.getMenuButtonBoundingClientRect(),i=e.top,t=e.height;this.setData({"safeArea.top":i+t+40})}},goBack:function(e){var i=(0,r.getPagesList)(),t=i[i.length-2],o=void 0;if(t&&n.default.checkUrl("liveroom",t.route))o=n.default.navigateBack({delta:1});else{var l=this.data.pullFlow,u=l.liveId,s=l.blurredImg;o=n.default.redirectToLiveRoom({liveId:u,blurredImg:s})}a.default.click({eventId:"WJDLive_ExplainVideo_ReturnToLive",store:{live:this.properties.live},target:o,event:e})},changeShowMini:function(e){this.setData({showMini:e})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/explain/index.js'});require("pages/jd_live/components/liveRoom/explain/index.js");$gwx83_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_20 || [];
function gz$gwx83_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'historyList']],[3,'length']],[1,0]])
Z([[7],[3,'poster']])
Z([[2,'!'],[[7],[3,'notMobile']]])
Z([3,'changePage'])
Z([3,'swiper'])
Z([3,'500'])
Z([3,'easeOutCubic'])
Z([3,'true'])
Z([3,'liveRoomKey'])
Z([[7],[3,'historyList']])
Z([3,'*this'])
Z([[2,'&&'],[[2,'<'],[[2,'-'],[[7],[3,'current']],[[7],[3,'index']]],[1,2]],[[2,'<'],[[2,'-'],[[7],[3,'index']],[[7],[3,'current']]],[1,2]]])
Z([[9],[[9],[[9],[[8],'pullFlow',[[6],[[7],[3,'lives']],[[7],[3,'liveRoomKey']]]],[[8],'liveRoomKey',[[7],[3,'liveRoomKey']]]],[[8],'show',[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]]]],[[8],'errMsg',[[7],[3,'errMsg']]]])
Z([3,'LiveRoom'])
Z([[6],[[7],[3,'historyList']],[[7],[3,'current']]])
Z([[9],[[9],[[9],[[8],'pullFlow',[[6],[[7],[3,'lives']],[[6],[[7],[3,'historyList']],[[7],[3,'current']]]]],[[8],'liveRoomKey',[[6],[[7],[3,'historyList']],[[7],[3,'current']]]]],[[8],'show',[1,true]]],[[8],'errMsg',[[7],[3,'errMsg']]]])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_20=true;
var x=['./pages/jd_live/components/liveRoom/index.wxml','liveRoomTpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_20_1()
var f3E=e_[x[0]].i
_ai(f3E,x[1],e_,x[0],1,1)
var h5E=_mz(z,'loading',['hide',0,'poster',1],[],e,s,gg)
_(r,h5E)
var c4E=_v()
_(r,c4E)
if(_oz(z,2,e,s,gg)){c4E.wxVkey=1
var o6E=_mz(z,'swiper',['bindanimationfinish',3,'class',1,'duration',2,'easingFunction',3,'vertical',4],[],e,s,gg)
var c7E=_v()
_(o6E,c7E)
var o8E=function(a0E,l9E,tAF,gg){
var bCF=_n('swiper-item')
var oDF=_v()
_(bCF,oDF)
if(_oz(z,11,a0E,l9E,gg)){oDF.wxVkey=1
var xEF=_v()
_(oDF,xEF)
var oFF=_oz(z,13,a0E,l9E,gg)
var fGF=_gd(x[0],oFF,e_,d_)
if(fGF){
var cHF=_1z(z,12,a0E,l9E,gg) || {}
var cur_globalf=gg.f
xEF.wxXCkey=3
fGF(cHF,cHF,xEF,gg)
gg.f=cur_globalf
}
else _w(oFF,x[0],18,20)
}
else{oDF.wxVkey=2
}
oDF.wxXCkey=1
_(tAF,bCF)
return tAF
}
c7E.wxXCkey=2
_2z(z,9,o8E,e,s,gg,c7E,'liveRoomKey','index','*this')
_(c4E,o6E)
}
else{c4E.wxVkey=2
var hIF=_v()
_(c4E,hIF)
if(_oz(z,14,e,s,gg)){hIF.wxVkey=1
var oJF=_v()
_(hIF,oJF)
var cKF=_oz(z,16,e,s,gg)
var oLF=_gd(x[0],cKF,e_,d_)
if(oLF){
var lMF=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
oJF.wxXCkey=3
oLF(lMF,lMF,oJF,gg)
gg.f=cur_globalf
}
else _w(cKF,x[0],34,16)
}
hIF.wxXCkey=1
}
c4E.wxXCkey=1
f3E.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/index.wxml'] = [$gwx83_XC_20, './pages/jd_live/components/liveRoom/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/index.wxml'] = $gwx83_XC_20( './pages/jd_live/components/liveRoom/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/index.js";define("pages/jd_live/components/liveRoom/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(e[o]=i[o])}return e},i=require("../../../../bases/component"),o=require("../../api/common"),r=require("../../behaviors/pv"),a=e(require("../../utils/jumpUtils")),s=require("../../utils/common"),n=e(require("../../utils/mping")),l=require("../../utils/liveRoomTools");new i.JDComponent({options:{pureDataPattern:/^_/,styleIsolation:"shared"},behaviors:[(0,r.componentPV)("W_jdgwxcx_Live1","getMdPageParam")],properties:{option:{type:Object,value:{}}},data:{poster:"https://privatedomain.storage.jd.com/prod/miniprogram/assets/bg_27ecd880.png",backFlag:!1,current:0,lives:{},historyList:[],errMsg:"",notMobile:!1},lifetimes:{attached:function(){this.historySet=new Set,(0,s.isComputer)()&&this.setData({notMobile:!0})},ready:function(){var e=this.data.option,t=e.liveId,i=e.blurredImg,o=e.sku;this.init({liveId:t,blurredImg:i,sku:o,isNext:!0})},detached:function(){this.historySet.clear(),wx.removeStorageSync("mini-player-info")}},methods:{changePage:function(e){console.log(e.detail);var t=e.detail.current,i=this.data,o=i.historyList;i.current!==t&&(console.log("next",o.length-1,t),this.init({liveId:(0,l.getLiveId)(o[t]),isNext:t===o.length-1}),this.setData({current:t}))},init:function(e){var i=this,r=e.liveId,a=e.blurredImg,s=(e.isNext,e.sku),n=this.data.lives;a&&this.setData({poster:a}),(0,o.getImmedeatePlayToM)({liveId:r}).then(function(e){var a=e.code,d=e.subCode,u=e.data,h=(0,l.getLiveRoomKey)(r);a===o.SUCCESS_CODE&&d===o.SUCCESS_CODE&&u?n[h]=t({},u,{sku:s}):i.setData({errMsg:"直播间太火爆啦，请稍后再试"}),i.historySet.add(h),console.log("next",n,i.historySet),i.setData({historyList:Array.from(i.historySet),lives:n})})},changePullFlowData:function(e){var t=this.data.lives,i=e.detail.liveId;t[(0,l.getLiveRoomKey)(i)]=e.detail,this.setData({lives:t})},onReload:function(){var e=this.data,t=e.current,i=e.historyList,o=e.lives,r=e.option,s=o[i[t]]||r,n=s.liveId,l=s.blurredImg;a.default.redirectToLiveRoom({liveId:n,blurredImg:l})},getMdPageParam:function(){var e=this.data.option,i=e.liveId,o=e.authorId,r=e.origin,a=void 0===r?"999":r;return n.default.setPageParam("liveRoom",t({origin:"999"},this.data.option)),{liveId:i,authorId:o,origin:a}},setShareInfo:function(e){this.triggerEvent("updateshareinfo",e.detail)}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/index.js'});require("pages/jd_live/components/liveRoom/index.js");$gwx83_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_21 || [];
function gz$gwx83_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[7],[3,'liveBroadcast']]]],[[7],[3,'noticeShow']]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_21=true;
var x=['./pages/jd_live/components/liveRoom/live/announcement/announcement.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_21_1()
var tOF=_v()
_(r,tOF)
if(_oz(z,0,e,s,gg)){tOF.wxVkey=1
}
tOF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/announcement/announcement.wxml'] = [$gwx83_XC_21, './pages/jd_live/components/liveRoom/live/announcement/announcement.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/announcement/announcement.wxml'] = $gwx83_XC_21( './pages/jd_live/components/liveRoom/live/announcement/announcement.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/live/announcement/announcement";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/live/announcement/announcement.js";define("pages/jd_live/components/liveRoom/live/announcement/announcement.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../bases/component"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../self_npm/miniprogram-computed/index"));new e.JDComponent({behaviors:[t.default],watch:{live:function(e){e.slogan&&this.setData({liveBroadcast:e.slogan})}},properties:{live:{type:Object,value:{}}},data:{noticeShow:!0,liveBroadcast:""},methods:{closeNotice:function(){this.setData({noticeShow:!1})}},lifetimes:{}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/live/announcement/announcement.js'});require("pages/jd_live/components/liveRoom/live/announcement/announcement.js");$gwx83_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_22 || [];
function gz$gwx83_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'barrage']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_22=true;
var x=['./pages/jd_live/components/liveRoom/live/barrage/barrage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_22_1()
var bQF=_v()
_(r,bQF)
if(_oz(z,0,e,s,gg)){bQF.wxVkey=1
}
bQF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/barrage/barrage.wxml'] = [$gwx83_XC_22, './pages/jd_live/components/liveRoom/live/barrage/barrage.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/barrage/barrage.wxml'] = $gwx83_XC_22( './pages/jd_live/components/liveRoom/live/barrage/barrage.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/live/barrage/barrage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/live/barrage/barrage.js";define("pages/jd_live/components/liveRoom/live/barrage/barrage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../bases/component"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../self_npm/miniprogram-computed/index"));new e.JDComponent({behaviors:[a.default],watch:{chat:function(e){e&&e.body&&this.data.agreementList.includes(e.body.type)&&this.pushBarrage(e)},barrageList:function(e){e.length>100&&this.setData({barrageList:e.slice(e.length-100,e.length)})}},properties:{chat:{type:Object,value:{}}},data:{barrageNullInterval:null,barrageMessage:{},barrageList:[],agreementList:["join_live_broadcast_summary","viewer_get_coupon","viewer_buy_product_summary","viewer_add_product_to_cart","viewer_draw_viewer","viewer_share_live","pay_attention_to_anchor","anchor_lottery_info"]},methods:{pushBarrage:function(e){switch(e.body.type){case"join_live_broadcast_summary":this.data.barrageList.push({content:e.body.content,type:e.body.type});break;case"viewer_buy_product_summary":this.data.barrageList.push({nickName:e.body.nickName,content:"等"+e.body.number+"人正在购买",type:e.body.type});break;case"viewer_get_coupon":this.data.barrageList.push({nickName:e.body.nickName,content:"领取了优惠券",type:e.body.type});break;case"viewer_add_product_to_cart":this.data.barrageList.push({nickName:e.body.nickName,content:"将"+e.body.sort+"宝贝加入购物车",type:e.body.type});break;case"viewer_draw_viewer":this.data.barrageList.push({nickName:e.body.nickName0,content:"带来了TA的好友"+e.body.nickName1,type:e.body.type});break;case"viewer_share_live":this.data.barrageList.push({nickName:e.body.nickName,content:"分享了直播间",type:e.body.type});break;case"pay_attention_to_anchor":this.data.barrageList.push({nickName:e.body.nickName,content:"关注了主播",type:e.body.type});break;case"anchor_lottery_info":this.data.barrageList.push({nickName:e.body.data.nickName,content:"抽中了大奖",type:e.body.type});break;default:this.data.barrageList.push({nickName:e.body.nickName,content:e.body.content,type:e.body.type})}}},lifetimes:{attached:function(){var e=this;e.data.barrageNullInterval=this.$setInterval(function(){e.setData({barrage:{}},function(){e.data.barrageList.length>0&&e.setData({barrage:e.data.barrageList.shift()},function(){this.$clearTimeout(e.data.barrageInterval)})})},2e3)},detached:function(){this.data.barrageNullInterval&&this.$clearInterval(this.data.barrageNullInterval)}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/live/barrage/barrage.js'});require("pages/jd_live/components/liveRoom/live/barrage/barrage.js");$gwx83_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_23 || [];
function gz$gwx83_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scrollEvent'])
Z([3,'view-transition'])
Z([3,'true'])
Z([[2,'+'],[1,'item'],[[7],[3,'globalIndex']]])
Z(z[2])
Z(z[2])
Z([3,'false'])
Z([[7],[3,'chatList']])
Z([3,'index'])
Z([a,[3,'chat-content chat-item guest-item '],[[6],[[7],[3,'item']],[3,'type']],[3,' '],[[6],[[7],[3,'item']],[3,'extraFlag']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,'anchor_send_message']])
Z([3,'author'])
Z([[6],[[6],[[7],[3,'live']],[3,'author']],[3,'avatar']])
Z([3,'32'])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'type']],[1,'notice']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_23=true;
var x=['./pages/jd_live/components/liveRoom/live/chat/chat.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_23_1()
var xSF=_mz(z,'scroll-view',['catchtouchmove',-1,'bindtouchstart',0,'class',1,'enhanced',1,'scrollIntoView',2,'scrollWithAnimation',3,'scrollY',4,'showScrollbar',5],[],e,s,gg)
var oTF=_v()
_(xSF,oTF)
var fUF=function(hWF,cVF,oXF,gg){
var oZF=_n('view')
_rz(z,oZF,'class',9,hWF,cVF,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,10,hWF,cVF,gg)){l1F.wxVkey=1
var t3F=_mz(z,'jfs-image',['class',11,'src',1,'width',2],[],hWF,cVF,gg)
_(l1F,t3F)
}
var a2F=_v()
_(oZF,a2F)
if(_oz(z,14,hWF,cVF,gg)){a2F.wxVkey=1
}
l1F.wxXCkey=1
l1F.wxXCkey=3
a2F.wxXCkey=1
_(oXF,oZF)
return oXF
}
oTF.wxXCkey=4
_2z(z,7,fUF,e,s,gg,oTF,'item','index','index')
_(r,xSF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/chat/chat.wxml'] = [$gwx83_XC_23, './pages/jd_live/components/liveRoom/live/chat/chat.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/chat/chat.wxml'] = $gwx83_XC_23( './pages/jd_live/components/liveRoom/live/chat/chat.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/live/chat/chat";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/live/chat/chat.js";define("pages/jd_live/components/liveRoom/live/chat/chat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(Array.isArray(t)){for(var a=0,e=Array(t.length);a<t.length;a++)e[a]=t[a];return e}return Array.from(t)}function a(t,a){if("anchor_send_message"===t.type){var e=t.replyToAnchorNn||"";return a===t.replyToAnchorPin&&(e="你"),e?"主播回复"+e:"主播"}return"welcome"===t.type?"主播":t.nickName}var e=require("../../../../../../bases/component"),o=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../self_npm/miniprogram-computed/index")),r=null;new e.JDComponent({options:{pureDataPattern:/^_/},behaviors:[o.default],watch:{chat:function(t){t&&t.body&&this.data.agreementList.includes(t.body.type)&&this.pushMessage(t)},live:function(t){var a=t.sysNotice,e=t.welcome,o=t.liveId,r=t.cleanChatView;o&&o!==this.data.liveId&&(this.data.liveId=o,this.reset()),this.data._lock&&(a||e)&&(this.data._lock=!1,e&&this.pushMessage({from:{pin:""},body:{nickName:"主播",content:e,type:"welcome"}},"unshift"),a&&this.pushMessage({from:{pin:""},body:{content:a,type:"notice"}},"unshift")),r&&this.cleanChatView()}},properties:{live:{type:Object,value:{}},chat:{type:Object,value:{}}},data:{globalIndex:0,chatList:[],liveId:"",currentDistance:"",_scroll_lock:!1,agreementList:["viewer_send_message","anchor_send_message","viewer_ask_explain"],_temporaryChatData:[],_lock:!0,moveInterval:null},methods:{scrollEvent:function(t){var a=this;this.setData({_scroll_lock:!0}),r&&this.$clearTimeout(r),r=this.$setTimeout(function(){a.setData({_scroll_lock:!1},function(){this.$clearTimeout(r)})},2e3)},scrollAnimation:function(){var a=this;a.setData({chatList:[].concat(t(a.data._temporaryChatData))},function(){a.data._scroll_lock||(a.data._temporaryChatData.length>200?a.setData({_temporaryChatData:a.data._temporaryChatData.slice(a.data._temporaryChatData.length-100,a.data._temporaryChatData.length)}):a.setData({globalIndex:a.data.chatList.length-1}))})},pushMessage:function(t,e){var o=this.properties.live.pin,r=t.body.plus||0;this.data._temporaryChatData[e||"push"]({content:"viewer_ask_explain"===t.body.type?"求讲解"+t.body.sort+"宝贝":t.body.content,nickName:a(t.body,o),plus:r,extraTag:t.body.extraTag,type:t.body.type,color:"anchor_send_message"!==t.body.type&&"welcome"!==t.body.type?Math.floor(3*Math.random()):"",extraFlag:"1"===r.toString()?"extraPlus":"extra"+t.body.extraTag})},reset:function(){this.setData({globalIndex:0,chatList:[],_scroll_lock:!1,_temporaryChatData:[],_lock:!0})},cleanChatView:function(){this.setData({chatList:[],_temporaryChatData:[]})}},lifetimes:{ready:function(){var t=this;t.data.moveInterval=this.$setInterval(function(){t.data._temporaryChatData.length>0&&t.data.chatList.length!==t.data._temporaryChatData.length&&t.scrollAnimation()},1e3)},detached:function(){r&&this.$clearTimeout(r),this.data.moveInterval&&this.$clearInterval(this.data.moveInterval)}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/live/chat/chat.js'});require("pages/jd_live/components/liveRoom/live/chat/chat.js");$gwx83_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_24 || [];
function gz$gwx83_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'collect-modal'])
Z([[2,'||'],[[2,'==='],[[7],[3,'status']],[1,1]],[[2,'==='],[[7],[3,'status']],[1,2]]])
Z([[2,'==='],[[7],[3,'status']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_24=true;
var x=['./pages/jd_live/components/liveRoom/live/collectModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_24_1()
var b5F=_n('view')
_rz(z,b5F,'class',0,e,s,gg)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,1,e,s,gg)){o6F.wxVkey=1
}
var x7F=_v()
_(b5F,x7F)
if(_oz(z,2,e,s,gg)){x7F.wxVkey=1
}
o6F.wxXCkey=1
x7F.wxXCkey=1
_(r,b5F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/collectModal/index.wxml'] = [$gwx83_XC_24, './pages/jd_live/components/liveRoom/live/collectModal/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/collectModal/index.wxml'] = $gwx83_XC_24( './pages/jd_live/components/liveRoom/live/collectModal/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/live/collectModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/live/collectModal/index.js";define("pages/jd_live/components/liveRoom/live/collectModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../bases/component"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../self_npm/miniprogram-computed/index")),n=require("../../../../utils/util");new t.JDComponent({behaviors:[e.default],properties:{couponData:{type:Object,value:{}},live:{type:Object,value:{}},status:{type:Number,value:0},errorMsg:{type:String,value:""}},data:{time:5},computed:{timeSlot:function(t){var e=t.couponData,o=e.couponStartTime,a=e.couponEndTime,i=new Date(Number(o)),r=new Date(Number(a));return(0,n.formatDate)(i,"YYYY.MM.DD")+"-"+(0,n.formatDate)(r,"YYYY.MM.DD")},limit:function(t){var e=t.couponData,n=e.discountType,o=e.couponQuota;return 1===Number(n)?"无门槛":o}},observers:{status:function(){this.timeInterval&&this.$clearInterval(this.timeInterval),this.setData({time:5}),this.countDown()}},lifetimes:{created:function(){this.timeInterval=null},detached:function(){this.timeInterval&&this.$clearInterval(this.timeInterval)}},methods:{collectCoupon:function(){var t=this.data.couponData,e=t.couponId,n=t.couponType;this.triggerEvent("collect",{couponId:e,couponType:n})},close:function(){var t=this.data.couponData.couponId;this.triggerEvent("close",{couponId:t}),this.$clearInterval(this.timeInterval)},countDown:function(){var t=this;this.timeInterval=this.$setInterval(function(){var e=t.data.time;e>1?t.setData({time:e-1}):t.close()},1e3)}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/live/collectModal/index.js'});require("pages/jd_live/components/liveRoom/live/collectModal/index.js");$gwx83_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_25 || [];
function gz$gwx83_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'height: 100vh'])
Z([3,'aspectRatioChange'])
Z([3,'errorHandler'])
Z([3,'receivefirstidr'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'pullFlow']],[3,'screen']],[1,0]],[1,'fill'],[1,'contain']])
Z([3,'player'])
Z([3,'live'])
Z([[2,'?:'],[[7],[3,'linkMode']],[1,'contain'],[1,'cover']])
Z([[7],[3,'poster']])
Z([[7],[3,'safeArea']])
Z([[7],[3,'showMini']])
Z([[2,'?:'],[[6],[[7],[3,'pullFlow']],[3,'videoUrl']],[[6],[[7],[3,'pullFlow']],[3,'videoUrl']],[1,'']])
Z([[7],[3,'clearScreen']])
Z([[7],[3,'live']])
Z([[7],[3,'pullFlow']])
Z([[7],[3,'viewer']])
Z([3,'chat-area'])
Z(z[16])
Z([[7],[3,'chat']])
Z(z[13])
Z(z[18])
Z(z[13])
Z([3,'bottom-bar'])
Z(z[13])
Z([[7],[3,'popCard']])
Z([3,'onShowBag'])
Z(z[13])
Z([[7],[3,'liveId']])
Z([[2,'||'],[[6],[[7],[3,'live']],[3,'newSkuNum']],[[6],[[7],[3,'live']],[3,'skuNum']]])
Z(z[14])
Z([[7],[3,'show']])
Z([[7],[3,'sku']])
Z([[7],[3,'isShow']])
Z([[7],[3,'showError']])
Z([[7],[3,'errMsg']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_25=true;
var x=['./pages/jd_live/components/liveRoom/live/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_25_1()
var f9F=_n('view')
_rz(z,f9F,'style',0,e,s,gg)
var hAG=_mz(z,'player',['bind:aspectratiochange',1,'bind:playererror',1,'bind:receivefirstidr',2,'fillMode',3,'id',4,'mode',5,'objectFit',6,'poster',7,'safeArea',8,'showMini',9,'src',10],[],e,s,gg)
_(f9F,hAG)
var oBG=_n('view')
_rz(z,oBG,'hidden',12,e,s,gg)
var oDG=_mz(z,'status-bar',['live',13,'pullFlow',1,'viewer',2],[],e,s,gg)
_(oBG,oDG)
var lEG=_mz(z,'view',['class',16,'id',1],[],e,s,gg)
var aFG=_mz(z,'chat',['chat',18,'live',1],[],e,s,gg)
_(lEG,aFG)
var tGG=_n('barrage')
_rz(z,tGG,'chat',20,e,s,gg)
_(lEG,tGG)
var eHG=_n('announcement')
_rz(z,eHG,'live',21,e,s,gg)
_(lEG,eHG)
_(oBG,lEG)
var bIG=_n('view')
_rz(z,bIG,'class',22,e,s,gg)
var oJG=_mz(z,'pop-card',['live',23,'popupSkuCardV1',1],[],e,s,gg)
_(bIG,oJG)
var xKG=_n('share')
_(bIG,xKG)
var oLG=_mz(z,'shopbag',['bind:showBag',25,'live',1,'liveId',2,'num',3,'pullFlow',4,'showComponent',5,'sku',6],[],e,s,gg)
_(bIG,oLG)
_(oBG,bIG)
var cCG=_v()
_(oBG,cCG)
if(_oz(z,32,e,s,gg)){cCG.wxVkey=1
}
cCG.wxXCkey=1
_(f9F,oBG)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,33,e,s,gg)){c0F.wxVkey=1
var fMG=_n('error')
_rz(z,fMG,'errMsg',34,e,s,gg)
_(c0F,fMG)
}
c0F.wxXCkey=1
c0F.wxXCkey=3
_(r,f9F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/index.wxml'] = [$gwx83_XC_25, './pages/jd_live/components/liveRoom/live/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/index.wxml'] = $gwx83_XC_25( './pages/jd_live/components/liveRoom/live/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/live/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/live/index.js";define("pages/jd_live/components/liveRoom/live/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../bases/component"),i=e(require("../../../self_npm/miniprogram-computed/index")),a=require("../../../utils/common"),o=e(require("../../../utils/jumpUtils")),s=require("../../../utils/webSocket"),n=e(require("../../../utils/mping")),r=e(require("../live-behavior")),h=e(require("../../../emitter/index")),l=require("../../../api/common"),p=require("../../../utils/PopUpUtils"),c=e(p),d={showPopCard:[{transformOrigin:"0 0",scale:[0],opacity:0},{ease:"ease",transformOrigin:"0 0",scale:[1],opacity:1}],hidePopCard:[{transformOrigin:"0 0",scale:[1],opacity:1},{ease:"ease",transformOrigin:"0 0",scale:[0],opacity:0}],smallChat:[{width:"calc(100vw - 69px)"},{ease:"ease",width:"calc(100vw - 145px)"}],largeChat:[{width:"calc(100vw - 145px)"},{ease:"ease",width:"calc(100vw - 69px)"}]};new t.JDComponent({behaviors:[r.default,i.default],watch:{show:function(e){var t=this.properties.liveId,i=this.data.live,a=i.pin,o=i.nickName;e&&(this.getShareInfo(),this.connectWebSocket({liveId:t,pin:a,nickName:o}),this.echoHistoryChat()),e&&this.player?this.player.play():this.player&&this.player.pause()},live:function(e){e.liveId&&this.data.show&&(this.getShareInfo(),this.pageShowExpo()),e.activityRemind&&e.activityRemind.length>0&&e.activityRemind.forEach(function(e){})},"pullFlow.**":function(e){if(e&&"1"===e.screen){var t=wx.getMenuButtonBoundingClientRect(),i=t.top,a=t.height;this.data.recordDistance=i+a+40,this.setData({safeArea:{top:this.data.recordDistance}})}else this.setData({safeArea:{top:0}});this.watchPullFlowStatusChange(e.status)},clearScreen:function(){this.clearAnimation("#pop-card"),this.clearAnimation("#chat-area"),this.$clearTimeout(this.popcardTimer)}},properties:{poster:{type:String,value:""},pullFlow:{type:Object,value:{}},liveId:{type:String,value:""},sku:{type:String,value:""},show:{type:Boolean,value:!0}},data:{safeArea:{top:0},recordDistance:0,isShow:!1,blurFlag:!1,linkMode:!1,player:null,keyboardHeight:0,chat:{},clearScreen:!1,popCard:{},couponStatus:0,couponErrorMsg:"",exclusivePriceInfo:null},lifetimes:{ready:function(){this.player=this.selectComponent("#player"),this.properties.show&&this.player&&this.player.play(),this.watchPullFlowStatusChange(this.properties.pullFlow.status),this.popUpItem=new p.PopUpItem(p.PopUpType.INPUT,this.changeInputState.bind(this),this.changeInputState.bind(this))},detached:function(){(0,s.globalDestroy)(this.properties.liveId),c.default.shift(this.popUpItem),this.pageHideExpo()}},pageLifetimes:{show:function(){this.pageShowExpo()},hide:function(){this.pageHideExpo()}},methods:{pageShowExpo:function(){this.showPageExpo||(this.showPageExpo=!0,this.hidePageExpo=!1,this.enterTime=Date.now(),n.default.exposure({eventId:"W_jdgwxcx_LiveRoomEnterExpo",store:{live:this.data.live}}))},pageHideExpo:function(){if(!this.hidePageExpo&&this.enterTime){var e=Date.now()-this.enterTime;this.showPageExpo=!1,this.hidePageExpo=!0,this.enterTime=null,n.default.exposure({eventId:"W_jdgwxcx_LiveRoomLeaveExpo",store:{live:this.data.live},payload:{duration:e}})}},errorHandler:function(e){var t=this,i=e.detail.errMsg;this.setData({showError:!0,errMsg:i},function(){t.player.pause()})},watchPullFlowStatusChange:function(e){var t=this;10===e?this.setData({showError:!0,errMsg:"主播休息去啦，请稍候！"},function(){t.player.pause()}):11===e?this.setData({showError:!0,errMsg:"主播开小差啦，请稍候！"},function(){t.player.pause()}):this.data.showError&&1===e&&this.setData({showError:!1},function(){t.player.play()})},onShowBag:function(e){var t=this.data.pullFlow.screen;t&&"1"===t&&(e.detail.show?this.setData({safeArea:{top:0}}):this.setData({safeArea:{top:this.data.recordDistance}}))},changeInputState:function(){var e=this;this.data.isShow?(wx.offKeyboardHeightChange(),this.setData({isShow:!1,blurFlag:!1,keyboardHeight:0})):(wx.onKeyboardHeightChange(function(t){t.height!==e.data.keyboardHeight&&e.setData({keyboardHeight:t.height})}),this.setData({isShow:!0},function(){e.setData({blurFlag:!0})}))},changeState:function(e){c.default.push(this.popUpItem),n.default.click({eventId:"W_jdgwxcx_LiveRoomChatClick",store:{live:this.data.live},event:e})},reloadState:function(){c.default.shift(this.popUpItem)},isFilterMsg:function(e){var t=this.data.live,i=t.liveId,a=t.author,o=t.nickName;return(0,l.msgFilterWithEidToM)({liveId:i,authorId:a&&a.authorId,content:e,nickName:o}).then(function(e){var t=e.code,i=e.subCode,a=e.data;return 0===t&&0===i&&"1"===a.isFilter&&(wx.showToast({title:a.msg||"系统升级，暂不支持发言哦!",icon:"none",duration:2e3}),!0)})},sendChatContent:function(e){var t=this,i=e.detail,n="confirm"===e.type?i.value:i.value.content,r=this.data.live,h=r.pin,l=r.config,p=r.nickName,c=r.liveId,d=r.isPlus;if(n)if(h)!l||l.isBindPhone?this.isFilterMsg(n).then(function(e){if(!e){var i=(0,a.getChatGroupUpData)({type:"viewer_send_message",content:n,nickName:p,pin:h,groupid:c,plus:d});(0,s.globalSendMsg)(t.data.live.liveId,i,!0)}}):wx.showModal({title:"温馨提示",content:"依据《网络安全法》和相关规定，为保障您正常发布信息，请完成手机号验证！",confirmText:"去绑定",cancelText:"取消",success:function(e){e.confirm&&t.$goto("https://sec.m.jd.com/todo/modifyMobile?s=1")}});else{var u=encodeURIComponent((0,a.getCurrentPagePath)());o.default.redirectToLogin({returnPage:u}).then(function(){t.sendChatContent()})}else console.log("typeContent",n)},autoSendMsg:function(e){var t=e.detail.msg,i=this.data.live,o=i.pin,n=i.nickName,r=i.liveId,h=i.isPlus,l=(0,a.getChatGroupUpData)({type:"viewer_send_message",content:t,nickName:n,pin:o,groupid:r,plus:h});(0,s.globalSendMsg)(this.data.live.liveId,l,!0)},receivefirstidr:function(){this.triggerEvent("receivefirstidr")},aspectRatioChange:function(e){"9:8"===e.detail.aspectRatio?this.setData({linkMode:!0}):this.setData({linkMode:!1})},onClearScreen:function(){this.setData({clearScreen:!this.data.clearScreen})},displayPopCard:function(e){var t=this,i=this.data.live,a=void 0===i?{}:i,o=(e||{}).popupSkuCardV1,s=void 0===o?{}:o;console.log("》======","popCard",Object.prototype.toString.call(e).split(" ")[1].split("]")[0],"======》",e,a);var r=s.popType,h=s.skuStatus,l=s.benefitTag,p=void 0===l?{}:l,c=s.displayTime,u=void 0===c?2e4:c;1!=r||0!=h||p.benefitTagType&&2!=p.benefitTagType||(this.$clearTimeout(this.popcardTimer),this.setData({popCard:s}),n.default.exposure({eventId:"W_jdgwxcx_Liveroom_popupproductcard",store:{live:this.data.live},payload:{item:s}}),this.animate("#pop-card",d.showPopCard,600),this.animate("#chat-area",d.smallChat,600),-1!=u&&(this.popcardTimer=this.$setTimeout(function(){console.log("hide popcard"),t.animate("#pop-card",d.hidePopCard,300,function(){t.clearAnimation("#pop-card")}),t.animate("#chat-area",d.largeChat,300,function(){t.clearAnimation("#chat-area")})},u)))},hiddenPopCard:function(e){if(e){var t=this.data.popCard;e.sku===t.skuId&&this.closePopCard()}},closePopCard:function(){var e=this;this.$clearTimeout(this.popcardTimer),this.animate("#pop-card",d.hidePopCard,300,function(){e.clearAnimation("#pop-card"),e.setData({popCard:null})}),this.animate("#chat-area",d.largeChat,300,function(){e.clearAnimation("#chat-area")})},displayNoticeRemind:function(e){var t=this.properties.liveId;h.default.trigger("show-notice-remind-"+t,e)},followAuthor:function(){var e=this.data.live.author.authorId;(0,l.followAuthorToM)({authorId:e,op:1}).then(function(e){var t=e.code,i=e.subCode,a=e.data;t===l.SUCCESS_CODE&&i===l.SUCCESS_CODE&&1===a.followStatus&&console.log(a.msg||"关注主播成功")})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/live/index.js'});require("pages/jd_live/components/liveRoom/live/index.js");$gwx83_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_26 || [];
function gz$gwx83_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gotoLiveRoom'])
Z([3,'notice-remind'])
Z([[2,'!'],[[7],[3,'hasData']]])
Z(z[1])
Z([3,'jfs-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'tipsData']],[3,'imgUrl']])
Z([3,'140'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_26=true;
var x=['./pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_26_1()
var hOG=_mz(z,'view',['catchtap',0,'class',1,'hidden',1,'id',2],[],e,s,gg)
var oPG=_mz(z,'jfs-image',['lazyLoad',-1,'class',4,'mode',1,'src',2,'width',3],[],e,s,gg)
_(hOG,oPG)
_(r,hOG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml'] = [$gwx83_XC_26, './pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml'] = $gwx83_XC_26( './pages/jd_live/components/liveRoom/live/noticeRemind/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/live/noticeRemind/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/live/noticeRemind/index.js";define("pages/jd_live/components/liveRoom/live/noticeRemind/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var i=require("../../../../../../bases/component"),t=e(require("../../../../self_npm/miniprogram-computed/index")),a=e(require("../../../../emitter/index")),n=e(require("../../../../utils/jumpUtils")),s=e(require("../../../../utils/mping")),r=e(require("../../../../utils/remindTools")),d={showPopCard:[{top:"-120px",opacity:0},{ease:"ease-out",top:"80px",opacity:1}],hidePopCard:[{top:"80px",opacity:1},{ease:"ease-in",top:"-120px",opacity:0}]};new i.JDComponent({behaviors:[t.default],properties:{currentLiveId:{type:String,value:""},clearScreen:{type:Boolean,value:!1}},data:{tipsData:{},hasData:!1},watch:{clearScreen:function(){this.$clearTimeout(this.popcardTimer),this.clearAnimation("#notice-remind")}},lifetimes:{attached:function(){this.displayTips=this.displayTips.bind(this),this.subscribeCallback=this.subscribeCallback.bind(this);var e=this.properties.currentLiveId;a.default.on("show-notice-remind-"+e,this.displayTips)},detached:function(){this.$clearTimeout(this.popcardTimer);var e=this.properties.currentLiveId;a.default.off("show-notice-remind-"+e,this.displayTips)}},methods:{displayTips:function(e){var i=this;if(!this.properties.clearScreen){var t=e.remindId,a=e.liveId,n=r.default.checkRemind("notice-"+t),o=n?2:1;this.$clearTimeout(this.popcardTimer),this.clearAnimation("#notice-remind"),this.setData({tipsData:e,hasData:!0,remindStatus:n},function(){i.animate("#notice-remind",d.showPopCard,300),i.popcardTimer=i.$setTimeout(function(){i.hiddenTips()},15e3)}),s.default.exposure({eventId:"WJDLive_Live_Remind_Cart_Expo",payload:{liveId:a,remindId:t,type:o}})}},hiddenTips:function(){var e=this;this.animate("#notice-remind",d.hidePopCard,300,function(){e.setData({tipsData:{},hasData:!1,remindStatus:!1}),e.clearAnimation("#notice-remind")})},subscribe:function(e){var i=this.data,t=i.remindStatus,a=i.tipsData,n=a.remindId,r=a.liveId,d=t?2:1;s.default.click({eventId:"WJDLive_Live_Remind_Button",payload:{liveId:r,remindId:n,type:d},event:e})},subscribeCallback:function(e){var i=this.data.tipsData,t=i.remindId,a=i.startTime,n=e.successful,s=e.type;n&&(1===s?(r.default.addRemind("notice-"+t,a),this.setData({remindStatus:!0})):(r.default.removeRemind("notice-"+t),this.setData({remindStatus:!1})))},gotoLiveRoom:function(e){var i=this.data,t=i.remindStatus,a=i.tipsData,r=a.remindId,d=a.liveId,o=t?2:1,p=n.default.navigateToLiveRoom({liveId:r});s.default.click({eventId:"WJDLive_Live_Remind_Cart",payload:{liveId:d,remindId:r,type:o},target:p,event:e})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/live/noticeRemind/index.js'});require("pages/jd_live/components/liveRoom/live/noticeRemind/index.js");$gwx83_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_27 || [];
function gz$gwx83_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_27=true;
var x=['./pages/jd_live/components/liveRoom/live/share/share.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_27_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/share/share.wxml'] = [$gwx83_XC_27, './pages/jd_live/components/liveRoom/live/share/share.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/share/share.wxml'] = $gwx83_XC_27( './pages/jd_live/components/liveRoom/live/share/share.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/live/share/share";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/live/share/share.js";define("pages/jd_live/components/liveRoom/live/share/share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../../bases/component").JDComponent)({options:{virtualHost:!0},properties:{pageName:{type:String,value:"京东直播"},pagePath:{type:String,value:""},pageImg:{type:String,value:""}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/live/share/share.js'});require("pages/jd_live/components/liveRoom/live/share/share.js");$gwx83_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_28 || [];
function gz$gwx83_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'targetNum']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_28=true;
var x=['./pages/jd_live/components/liveRoom/live/thumbUp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_28_1()
var lSG=_v()
_(r,lSG)
if(_oz(z,0,e,s,gg)){lSG.wxVkey=1
}
lSG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/thumbUp/index.wxml'] = [$gwx83_XC_28, './pages/jd_live/components/liveRoom/live/thumbUp/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/thumbUp/index.wxml'] = $gwx83_XC_28( './pages/jd_live/components/liveRoom/live/thumbUp/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/live/thumbUp/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/live/thumbUp/index.js";define("pages/jd_live/components/liveRoom/live/thumbUp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=require("../../../../../../bases/component"),a=require("../../../../utils/common"),i=t(require("../../../../utils/configUtils")),u=t(require("../../../../utils/jumpBubble")),b=require("../../../../utils/webSocket"),l=t(require("../../../../self_npm/miniprogram-computed/index"));new e.JDComponent({behaviors:[l.default],properties:{live:{type:Object,value:{}},show:{type:Boolean,value:!0},thumbUpNum:{type:Number,value:0}},data:{bubble:{dom:"",bubbleNum:0},thumbUpAnimation:null,targetNum:0,interval:null,initFlag:!1,canvasHeight:270},watch:{show:function(t){t?this.initJumpBubble():this.setData({"bubble.bubbleNum":this.data.targetNum})},thumbUpNum:function(t){t&&this.pushBubble(t)}},attached:function(){var t=wx.getSystemInfoSync().safeArea,e=(void 0===t?{}:t).bottom,a=e?e-440:270;this.setData({canvasHeight:a>270?270:a})},ready:function(){var t=this.properties,e=t.show,a=t.thumbUpNum;e&&this.initJumpBubble(),this.setData({targetNum:a})},detached:function(){this.data.interval&&this.$clearInterval(this.data.interval)},methods:{initJumpBubble:function(){var t=this;if(!this.data.initFlag){var e=null;this.createSelectorQuery().in(this).select("#cavs").fields({node:!0,computedStyle:["width","height"]}).exec(function(a){var b=wx.getSystemInfoSync().pixelRatio,l=a[0],n=l.width,s=l.height;(e=a[0].node)&&(e.width=parseInt(n,10)*b,e.height=parseInt(s,10)*b,t.bubbleList=i.default.getConfig("bubbleList"),t.data.bubble.dom=new u.default(e,{effect:"linear",speed:"default",width:70,dpr:b}),t.data.initFlag=!0)})}},createBubble:function(){var t=this,e=wx.createAnimation({delay:0,duration:50,timingFunction:"ease-in-out"});e.scale(.6).step(),e.scale(1).step(),e.scale(1.3).step(),e.scale(1).step(),this.setData({thumbUpAnimation:e.export()}),(0,b.globalSendMsg)(this.properties.live.liveId,(0,a.getChatGroupUpData)({type:"thumbs_up",pin:t.properties.live.pin||"",nickName:t.properties.live.nickName||"",groupid:t.properties.live.liveId||""})),this.data.bubble.bubbleNum+=1,this.data.targetNum+=1,this.setData({"bubble.bubbleNum":this.data.bubble.bubbleNum,targetNum:this.data.targetNum}),t.data.initFlag&&this.data.bubble.dom.create(this.getBubbleImg())},pushBubble:function(t){var e=this;this.setData({targetNum:Number(t)},function(){var t=this;this.data.initFlag&&(e.data.bubble.bubbleNum>0?e.data.interval||(e.data.interval=this.$setInterval(function(){e.data.bubble.bubbleNum<e.data.targetNum?(e.data.bubble.bubbleNum+=1,e.data.bubble.dom.create(e.getBubbleImg())):(t.$clearInterval(e.data.interval),e.data.interval=null)},100)):e.data.bubble.bubbleNum=e.data.targetNum)})},getBubbleImg:function(){var t=this.properties.live.skinConfig,e=(void 0===t?{}:t).likeSkinList,a=void 0===e?[]:e,i=0===a.length?this.bubbleList:a;return i[Math.floor(Math.random()*i.length)]}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/live/thumbUp/index.js'});require("pages/jd_live/components/liveRoom/live/thumbUp/index.js");$gwx83_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_29 || [];
function gz$gwx83_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content'])
Z([[2,'!'],[[7],[3,'isDone']]])
Z([[7],[3,'hasExclusivePrice']])
Z([3,'swiperChange'])
Z([3,'swiperTransition'])
Z([3,'swiper'])
Z([[7],[3,'selectIndex']])
Z([3,'300'])
Z([a,[3,'height:'],[[2,'||'],[[7],[3,'swiperHeight']],[1,100]],[3,'px']])
Z(z[2])
Z([3,'goProductDetail'])
Z([3,'goTrade'])
Z([[7],[3,'swiperHeight']])
Z([[7],[3,'liveId']])
Z([[7],[3,'skuList']])
Z(z[12])
Z([[7],[3,'live']])
Z(z[13])
Z([[7],[3,'pullFlow']])
Z([[7],[3,'sku']])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_29=true;
var x=['./pages/jd_live/components/liveRoom/notice/content/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_29_1()
var tUG=_mz(z,'view',['catchtouchmove',-1,'class',0,'hidden',1],[],e,s,gg)
var eVG=_v()
_(tUG,eVG)
if(_oz(z,2,e,s,gg)){eVG.wxVkey=1
}
var bWG=_mz(z,'swiper',['bindchange',3,'bindtransition',1,'class',2,'current',3,'duration',4,'style',5],[],e,s,gg)
var oXG=_v()
_(bWG,oXG)
if(_oz(z,9,e,s,gg)){oXG.wxVkey=1
var xYG=_mz(z,'exclusive-price-panel',['fixedNotice',-1,'whiteBg',-1,'bind:godetail',10,'bind:gotrade',1,'height',2,'liveId',3,'skuList',4],[],e,s,gg)
_(oXG,xYG)
}
var oZG=_mz(z,'preview',['height',15,'live',1,'liveId',2,'pullFlow',3,'sku',4],[],e,s,gg)
_(bWG,oZG)
var f1G=_n('highlight-list')
_rz(z,f1G,'live',20,e,s,gg)
_(bWG,f1G)
oXG.wxXCkey=1
oXG.wxXCkey=3
_(tUG,bWG)
eVG.wxXCkey=1
_(r,tUG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/notice/content/index.wxml'] = [$gwx83_XC_29, './pages/jd_live/components/liveRoom/notice/content/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/notice/content/index.wxml'] = $gwx83_XC_29( './pages/jd_live/components/liveRoom/notice/content/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/notice/content/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/notice/content/index.js";define("pages/jd_live/components/liveRoom/notice/content/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=function(){function e(e,t){var i=[],n=!0,o=!1,r=void 0;try{for(var a,s=e[Symbol.iterator]();!(n=(a=s.next()).done)&&(i.push(a.value),!t||i.length!==t);n=!0);}catch(e){o=!0,r=e}finally{try{!n&&s.return&&s.return()}finally{if(o)throw r}}return i}return function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),i=require("../../../../../../bases/component"),n=e(require("../../../../self_npm/miniprogram-computed/index")),o=e(require("../../../../utils/mping")),r=require("../../../../api/common"),a=e(require("../../../../utils/configUtils")),s=e(require("../../../../utils/jumpUtils")),l=e(require("../../../../utils/loginUtils"));new i.JDComponent({behaviors:[n.default],options:{styleIsolation:"isolated",virtualHost:!0},properties:{pullFlow:{type:Object,value:{}},live:{type:Object,value:{}},liveId:{type:String,value:""},sku:{type:String,value:""}},watch:{live:function(e){var t=a.default.getConfig("functionSwitch.exclusivePrice");e&&t&&"1"===e.hasTimeLimit?this.liveAnchorPromotionSkuListToMini():!e||t&&"0"!==e.hasTimeLimit||this.setData({isDone:!0})},isDone:function(e){var t=this;e&&wx.nextTick(function(){t.initTab()})}},data:{isDone:!1,selectIndex:0,swiperHeight:300,pointLeft:-100,hasExclusivePrice:!1,previewIndex:0,replayIndex:1,skuList:[]},methods:{initTab:function(){var e=this;this.createSelectorQuery().select(".content").boundingClientRect().select(".select-tabs").boundingClientRect().selectAll(".tab").node().exec(function(i){var n=t(i,3),o=n[0],r=n[1],a=n[2],s=o.height,l=o.width,u=r.height;e.tabNum=a.length,e.width=Math.floor(l),e.pointPos=e.width/e.tabNum/2,e.setData({swiperHeight:s-u,pointLeft:e.pointPos})})},onSelect:function(e){var t=e.currentTarget.dataset,i=t.index,n=t.eventId;this.setData({selectIndex:i}),o.default.click({eventId:n,event:e,store:{live:this.properties.live}})},swiperChange:function(e){var t=e.detail,i=t.current;"touch"===t.source&&this.setData({selectIndex:i})},swiperTransition:function(e){var t=e.detail.dx/this.width,i=this.pointPos+this.width/this.tabNum*t;this.setData({pointLeft:i}),t===Math.round(t)&&(this.pointPos=i)},liveAnchorPromotionSkuListToMini:function(){var e=this;(0,r.liveAnchorPromotionSkuListToM)({liveId:this.properties.liveId}).then(function(t){var i=t.code,n=t.subCode,o=t.data;i===r.SUCCESS_CODE&&n===r.SUCCESS_CODE&&o&&e.setData({skuList:o.skuList,hasExclusivePrice:!0,previewIndex:1,replayIndex:2}),e.setData({isDone:!0})})},goProductDetail:function(e){var t=e.detail,i=t.product,n=t.position;o.default.click({eventId:"WJDLive_Live_Notice_PromoSku",store:{live:this.properties.live},payload:{position:n,item:i},event:e}),s.default.navigateToProduct(i)},goTrade:function(e){var t=this,i=e.detail.product,n=this.properties.liveId,r=i.skuSource,a={product:i,liveId:n,isGlobalPayment:6===r},u="";l.default.checkLogin().then(function(n){var r=s.default.getUrl("trade",a);n||(r=s.default.getUrl("login",{returnPage:encodeURIComponent(r)})),u=i.isCpsUrl?s.default.navigateProxy({jump:i.jump,isTrade:!0,tradeUrl:r}):s.default.navigateToAny(r),o.default.click({eventId:"WJDLive_Live_PromoGoBuy",store:{live:t.properties.live},payload:{item:i},target:u,event:e})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/notice/content/index.js'});require("pages/jd_live/components/liveRoom/notice/content/index.js");$gwx83_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_30 || [];
function gz$gwx83_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([[7],[3,'list']])
Z([3,'liveId'])
Z([3,'jumpTo'])
Z([3,'highlight-item'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'liveId']])
Z([[7],[3,'index']])
Z([3,'highlight-item-cover'])
Z([3,'cover-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'indexImage']])
Z([3,'300'])
Z([[6],[[7],[3,'item']],[3,'pageView']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_30=true;
var x=['./pages/jd_live/components/liveRoom/notice/highlightList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_30_1()
var h3G=_v()
_(r,h3G)
if(_oz(z,0,e,s,gg)){h3G.wxVkey=1
var o4G=_v()
_(h3G,o4G)
var c5G=function(l7G,o6G,a8G,gg){
var e0G=_mz(z,'view',['bindtap',3,'class',1,'data-item',2,'data-live-id',3,'data-position',4],[],l7G,o6G,gg)
var bAH=_n('view')
_rz(z,bAH,'class',8,l7G,o6G,gg)
var xCH=_mz(z,'jfs-image',['class',9,'mode',1,'src',2,'width',3],[],l7G,o6G,gg)
_(bAH,xCH)
var oBH=_v()
_(bAH,oBH)
if(_oz(z,13,l7G,o6G,gg)){oBH.wxVkey=1
}
oBH.wxXCkey=1
_(e0G,bAH)
_(a8G,e0G)
return a8G
}
o4G.wxXCkey=4
_2z(z,1,c5G,e,s,gg,o4G,'item','index','liveId')
}
else{h3G.wxVkey=2
}
h3G.wxXCkey=1
h3G.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/notice/highlightList/index.wxml'] = [$gwx83_XC_30, './pages/jd_live/components/liveRoom/notice/highlightList/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/notice/highlightList/index.wxml'] = $gwx83_XC_30( './pages/jd_live/components/liveRoom/notice/highlightList/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/notice/highlightList/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/notice/highlightList/index.js";define("pages/jd_live/components/liveRoom/notice/highlightList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=require("../../../../../../bases/component"),i=t(require("../../../../self_npm/miniprogram-computed/index")),o=require("../../../../api/common"),r=t(require("../../../../utils/jumpUtils")),a=t(require("../../../../utils/mping"));new e.JDComponent({options:{virtualHost:!0},behaviors:[i.default],properties:{live:{type:Object,value:{}}},data:{list:[]},watch:{"live.author.authorId":function(t){console.log(t),t&&this.getHighlightList(t)}},lifetimes:{created:function(){},attached:function(){this.properties.live&&this.properties.live.author&&this.properties.live.author.authorId&&this.getHighlightList(this.properties.live.author.authorId)},ready:function(){},moved:function(){},detached:function(){}},methods:{getHighlightList:function(t){var e=this;(0,o.livePlayBackToM)({authorId:t}).then(function(t){var i=t.code,r=t.subCode,a=t.data;i===o.SUCCESS_CODE&&r===o.SUCCESS_CODE&&e.setData({list:a})})},jumpTo:function(t){var e=t.currentTarget.dataset,i=e.item,o=e.position,n=r.default.navigateToLiveRoom({liveId:i.liveId});a.default.click({eventId:"WJDLive_Live_Notice_PlaybackTrailer",event:t,target:n,payload:{position:o,item:i},store:{live:this.properties.live}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/notice/highlightList/index.js'});require("pages/jd_live/components/liveRoom/notice/highlightList/index.js");$gwx83_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_31 || [];
function gz$gwx83_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'notice-page'])
Z([[7],[3,'live']])
Z([[7],[3,'pullFlow']])
Z(z[1])
Z([[7],[3,'liveId']])
Z(z[2])
Z([[6],[[7],[3,'live']],[3,'author']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_31=true;
var x=['./pages/jd_live/components/liveRoom/notice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_31_1()
var fEH=_mz(z,'view',['catchtouchmove',-1,'class',0],[],e,s,gg)
var cFH=_mz(z,'status-bar',['live',1,'pullFlow',1],[],e,s,gg)
_(fEH,cFH)
var hGH=_mz(z,'top-card',['liveData',3,'liveId',1,'pullFlowData',2],[],e,s,gg)
_(fEH,hGH)
var oHH=_n('shop-info')
_rz(z,oHH,'author',6,e,s,gg)
_(fEH,oHH)
_(r,fEH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/notice/index.wxml'] = [$gwx83_XC_31, './pages/jd_live/components/liveRoom/notice/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/notice/index.wxml'] = $gwx83_XC_31( './pages/jd_live/components/liveRoom/notice/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/notice/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/notice/index.js";define("pages/jd_live/components/liveRoom/notice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../bases/component"),i=e(require("../../../self_npm/miniprogram-computed/index")),n=e(require("../live-behavior"));new t.JDComponent({behaviors:[i.default,n.default],properties:{liveId:{type:String,value:""},pullFlow:{type:Object,value:{}},sku:{type:String,value:""}},watch:{show:function(e){e&&this.getShareInfo()},live:function(e){e.liveId&&this.data.show&&this.getShareInfo()}},data:{live:{}},lifetimes:{attached:function(){},ready:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/notice/index.js'});require("pages/jd_live/components/liveRoom/notice/index.js");$gwx83_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_32 || [];
function gz$gwx83_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'product-container'])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[7],[3,'shopCart']]],[[2,'!'],[[6],[[7],[3,'shopCart']],[3,'skuList']]]],[[2,'=='],[[6],[[6],[[7],[3,'shopCart']],[3,'skuList']],[3,'length']],[1,0]]])
Z([[7],[3,'batchSetRecycleData']])
Z([3,'product-inner'])
Z([[7],[3,'height']])
Z([a,[3,'notice-'],[[7],[3,'liveId']]])
Z([1,false])
Z([3,'true'])
Z([3,'before'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'shopCart']],[3,'shop']]]])
Z([[6],[[7],[3,'shopCart']],[3,'shop']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'shopCart']],[3,'pitActivity']]]])
Z([[6],[[7],[3,'shopCart']],[3,'pitActivity']])
Z([[7],[3,'live']])
Z([[7],[3,'pullFlow']])
Z([[7],[3,'recycleList']])
Z([3,'sku'])
Z([3,'expoProduct'])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'__index__']])
Z([[7],[3,'item']])
Z([3,'after'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'shopCart']],[[6],[[7],[3,'shopCart']],[3,'skuList']]],[[2,'>'],[[6],[[6],[[7],[3,'shopCart']],[3,'skuList']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_32=true;
var x=['./pages/jd_live/components/liveRoom/notice/preview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_32_1()
var oJH=_n('view')
_rz(z,oJH,'class',0,e,s,gg)
var lKH=_v()
_(oJH,lKH)
if(_oz(z,1,e,s,gg)){lKH.wxVkey=1
}
var aLH=_mz(z,'recycle-view',['batch',2,'class',1,'height',2,'id',3,'refresherEnabled',4,'scrollY',5],[],e,s,gg)
var tMH=_n('view')
_rz(z,tMH,'slot',8,e,s,gg)
var eNH=_v()
_(tMH,eNH)
if(_oz(z,9,e,s,gg)){eNH.wxVkey=1
var oPH=_n('shop')
_rz(z,oPH,'shop',10,e,s,gg)
_(eNH,oPH)
}
var bOH=_v()
_(tMH,bOH)
if(_oz(z,11,e,s,gg)){bOH.wxVkey=1
var xQH=_mz(z,'activity',['activity',12,'live',1,'pullFlow',2],[],e,s,gg)
_(bOH,xQH)
}
eNH.wxXCkey=1
eNH.wxXCkey=3
bOH.wxXCkey=1
bOH.wxXCkey=3
_(aLH,tMH)
var oRH=_v()
_(aLH,oRH)
var fSH=function(hUH,cTH,oVH,gg){
var oXH=_n('recycle-item')
var lYH=_mz(z,'product',['bindexposure',17,'live',1,'position',2,'product',3],[],hUH,cTH,gg)
_(oXH,lYH)
_(oVH,oXH)
return oVH
}
oRH.wxXCkey=4
_2z(z,15,fSH,e,s,gg,oRH,'item','index','sku')
var aZH=_n('view')
_rz(z,aZH,'slot',21,e,s,gg)
var t1H=_v()
_(aZH,t1H)
if(_oz(z,22,e,s,gg)){t1H.wxVkey=1
}
t1H.wxXCkey=1
_(aLH,aZH)
_(oJH,aLH)
lKH.wxXCkey=1
_(r,oJH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/notice/preview/index.wxml'] = [$gwx83_XC_32, './pages/jd_live/components/liveRoom/notice/preview/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/notice/preview/index.wxml'] = $gwx83_XC_32( './pages/jd_live/components/liveRoom/notice/preview/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/notice/preview/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/notice/preview/index.js";define("pages/jd_live/components/liveRoom/notice/preview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var r in i)Object.prototype.hasOwnProperty.call(i,r)&&(e[r]=i[r])}return e},i=require("../../../../../../bases/component"),r=e(require("../../../../self_npm/@jd/mp-recycle-view/index")),n=e(require("../../../../self_npm/miniprogram-computed/index")),o=e(require("../../../../utils/mping")),s=require("../../../../api/common");new i.JDComponent({behaviors:[n.default],properties:{pullFlow:{type:Object,value:{}},live:{type:Object,value:{}},liveId:{type:String,value:""},height:{type:Number,value:300},sku:{type:String,value:""}},watch:{shopCart:function(e){var t=this,i=e.skuList,r=void 0===i?[]:i,n=this.ctx.getList();this.ctx.splice(0,n.length,r),wx.nextTick(function(){t.ctx.forceUpdate(function(){},!0)})}},data:{shopCart:{}},lifetimes:{created:function(){},attached:function(){},ready:function(){var e=this.properties,t=e.liveId,i=e.sku;this.ctx=(0,r.default)({id:"notice-"+t,dataKey:"recycleList",page:this,itemSize:function(){return{width:this.transformRpx(750),height:137}}}),this.ctx.append([]),this.expoList=[],this.liveCartDetailToMini({id:t,sku:i})},detached:function(){this.ctx.destroy()}},methods:{liveCartDetailToMini:function(e){var i=this;(0,s.liveCartDetailToM)(t({},e)).then(function(e){var t=e.code,r=e.subCode,n=e.data;t===s.SUCCESS_CODE&&r===s.SUCCESS_CODE&&n&&i.setData({shopCart:n})})},expoProduct:function(e){var t=e.detail,i=t.eventId,r=t.eventOption,n=this.properties.live;this.expoList.includes(i)||(this.expoList.push(i),r.store={live:n},o.default.exposure(r))}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/notice/preview/index.js'});require("pages/jd_live/components/liveRoom/notice/preview/index.js");$gwx83_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_33 || [];
function gz$gwx83_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'shop-info'])
Z([[6],[[7],[3,'author']],[3,'avatar']])
Z([[6],[[7],[3,'author']],[3,'fansNum']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_33=true;
var x=['./pages/jd_live/components/liveRoom/notice/shopInfo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_33_1()
var b3H=_n('view')
_rz(z,b3H,'class',0,e,s,gg)
var o4H=_v()
_(b3H,o4H)
if(_oz(z,1,e,s,gg)){o4H.wxVkey=1
}
var x5H=_v()
_(b3H,x5H)
if(_oz(z,2,e,s,gg)){x5H.wxVkey=1
}
o4H.wxXCkey=1
x5H.wxXCkey=1
_(r,b3H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/notice/shopInfo/index.wxml'] = [$gwx83_XC_33, './pages/jd_live/components/liveRoom/notice/shopInfo/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/notice/shopInfo/index.wxml'] = $gwx83_XC_33( './pages/jd_live/components/liveRoom/notice/shopInfo/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/notice/shopInfo/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/notice/shopInfo/index.js";define("pages/jd_live/components/liveRoom/notice/shopInfo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../../bases/component").JDComponent)({options:{virtualHost:!0},properties:{author:{type:Object,value:{}}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/notice/shopInfo/index.js'});require("pages/jd_live/components/liveRoom/notice/shopInfo/index.js");$gwx83_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_34 || [];
function gz$gwx83_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'height: 100vh'])
Z([[7],[3,'show']])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'pullFlow']],[3,'screen']],[1,0]],[1,'fill'],[1,'contain']])
Z([3,'player'])
Z([3,'video'])
Z([[7],[3,'poster']])
Z([[7],[3,'safeArea']])
Z([[2,'!'],[[7],[3,'clearScreen']]])
Z([[7],[3,'showMini']])
Z([[6],[[7],[3,'pullFlow']],[3,'videoUrl']])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'live']],[3,'author']],[3,'liveStatus']],[1,1]],[[2,'==='],[[6],[[7],[3,'live']],[3,'status']],[1,3]]])
Z([[7],[3,'live']])
Z([[7],[3,'pullFlow']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_34=true;
var x=['./pages/jd_live/components/liveRoom/replay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_34_1()
var f7H=_n('view')
_rz(z,f7H,'style',0,e,s,gg)
var c8H=_mz(z,'player',['autoPlay',1,'fillMode',1,'id',2,'mode',3,'poster',4,'safeArea',5,'showControl',6,'showMini',7,'src',8],[],e,s,gg)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,10,e,s,gg)){h9H.wxVkey=1
}
h9H.wxXCkey=1
_(f7H,c8H)
var o0H=_mz(z,'status-bar',['live',11,'pullFlow',1],[],e,s,gg)
_(f7H,o0H)
_(r,f7H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/replay/index.wxml'] = [$gwx83_XC_34, './pages/jd_live/components/liveRoom/replay/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/replay/index.wxml'] = $gwx83_XC_34( './pages/jd_live/components/liveRoom/replay/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/replay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/replay/index.js";define("pages/jd_live/components/liveRoom/replay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../bases/component"),i=e(require("../../../self_npm/miniprogram-computed/index")),o=e(require("../../../emitter/index")),a=e(require("../../../utils/jumpUtils")),s=e(require("../../../utils/mping")),r=e(require("../live-behavior"));new t.JDComponent({behaviors:[i.default,r.default],properties:{poster:{type:String,value:""},liveId:{type:String,value:""},pullFlow:{type:Object,value:{}},show:{type:Boolean,value:!0}},watch:{show:function(e){e&&this.getShareInfo(),e&&this.player?this.player.play():this.player&&this.player.pause()},live:function(e){e.liveId&&this.data.show&&(this.getShareInfo(),this.pageShowExpo())}},data:{safeArea:{top:0},top:0,clearScreen:!1},lifetimes:{ready:function(){this.player=this.selectComponent("#player"),this.properties.show&&this.player&&this.player.play(),this.initSafeArea()},detached:function(){this.pageHideExpo()}},pageLifetimes:{show:function(){var e=this.properties.show;e&&(this.pageShowExpo(),this.player&&this.player.play())},hide:function(){this.player&&this.player.pause(),this.pageHideExpo()}},methods:{pageShowExpo:function(){this.showPageExpo||(this.showPageExpo=!0,this.hidePageExpo=!1,this.enterTime=Date.now(),s.default.exposure({eventId:"W_jdgwxcx_LiveRoomEnterExpo",store:{live:this.data.live}}))},pageHideExpo:function(){if(!this.hidePageExpo&&this.enterTime){var e=Date.now()-this.enterTime;this.showPageExpo=!1,this.hidePageExpo=!0,this.enterTime=null,s.default.exposure({eventId:"W_jdgwxcx_LiveRoomLeaveExpo",store:{live:this.data.live},payload:{duration:e}})}},initSafeArea:function(){if("1"===this.properties.pullFlow.screen){var e=wx.getMenuButtonBoundingClientRect(),t=e.top,i=e.height;this.setData({safeArea:{top:t+i+40},top:t+i+40})}},showBag:function(e){"1"===this.data.pullFlow.screen&&this.setData({safeArea:{top:e.detail.show?0:this.data.top}})},onError:function(e){console.log(e)},onClearScreen:function(){var e=this;this.setData({clearScreen:!this.data.clearScreen},function(){console.log(e.data)})},jumpToLiveRoom:function(){var e=this;1===this.properties.live.author.liveStatus&&(o.default.trigger("changeShowMini",!1),this.$setTimeout(function(){a.default.navigateToLiveRoom({liveId:e.properties.live.author.liveId})},100))}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/replay/index.js'});require("pages/jd_live/components/liveRoom/replay/index.js");$gwx83_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_35 || [];
function gz$gwx83_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'history']],[3,'length']])
Z([[7],[3,'history']])
Z([3,'*this'])
Z([3,'onTap'])
Z([a,[3,'history-word-item '],[[2,'?:'],[[7],[3,'canDelete']],[1,'word-label_action'],[1,'word-label']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[7],[3,'canDelete']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_35=true;
var x=['./pages/jd_live/components/search/historyWord/history-word.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_35_1()
var oBI=_v()
_(r,oBI)
if(_oz(z,0,e,s,gg)){oBI.wxVkey=1
var lCI=_v()
_(oBI,lCI)
var aDI=function(eFI,tEI,bGI,gg){
var xII=_mz(z,'view',['catch:tap',3,'class',1,'data-idx',2,'data-word',3],[],eFI,tEI,gg)
var oJI=_v()
_(xII,oJI)
if(_oz(z,7,eFI,tEI,gg)){oJI.wxVkey=1
}
oJI.wxXCkey=1
_(bGI,xII)
return bGI
}
lCI.wxXCkey=2
_2z(z,1,aDI,e,s,gg,lCI,'item','index','*this')
}
oBI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/search/historyWord/history-word.wxml'] = [$gwx83_XC_35, './pages/jd_live/components/search/historyWord/history-word.wxml'];else __wxAppCode__['pages/jd_live/components/search/historyWord/history-word.wxml'] = $gwx83_XC_35( './pages/jd_live/components/search/historyWord/history-word.wxml' );
	;__wxRoute = "pages/jd_live/components/search/historyWord/history-word";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/search/historyWord/history-word.js";define("pages/jd_live/components/search/historyWord/history-word.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../bases/component"),a=e(require("../../../emitter/index")),r=e(require("../../../utils/mping")),i=e(require("../historyCache")),o=require("../../../behaviors/exposureBP");new t.JDComponent({properties:{},behaviors:[(0,o.exposureBP)(".history-word-item","exposureHistory")],data:{history:[],canDelete:!1},lifetimes:{attached:function(){var e=this;this.onUpdate=function(){e.getCache()},a.default.on("history_cache_update",this.onUpdate),this.getCache()},detached:function(){a.default.off("history_cache_update",this.onUpdate)}},methods:{onTap:function(e){var t=this.data.canDelete,a=e.currentTarget.dataset,o=a.word,n=a.idx;t?(i.default.remove(n),this.getCache()):(this.triggerEvent("search",{word:o}),r.default.click({eventId:"WJDLive_Search_History",payload:{keyword:o,position:n},event:e}))},handleDelete:function(e){var t=e.currentTarget.dataset.flag;this.setData({canDelete:t})},onClear:function(){i.default.clear()},getCache:function(){var e=i.default.get();this.setData({history:e})},exposureHistory:function(e){var t=e.dataset,a=t.idx,i=t.word;r.default.exposure({eventId:"WJDLive_Search_History_Expo",payload:{text:i,position:a}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/search/historyWord/history-word.js'});require("pages/jd_live/components/search/historyWord/history-word.js");$gwx83_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_36 || [];
function gz$gwx83_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'wordsList']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_36=true;
var x=['./pages/jd_live/components/search/hotWords/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_36_1()
var cLI=_v()
_(r,cLI)
if(_oz(z,0,e,s,gg)){cLI.wxVkey=1
}
cLI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/search/hotWords/index.wxml'] = [$gwx83_XC_36, './pages/jd_live/components/search/hotWords/index.wxml'];else __wxAppCode__['pages/jd_live/components/search/hotWords/index.wxml'] = $gwx83_XC_36( './pages/jd_live/components/search/hotWords/index.wxml' );
	;__wxRoute = "pages/jd_live/components/search/hotWords/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/search/hotWords/index.js";define("pages/jd_live/components/search/hotWords/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component"),t=require("../../../api/common"),o=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../utils/mping")),r=require("../../../behaviors/exposureBP");new e.JDComponent({behaviors:[r.exposureBPAfterAction],data:{wordsList:[]},lifetimes:{attached:function(){},ready:function(){this.getHotWords()},detached:function(){}},methods:{getHotWords:function(){var e=this;(0,t.getLiveSearchHotWordToM)().then(function(o){var r=o.code,i=o.subCode,a=o.data;r===t.SUCCESS_CODE&&i===t.SUCCESS_CODE&&e.setData({wordsList:a},function(){e.createExposureBP(".hot-words-item","exposureHotWord")})})},exposureHotWord:function(e){var t=e.dataset,r=t.idx,i=t.item;o.default.exposure({eventId:"WJDLive_Search_HotWord_Expo",payload:{text:i,position:r}})},onTap:function(e){var t=e.currentTarget.dataset,r=t.item,i=t.idx;this.triggerEvent("search",{word:r}),o.default.click({eventId:"WJDLive_Search_HotWord",payload:{keyword:r,position:i},event:e})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/search/hotWords/index.js'});require("pages/jd_live/components/search/hotWords/index.js");$gwx83_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_37 || [];
function gz$gwx83_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTap'])
Z([3,'live-room'])
Z([[6],[[7],[3,'entity']],[3,'liveId']])
Z([3,'cover-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'entity']],[3,'squareIndexImage']])
Z([3,'288'])
Z([3,'live-room-bottom'])
Z([3,'portrait-img'])
Z(z[4])
Z([[6],[[7],[3,'entity']],[3,'authorPic']])
Z([3,'80'])
Z([[6],[[7],[3,'entity']],[3,'coupon']])
Z([[2,'&&'],[[6],[[7],[3,'entity']],[3,'skus']],[[6],[[6],[[7],[3,'entity']],[3,'skus']],[3,'length']]])
Z([3,'sku'])
Z([3,'sku-cover-img'])
Z(z[4])
Z([[6],[[6],[[6],[[7],[3,'entity']],[3,'skus']],[1,0]],[3,'img']])
Z([3,'94'])
Z([3,'sku-detail'])
Z([3,'sku-price'])
Z([[12],[[6],[[7],[3,'format']],[3,'isPrice']],[[5],[[6],[[6],[[6],[[7],[3,'entity']],[3,'skus']],[1,0]],[3,'price']]]])
Z([[2,'!=='],[[12],[[6],[[7],[3,'format']],[3,'getDecimal']],[[5],[[6],[[6],[[6],[[7],[3,'entity']],[3,'skus']],[1,0]],[3,'price']]]],[1,'00']])
Z([[6],[[6],[[6],[[7],[3,'entity']],[3,'skus']],[1,0]],[3,'historyLowestTag']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_37=true;
var x=['./pages/jd_live/components/search/liveRoomCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_37_1()
var oNI=_mz(z,'view',['catch:tap',0,'class',1,'data-live-id',1],[],e,s,gg)
var cOI=_mz(z,'jfs-image',['lazyLoad',-1,'class',3,'mode',1,'src',2,'width',3],[],e,s,gg)
_(oNI,cOI)
var oPI=_n('view')
_rz(z,oPI,'class',7,e,s,gg)
var tSI=_mz(z,'jfs-image',['lazyLoad',-1,'class',8,'mode',1,'src',2,'width',3],[],e,s,gg)
_(oPI,tSI)
var lQI=_v()
_(oPI,lQI)
if(_oz(z,12,e,s,gg)){lQI.wxVkey=1
}
var aRI=_v()
_(oPI,aRI)
if(_oz(z,13,e,s,gg)){aRI.wxVkey=1
var eTI=_n('view')
_rz(z,eTI,'class',14,e,s,gg)
var bUI=_mz(z,'jfs-image',['lazyLoad',-1,'class',15,'mode',1,'src',2,'width',3],[],e,s,gg)
_(eTI,bUI)
var oVI=_n('view')
_rz(z,oVI,'class',19,e,s,gg)
var oXI=_n('view')
_rz(z,oXI,'class',20,e,s,gg)
var fYI=_v()
_(oXI,fYI)
if(_oz(z,21,e,s,gg)){fYI.wxVkey=1
var cZI=_v()
_(fYI,cZI)
if(_oz(z,22,e,s,gg)){cZI.wxVkey=1
}
cZI.wxXCkey=1
}
else{fYI.wxVkey=2
}
fYI.wxXCkey=1
_(oVI,oXI)
var xWI=_v()
_(oVI,xWI)
if(_oz(z,23,e,s,gg)){xWI.wxVkey=1
}
xWI.wxXCkey=1
_(eTI,oVI)
_(aRI,eTI)
}
lQI.wxXCkey=1
aRI.wxXCkey=1
aRI.wxXCkey=3
_(oNI,oPI)
_(r,oNI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/search/liveRoomCard/index.wxml'] = [$gwx83_XC_37, './pages/jd_live/components/search/liveRoomCard/index.wxml'];else __wxAppCode__['pages/jd_live/components/search/liveRoomCard/index.wxml'] = $gwx83_XC_37( './pages/jd_live/components/search/liveRoomCard/index.wxml' );
	;__wxRoute = "pages/jd_live/components/search/liveRoomCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/search/liveRoomCard/index.js";define("pages/jd_live/components/search/liveRoomCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e},r=require("../../../../../bases/component"),i=e(require("../../../utils/jumpUtils")),o=e(require("../../../utils/mping")),a=require("../../../behaviors/exposureBP");new r.JDComponent({properties:{entity:{type:Object,default:{}},idx:{type:Number,default:0},keyword:{type:String,default:""},mtest:{type:String,default:""}},behaviors:[(0,a.exposureBP)(".live-room","exposure")],data:{},methods:{onTap:function(e){var r=this.properties.entity,a=r.liveId,s=r.skus,n={liveId:a};s&&s[0]&&(n.sku=s[0].sku);var p=i.default.navigateToLiveRoom(n);o.default.click({eventId:"WJDLive_Search_LiveCard",payload:t({},this.properties),event:e,target:p})},exposure:function(){var e=this.properties,r=e.entity,i=e.idx,o={eventId:"WJDLive_Search_LiveCard_Expo",payload:t({},this.properties)};this.triggerEvent("exposure",{eventOption:o,eventId:"WJDLive_SearchList_LiveCard_Expo_"+r.liveId+"_"+i},{bubbles:!0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/search/liveRoomCard/index.js'});require("pages/jd_live/components/search/liveRoomCard/index.js");$gwx83_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_38 || [];
function gz$gwx83_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTap'])
Z([3,'sku-card'])
Z([3,'cover-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'entity']],[3,'squareIndexImage']])
Z([3,'288'])
Z([3,'sku-card-bottom'])
Z([[2,'==='],[[6],[[7],[3,'entity']],[3,'isSelf']],[1,1]])
Z([3,'sku-price'])
Z([[12],[[6],[[7],[3,'format']],[3,'isPrice']],[[5],[[6],[[7],[3,'entity']],[3,'price']]]])
Z([[2,'!=='],[[12],[[6],[[7],[3,'format']],[3,'getDecimal']],[[5],[[6],[[7],[3,'entity']],[3,'price']]]],[1,'00']])
Z([[6],[[7],[3,'entity']],[3,'historyLowestTag']])
Z([[6],[[7],[3,'entity']],[3,'coupon']])
Z([3,'sku-author-portrait-img'])
Z(z[3])
Z([[6],[[7],[3,'entity']],[3,'authorPic']])
Z([3,'34'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_38=true;
var x=['./pages/jd_live/components/search/skuCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_38_1()
var o2I=_mz(z,'view',['catch:tap',0,'class',1],[],e,s,gg)
var c3I=_mz(z,'jfs-image',['lazyLoad',-1,'class',2,'mode',1,'src',2,'width',3],[],e,s,gg)
_(o2I,c3I)
var o4I=_n('view')
_rz(z,o4I,'class',6,e,s,gg)
var l5I=_v()
_(o4I,l5I)
if(_oz(z,7,e,s,gg)){l5I.wxVkey=1
}
var t7I=_n('view')
_rz(z,t7I,'class',8,e,s,gg)
var e8I=_v()
_(t7I,e8I)
if(_oz(z,9,e,s,gg)){e8I.wxVkey=1
var o0I=_v()
_(e8I,o0I)
if(_oz(z,10,e,s,gg)){o0I.wxVkey=1
}
o0I.wxXCkey=1
}
else{e8I.wxVkey=2
}
var b9I=_v()
_(t7I,b9I)
if(_oz(z,11,e,s,gg)){b9I.wxVkey=1
}
e8I.wxXCkey=1
b9I.wxXCkey=1
_(o4I,t7I)
var a6I=_v()
_(o4I,a6I)
if(_oz(z,12,e,s,gg)){a6I.wxVkey=1
}
var xAJ=_mz(z,'jfs-image',['lazyLoad',-1,'class',13,'mode',1,'src',2,'width',3],[],e,s,gg)
_(o4I,xAJ)
l5I.wxXCkey=1
a6I.wxXCkey=1
_(o2I,o4I)
_(r,o2I)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/search/skuCard/index.wxml'] = [$gwx83_XC_38, './pages/jd_live/components/search/skuCard/index.wxml'];else __wxAppCode__['pages/jd_live/components/search/skuCard/index.wxml'] = $gwx83_XC_38( './pages/jd_live/components/search/skuCard/index.wxml' );
	;__wxRoute = "pages/jd_live/components/search/skuCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/search/skuCard/index.js";define("pages/jd_live/components/search/skuCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(e[i]=r[i])}return e},r=require("../../../../../bases/component"),i=e(require("../../../utils/jumpUtils")),a=e(require("../../../utils/mping")),n=require("../../../behaviors/exposureBP");new r.JDComponent({properties:{entity:{type:Object,default:{}},idx:{type:Number,default:0},keyword:{type:String,default:""},mtest:{type:String,default:""}},behaviors:[(0,n.exposureBP)(".sku-card","exposure")],data:{},methods:{onTap:function(e){var r=this.properties.entity,n=r.liveId,o=r.sku,s=i.default.navigateToExplain({liveId:n,sku:o});a.default.click({eventId:"WJDLive_Search_SkuCard",payload:t({},this.properties),event:e,target:s})},exposure:function(){var e=this.properties,r=e.entity,i=e.idx,a={eventId:"WJDLive_Search_SkuCard_Expo",payload:t({},this.properties)};this.triggerEvent("exposure",{eventOption:a,eventId:"WJDLive_SearchList_LiveCard_Expo_"+r.liveId+"_"+i},{bubbles:!0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/search/skuCard/index.js'});require("pages/jd_live/components/search/skuCard/index.js");$gwx83_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_39 || [];
function gz$gwx83_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'activityList']],[3,'length']],[1,0]])
Z([3,'index'])
Z([3,'activity'])
Z([[7],[3,'activityList']])
Z(z[2])
Z([[2,'=='],[[6],[[7],[3,'activity']],[3,'type']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'activity']],[3,'type']],[1,3]])
Z([[2,'=='],[[6],[[7],[3,'activity']],[3,'type']],[1,5]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'activity']],[3,'type']],[1,4]],[[2,'=='],[[6],[[7],[3,'activity']],[3,'type']],[1,15]]],[[2,'=='],[[6],[[7],[3,'activity']],[3,'type']],[1,16]]],[[2,'=='],[[6],[[7],[3,'activity']],[3,'type']],[1,17]]])
Z([3,'throttleGetCoupon'])
Z([a,[3,'coupon-banner '],[[2,'&&'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'activity']],[3,'received']],[1,1]],[[2,'=='],[[6],[[7],[3,'activity']],[3,'status']],[1,0]]],[1,'active']]])
Z([[7],[3,'activity']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'activity']],[3,'type']],[1,16]],[[2,'==='],[[6],[[7],[3,'activity']],[3,'type']],[1,17]]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_39=true;
var x=['./pages/jd_live/components/shopBag/activity/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_39_1()
var fCJ=_v()
_(r,fCJ)
if(_oz(z,0,e,s,gg)){fCJ.wxVkey=1
var cDJ=_v()
_(fCJ,cDJ)
var hEJ=function(cGJ,oFJ,oHJ,gg){
var aJJ=_n('view')
_rz(z,aJJ,'class',4,cGJ,oFJ,gg)
var tKJ=_v()
_(aJJ,tKJ)
if(_oz(z,5,cGJ,oFJ,gg)){tKJ.wxVkey=1
}
var eLJ=_v()
_(aJJ,eLJ)
if(_oz(z,6,cGJ,oFJ,gg)){eLJ.wxVkey=1
}
var bMJ=_v()
_(aJJ,bMJ)
if(_oz(z,7,cGJ,oFJ,gg)){bMJ.wxVkey=1
}
var oNJ=_v()
_(aJJ,oNJ)
if(_oz(z,8,cGJ,oFJ,gg)){oNJ.wxVkey=1
var xOJ=_mz(z,'view',['bindtap',9,'class',1,'data-activity',2],[],cGJ,oFJ,gg)
var oPJ=_v()
_(xOJ,oPJ)
if(_oz(z,12,cGJ,oFJ,gg)){oPJ.wxVkey=1
}
oPJ.wxXCkey=1
_(oNJ,xOJ)
}
tKJ.wxXCkey=1
eLJ.wxXCkey=1
bMJ.wxXCkey=1
oNJ.wxXCkey=1
_(oHJ,aJJ)
return oHJ
}
cDJ.wxXCkey=2
_2z(z,3,hEJ,e,s,gg,cDJ,'activity','index','')
}
fCJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/shopBag/activity/index.wxml'] = [$gwx83_XC_39, './pages/jd_live/components/shopBag/activity/index.wxml'];else __wxAppCode__['pages/jd_live/components/shopBag/activity/index.wxml'] = $gwx83_XC_39( './pages/jd_live/components/shopBag/activity/index.wxml' );
	;__wxRoute = "pages/jd_live/components/shopBag/activity/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/shopBag/activity/index.js";define("pages/jd_live/components/shopBag/activity/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}var i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(e[o]=i[o])}return e},o=require("../../../../../bases/component"),n=e(require("../../../self_npm/miniprogram-computed/index")),r=require("../../../api/common"),a=require("../../../utils/common"),u=require("../../../utils/webSocket"),c=e(require("../../../utils/mping")),p=e(require("../../../utils/jumpUtils")),l=e(require("../../../utils/loginUtils")),s=require("../../../../../common/utils"),v=[2,4,15,16,17];new o.JDComponent({behaviors:[n.default],properties:{activity:{type:Array,value:[]},pullFlow:{type:Object,value:{}},live:{type:Object,value:{}}},computed:{activityList:function(e){var t=e.activity,o=(void 0===t?[]:t).map(function(e,t){return i({},e,{_index:t})});return o.filter(function(e){return v.includes(Number(e.type))})}},methods:{goShopDetail:function(e){p.default.navigateToH5({page:e.currentTarget.dataset.activity.jump})},goProductDetail:function(e){p.default.navigateToProduct({sku:e.currentTarget.dataset.activity.skuId})},liveShoppingBasketCouponToM:function(e){var i=this,o=e.currentTarget.dataset.activity,n=o._index,s=o.desc,v=o.type,d=o.couponType,f=o.couponKey;if(1!==o.received){c.default.click({eventId:"WJDLive_Live_Bag_Coupon",event:e,store:{live:this.properties.live},payload:{index:n,couponID:o.couponId}});var g="activity["+n+"].received";(0,r.liveShoppingBasketCouponWithEidToM)({receiveType:16===v||17===v?"1":"0",activityKey:f,channelType:d,desc:s}).then(function(o){var n=o.subCode,r=o.data;if(999===n){i.setData(t({},g,1));var c=i.properties.pullFlow.status;if(1===c||10===c){var s=i.properties.live,v=s.liveId,d=s.nickName,f=s.pin;(0,u.globalSendMsg)(v,(0,a.getChatGroupUpData)({type:"viewer_get_coupon",groupid:v,nickName:d,pin:f,content:d+"领取了优惠券"}))}}else if(14===n||15===n)i.setData(t({},g,1));else if(3===n)return void l.default.checkLogin().then(function(t){if(t)wx.showToast({title:r||"活动太火爆了，很抱歉没抢到",icon:"none"});else{var o=encodeURIComponent((0,a.getCurrentPagePath)());p.default.redirectToLogin({returnPage:o}).then(function(){i.liveShoppingBasketCouponToM(e)})}});wx.showToast({title:r||"活动太火爆了，很抱歉没抢到",icon:"none"})})}},throttleGetCoupon:(0,s.throttle)(function(e){this.liveShoppingBasketCouponToM(e)},500)}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/shopBag/activity/index.js'});require("pages/jd_live/components/shopBag/activity/index.js");$gwx83_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_40 || [];
function gz$gwx83_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'showShopBag'])
Z([3,'shop-bag-icon'])
Z([[2,'<'],[[7],[3,'num']],[1,999]])
Z([a,[3,'product-dialog '],[[2,'&&'],[[7],[3,'show']],[1,'show']],[3,' ']])
Z([[7],[3,'show']])
Z([3,'product-container'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showLoading']]],[[2,'=='],[[6],[[7],[3,'skuList']],[3,'length']],[1,0]]])
Z([[7],[3,'batchSetRecycleData']])
Z([3,'onAbort'])
Z([3,'onPulling'])
Z([3,'onRefresh'])
Z([3,'onScrollToLower'])
Z([3,'product-inner'])
Z([[7],[3,'recycleHeight']])
Z([a,[3,'shopBag-'],[[7],[3,'liveId']]])
Z([3,'black'])
Z([3,'true'])
Z([[7],[3,'refresherTriggered']])
Z([[2,'?:'],[[7],[3,'scrollToTop']],[1,0],[1,undefined]])
Z([[7],[3,'recycleList']])
Z([3,'skuId'])
Z([3,'askExplain'])
Z([3,'expoProduct'])
Z([3,'goExplain'])
Z([[6],[[7],[3,'item']],[3,'__index__']])
Z([[7],[3,'item']])
Z([[7],[3,'live']])
Z(z[24])
Z(z[25])
Z([[7],[3,'pullFlow']])
Z([[2,'||'],[[7],[3,'showLoading']],[[2,'&&'],[[7],[3,'showFinish']],[[2,'>'],[[6],[[7],[3,'skuList']],[3,'length']],[1,0]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_40=true;
var x=['./pages/jd_live/components/shopBag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_40_1()
var cRJ=_n('view')
var hSJ=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,2,e,s,gg)){oTJ.wxVkey=1
}
oTJ.wxXCkey=1
_(cRJ,hSJ)
var cUJ=_n('view')
_rz(z,cUJ,'class',3,e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
if(_oz(z,4,e,s,gg)){oVJ.wxVkey=1
}
var lWJ=_n('view')
_rz(z,lWJ,'class',5,e,s,gg)
var aXJ=_v()
_(lWJ,aXJ)
if(_oz(z,6,e,s,gg)){aXJ.wxVkey=1
}
var tYJ=_mz(z,'recycle-view',['catchtouchmove',-1,'scrollY',-1,'batch',7,'bind:refresherabort',1,'bind:refresherpulling',2,'bind:refresherrefresh',3,'bind:scrolltolower',4,'class',5,'height',6,'id',7,'refresherDefaultStyle',8,'refresherEnabled',9,'refresherTriggered',10,'scrollTop',11],[],e,s,gg)
var b1J=_v()
_(tYJ,b1J)
var o2J=function(o4J,x3J,f5J,gg){
var h7J=_n('recycle-item')
var o8J=_mz(z,'product',['bind:askexplain',21,'bind:exposure',1,'bind:goexplain',2,'data-position',3,'data-product',4,'live',5,'position',6,'product',7,'pullFlow',8],[],o4J,x3J,gg)
_(h7J,o8J)
_(f5J,h7J)
return f5J
}
b1J.wxXCkey=4
_2z(z,19,o2J,e,s,gg,b1J,'item','index','skuId')
var eZJ=_v()
_(tYJ,eZJ)
if(_oz(z,30,e,s,gg)){eZJ.wxVkey=1
}
eZJ.wxXCkey=1
_(lWJ,tYJ)
aXJ.wxXCkey=1
_(cUJ,lWJ)
oVJ.wxXCkey=1
_(cRJ,cUJ)
_(r,cRJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/shopBag/index.wxml'] = [$gwx83_XC_40, './pages/jd_live/components/shopBag/index.wxml'];else __wxAppCode__['pages/jd_live/components/shopBag/index.wxml'] = $gwx83_XC_40( './pages/jd_live/components/shopBag/index.wxml' );
	;__wxRoute = "pages/jd_live/components/shopBag/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/shopBag/index.js";define("pages/jd_live/components/shopBag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(t[o]=i[o])}return t},i=function(){function t(t,e){var i=[],o=!0,n=!1,s=void 0;try{for(var a,r=t[Symbol.iterator]();!(o=(a=r.next()).done)&&(i.push(a.value),!e||i.length!==e);o=!0);}catch(t){n=!0,s=t}finally{try{!o&&r.return&&r.return()}finally{if(n)throw s}}return i}return function(e,i){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return t(e,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),o=require("../../../../bases/component"),n=t(require("../../self_npm/@jd/mp-recycle-view/index")),s=t(require("../../self_npm/miniprogram-computed/index")),a=t(require("../../utils/mping")),r=require("../../utils/common"),l=require("../../utils/webSocket"),p=require("../../api/common"),u=t(require("../../utils/jumpUtils")),h=t(require("../../emitter/index")),c=require("../../utils/PopUpUtils"),d=t(c),v=t(require("../../utils/loginUtils"));new o.JDComponent({behaviors:[s.default],properties:{num:{type:Number,value:0},live:{type:Object,value:{}},liveId:{type:String,value:""},pullFlow:{type:Object,value:{}},showComponent:{type:Boolean,value:!1},sku:{type:String,value:""}},options:{addGlobalClass:!1},data:{show:!1,shopCart:{},skuList:[],refresherTriggered:!1,showLoading:!0,showFinish:!1,scrollToTop:!1,recycleHeight:600},lifetimes:{ready:function(){var t=this;this.createSelectorQuery().selectViewport().boundingClientRect().select(".product-container").fields({computedStyle:["top"]}).exec(function(e){t.init(e)}),this.expoList=[],this.popUpItem=new c.PopUpItem(c.PopUpType.SHOPBAG,this.showBag.bind(this),this.showBag.bind(this))},detached:function(){this.ctx.destroy(),d.default.shift(this.popUpItem)}},watch:{show:function(t){var e=this;t?this.liveCartDetailToMini(!0,function(){e.setData({showLoading:!1})}):this.setData({scrollToTop:!0})},showComponent:function(t){var e=this;if(console.log("[shopBag show Component",this.properties.liveId,this.properties.source,t),t&&this.ctx){var i=this.ctx.getList();if(0===i.length){var o=this.data.skuList,n=void 0===o?[]:o;wx.nextTick(function(){e.ctx.forceUpdate(function(){e.ctx.splice(0,i.length,n)},!0)})}}}},methods:{init:function(t){var e=i(t,2),o=e[0],s=e[1],a=void 0===s?{}:s,r=o.height,l=o.width,p=a.top,u=void 0===p?0:p;this.setData({recycleHeight:r-parseInt(u.replace("px",""),10)-36});var h=this.properties.liveId;this.ctx=(0,n.default)({id:"shopBag-"+h,dataKey:"recycleList",page:this,itemSize:{width:l,height:137}}),this.ctx.append([])},showBag:function(){var t=this;t.setData({show:!t.data.show},function(){this.triggerEvent("showBag",{show:t.data.show})})},showShopBag:function(t){a.default.click({eventId:"W_jdgwxcx_Liveroom_ProductList",store:{live:this.properties.live},event:t}),d.default.push(this.popUpItem)},hideShopBag:function(){d.default.shift(this.popUpItem)},goShopCart:function(t){var e=u.default.navigateToCart();a.default.click({eventId:"WJDLive_Live_Bag_Cart",event:t,target:e,store:{live:this.properties.live}})},expoProduct:function(t){var e=t.detail,i=e.eventId,o=e.eventOption,n=this.properties.live,s=this.data.show;!this.expoList.includes(i)&&s&&(this.expoList.push(i),o.store={live:n},a.default.exposure(o))},goExplain:function(t){var e=this,i=t.currentTarget.dataset,o=i.product,n=void 0===o?{}:o,s=i.position,r=this.properties,l=r.liveId,p=r.pullFlow,c=r.live,d=n.sku,v=n.explain;h.default.trigger("changeShowMini",!1),this.$setTimeout(function(){var i=u.default.navigateToExplain({liveId:l,sku:d,inner:1},{eventOption:{type:"sendExplainDataOnLoad",data:{pullFlow:p,live:c,product:n}}});a.default.click({eventId:"WJDLive_Live_PdIntroducePoint",store:{live:e.properties.live},payload:{sku:d,explain:v,position:s},target:i,event:t})},100)},askExplain:function(t){var e=this;v.default.checkLogin().then(function(i){if(i)e.doAskExplain(t);else{var o=encodeURIComponent((0,r.getCurrentPagePath)());u.default.redirectToLogin({returnPage:o}).then(function(){e.askExplain(t)})}})},doAskExplain:function(t){var e=t.currentTarget.dataset,i=e.product,o=e.position,n=i.sku,s=i.sort,u=i.explain,h=this.properties.live,c=h.liveId,d=h.nickName,v=h.pin,f=h.isPlus,g=(0,r.getChatGroupUpData)({type:"viewer_ask_explain",skuId:n,sort:s+"号",groupid:c,nickName:d,pin:v,plus:f});(0,l.globalSendMsg)(c,g,!0),this.disableAskExplain(n),(0,p.askForExplanationV1020)({liveId:c,sku:n,source:2}),a.default.click({eventId:"WJDLive_Live_PdIntroducePoint",store:{live:this.properties.live},payload:{sku:n,explain:u,position:o},event:t}),wx.showToast({title:"收到请求，稍后主播将为您讲解",icon:"none"}),console.log(g)},disableAskExplain:function(t){var i=this.data.shopCart;i.skuList.find(function(e){return e.sku===t}).explain.askDisabled=!0,this.setData({shopCart:e({},i)})},liveCartDetailToMini:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],i=arguments[1],o=this.properties,n=o.sku,s=o.liveId,a=this.data.shopCart.pageInfo;(0,p.liveCartDetailToM)({id:s,sku:n,pageInfo:e?void 0:a}).then(function(o){var n=o.code,s=o.subCode,a=o.data;n===p.SUCCESS_CODE&&s===p.SUCCESS_CODE&&a&&t.setData({shopCart:a,showFinish:!a.pageInfo},function(){var o=a.skuList;if(e){t.setData({skuList:o});var n=t.ctx.getList();t.ctx.forceUpdate(function(){console.log("[shopBag ctx splice"),t.ctx.splice(0,n.length,o)},!0)}else t.data.skuList.concat(o),console.log("[shopBag ctx append"),t.ctx.append(o);i&&i()})})},onScrollToLower:function(){var t=this;this._loadMore||this.data.showFinish||(this._loadMore=!0,this.setData({showLoading:!0}),this.liveCartDetailToMini(!1,function(){t._loadMore=!1,t.setData({showLoading:!1})}))},onRefresh:function(){var t=this;this._freshing||(this._freshing=!0,this.setData({showLoading:!0,refresherTriggered:!0}),this.liveCartDetailToMini(!0,function(){t._freshing=!1,t.setData({showLoading:!1,refresherTriggered:!1})}))},onPulling:function(){},onAbort:function(){},onScroll:function(){var t=this.ctx.getViewportItems();console.log(t.map(function(t){return t.sort}))}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/shopBag/index.js'});require("pages/jd_live/components/shopBag/index.js");$gwx83_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_41 || [];
function gz$gwx83_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[1,'product-item-right']],[[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'blockInfo']],[3,'name']]]],[1,'disabled']]]])
Z([3,'product-item-info'])
Z([[6],[[7],[3,'product']],[3,'businessTag']])
Z([3,'product-item-extra'])
Z([[6],[[7],[3,'product']],[3,'activity']])
Z([[10],[[6],[[7],[3,'product']],[3,'activity']]])
Z([3,'activity'])
Z([[6],[[7],[3,'product']],[3,'benefitTag']])
Z([[10],[[6],[[7],[3,'product']],[3,'benefitTag']]])
Z([3,'benefitTag'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'blockInfo']],[3,'name']]]])
Z([3,'product-bottom'])
Z([3,'product-price-area'])
Z([[7],[3,'showCountdown']])
Z([[10],[[6],[[7],[3,'product']],[3,'priceContent']]])
Z([3,'price'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'product']],[3,'btnActionTag']],[[2,'=='],[[6],[[6],[[7],[3,'product']],[3,'btnActionTag']],[3,'buyBtn']],[1,1]]],[[2,'!'],[[6],[[7],[3,'blockInfo']],[3,'name']]]])
Z([[9],[[9],[[9],[[9],[[8],'buyBtn',[[6],[[7],[3,'product']],[3,'btnActionTag']]],[[8],'countdownTitleType',[[7],[3,'countdownTitleType']]]],[[8],'currentTime',[[7],[3,'currentTime']]]],[[8],'startTime',[[6],[[7],[3,'product']],[3,'startTime']]]],[[8],'endTime',[[6],[[7],[3,'product']],[3,'endTime']]]])
Z([3,'btn-area'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_41=true;
var x=['./pages/jd_live/components/shopBag/product/content/index.wxml','compTpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_41_1()
var o0J=e_[x[0]].i
_ai(o0J,x[1],e_,x[0],2,2)
var lAK=_n('view')
_rz(z,lAK,'class',0,e,s,gg)
var aBK=_n('view')
_rz(z,aBK,'class',1,e,s,gg)
var tCK=_v()
_(aBK,tCK)
if(_oz(z,2,e,s,gg)){tCK.wxVkey=1
}
var eDK=_n('view')
_rz(z,eDK,'class',3,e,s,gg)
var bEK=_v()
_(eDK,bEK)
if(_oz(z,4,e,s,gg)){bEK.wxVkey=1
var oHK=_v()
_(bEK,oHK)
var fIK=_oz(z,6,e,s,gg)
var cJK=_gd(x[0],fIK,e_,d_)
if(cJK){
var hKK=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
oHK.wxXCkey=3
cJK(hKK,hKK,oHK,gg)
gg.f=cur_globalf
}
else _w(fIK,x[0],17,12)
}
var oFK=_v()
_(eDK,oFK)
if(_oz(z,7,e,s,gg)){oFK.wxVkey=1
var oLK=_v()
_(oFK,oLK)
var cMK=_oz(z,9,e,s,gg)
var oNK=_gd(x[0],cMK,e_,d_)
if(oNK){
var lOK=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
oLK.wxXCkey=3
oNK(lOK,lOK,oLK,gg)
gg.f=cur_globalf
}
else _w(cMK,x[0],22,12)
}
var xGK=_v()
_(eDK,xGK)
if(_oz(z,10,e,s,gg)){xGK.wxVkey=1
}
bEK.wxXCkey=1
oFK.wxXCkey=1
xGK.wxXCkey=1
_(aBK,eDK)
tCK.wxXCkey=1
_(lAK,aBK)
var aPK=_n('view')
_rz(z,aPK,'class',11,e,s,gg)
var eRK=_n('view')
_rz(z,eRK,'class',12,e,s,gg)
var bSK=_v()
_(eRK,bSK)
if(_oz(z,13,e,s,gg)){bSK.wxVkey=1
}
var oTK=_v()
_(eRK,oTK)
var xUK=_oz(z,15,e,s,gg)
var oVK=_gd(x[0],xUK,e_,d_)
if(oVK){
var fWK=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
oTK.wxXCkey=3
oVK(fWK,fWK,oTK,gg)
gg.f=cur_globalf
}
else _w(xUK,x[0],38,55)
bSK.wxXCkey=1
_(aPK,eRK)
var tQK=_v()
_(aPK,tQK)
if(_oz(z,16,e,s,gg)){tQK.wxVkey=1
var cXK=_v()
_(tQK,cXK)
var hYK=_oz(z,18,e,s,gg)
var oZK=_gd(x[0],hYK,e_,d_)
if(oZK){
var c1K=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
cXK.wxXCkey=3
oZK(c1K,c1K,cXK,gg)
gg.f=cur_globalf
}
else _w(hYK,x[0],41,10)
}
tQK.wxXCkey=1
_(lAK,aPK)
_(r,lAK)
o0J.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/shopBag/product/content/index.wxml'] = [$gwx83_XC_41, './pages/jd_live/components/shopBag/product/content/index.wxml'];else __wxAppCode__['pages/jd_live/components/shopBag/product/content/index.wxml'] = $gwx83_XC_41( './pages/jd_live/components/shopBag/product/content/index.wxml' );
	;__wxRoute = "pages/jd_live/components/shopBag/product/content/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/shopBag/product/content/index.js";define("pages/jd_live/components/shopBag/product/content/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){return e>70?6e4:e>30?4e4:e>20?1e4:e>10?5e3:1e3}var o=require("../../../../../../bases/component"),n=e(require("../../../../self_npm/miniprogram-computed/index")),i=require("../../../../../../common/utils"),u=require("../../../../api/common"),c=require("../../../../utils/common"),r=e(require("../../../../utils/jumpUtils")),a=e(require("../../../../utils/loginUtils")),d=require("../../../../utils/util");new o.JDComponent({options:{virtualHost:!0},behaviors:[n.default],properties:{product:{type:Object,value:{}},live:{type:Object,value:{}},blockInfo:{type:Object,value:{allowJump:!0}}},computed:{countdownTitleType:function(e){var t=e.product,o=e.blockInfo,n=e.currentTime,i=t.startTime,u=void 0===i?0:i,c=t.endTime,r=void 0===c?0:c,a=t.countdown,d=(a||{}).countdownType;return u&&r&&a&&3!=d&&!o.name?u-n>864e5&&u<n?0:n<u?1:n<r?2:3:-1},countdown:function(e){var t=e.product,o=e.countdownTitleType,n=e.currentTime,i=t.startTime,u=void 0===i?0:i,c=t.endTime,r=void 0===c?0:c,a=t.countdown,d=(a||{}).displayTime,s=void 0===d?0:d;return 0===o?Math.round((r-n-s)/1e3):1===o?Math.round((u-n)/1e3):2===o?Math.round((r-n)/1e3):0},showCountdown:function(e){var t=e.countdown;return-1!=e.countdownTitleType&&t<86400}},data:{currentTime:d.LiveDate.serverNow(),countdownTitleType:0,countdown:0},watch:{"product.startTime,product.endTime":function(){this.setData({currentTime:d.LiveDate.serverNow()})},"countdownTitleType, countdown":function(e,o){var n=this;if(-1!==e&&3!==e){this.$clearTimeout(this.countdownTimer);var i=0==e?t(o):1e3;this.countdownTimer=this.$setTimeout(function(){n.countdownTimer=null,n.setData({currentTime:d.LiveDate.serverNow()})},i)}}},lifetimes:{ready:function(){},detached:function(){this.$clearTimeout(this.countdownTimer)}},methods:{couponPurchase:function(e){var t=this;(0,u.liveShoppingBasketCouponWithEidToM)({receiveType:"1",activityKey:e.activityKey,channelType:e.channelType}).then(function(o){var n=o.code,i=o.subCode,u=o.data;0===n&&3===i?a.default.checkLogin().then(function(o){if(!o){var n=encodeURIComponent((0,c.getCurrentPagePath)());r.default.redirectToLogin({returnPage:n}).then(function(){t.couponPurchase(e)})}}):0===n&&u?wx.showToast({title:u,icon:"none",duration:2200,mask:!0,complete:function(){t.$setTimeout(function(){t.triggerEvent("godetail",{couponID:e.activityKey},{bubbles:!0,composed:!0})},2e3)}}):wx.showToast({title:"优惠券领取失败",icon:"none"})})},debounceClick:(0,i.debounce)(function(){var e=this.data,t=e.product,o=e.blockInfo,n=e.currentTime,i=t.btnActionTag,u=t.benefitTag,c=t.startTime,r=t.endTime;o.name?wx.showToast({title:"此渠道不支持购买"+o.name,icon:"none"}):1!=i.clickableJudgeTime&&1!=i.couponJudgeTime||!(n<c||n>r)?1!=i.clickable&&1!=i.clickableJudgeTime&&1!=i.couponJudgeTime?wx.showToast({title:i.clickableTip||"暂不支持购买",icon:"none"}):u&&u.couponTag&&u.couponTag.activityKey?this.couponPurchase(u.couponTag):this.triggerEvent("godetail",{},{bubbles:!0,composed:!0}):wx.showToast({title:n<c?"活动未开始，晚点再来享低价~":n>r?"活动已结束，下次早点来哦":i.clickableTip||"不在可领取时间范围内",icon:"none"})},500,{leading:!0,trailing:!1})}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/shopBag/product/content/index.js'});require("pages/jd_live/components/shopBag/product/content/index.js");$gwx83_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_42 || [];
function gz$gwx83_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goProductDetail'])
Z(z[0])
Z([a,[3,'product-item '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'product']],[3,'explain']],[[2,'==='],[[6],[[6],[[7],[3,'product']],[3,'explain']],[3,'type']],[1,3]]],[1,'explaining'],[1,'']]])
Z([3,'product-item-left'])
Z([3,'product-item-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'product']],[3,'skuImg']])
Z([3,'238'])
Z([[2,'=='],[[6],[[6],[[7],[3,'product']],[3,'imgTag']],[3,'imgTagUiType']],[1,1]])
Z([[2,'=='],[[6],[[6],[[7],[3,'product']],[3,'imgTag']],[3,'imgTagUiType']],[1,2]])
Z([[6],[[6],[[7],[3,'product']],[3,'imgTag']],[3,'evaluate']])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'product']],[3,'skuType']],[1,25]],[[2,'!='],[[6],[[7],[3,'product']],[3,'skuStatus']],[1,0]]])
Z([[7],[3,'showExplain']])
Z([[7],[3,'blockInfo']])
Z([[7],[3,'live']])
Z([[7],[3,'product']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_42=true;
var x=['./pages/jd_live/components/shopBag/product/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_42_1()
var l3K=_mz(z,'view',['bind:godetail',0,'bindtap',1,'class',1],[],e,s,gg)
var a4K=_n('view')
_rz(z,a4K,'class',3,e,s,gg)
var o8K=_mz(z,'jd-image',['lazyLoad',-1,'class',4,'mode',1,'src',2,'width',3],[],e,s,gg)
_(a4K,o8K)
var t5K=_v()
_(a4K,t5K)
if(_oz(z,8,e,s,gg)){t5K.wxVkey=1
}
else if(_oz(z,9,e,s,gg)){t5K.wxVkey=2
var x9K=_v()
_(t5K,x9K)
if(_oz(z,10,e,s,gg)){x9K.wxVkey=1
}
x9K.wxXCkey=1
}
var e6K=_v()
_(a4K,e6K)
if(_oz(z,11,e,s,gg)){e6K.wxVkey=1
}
var b7K=_v()
_(a4K,b7K)
if(_oz(z,12,e,s,gg)){b7K.wxVkey=1
}
t5K.wxXCkey=1
e6K.wxXCkey=1
b7K.wxXCkey=1
_(l3K,a4K)
var o0K=_mz(z,'content',['blockInfo',13,'live',1,'product',2],[],e,s,gg)
_(l3K,o0K)
_(r,l3K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/shopBag/product/index.wxml'] = [$gwx83_XC_42, './pages/jd_live/components/shopBag/product/index.wxml'];else __wxAppCode__['pages/jd_live/components/shopBag/product/index.wxml'] = $gwx83_XC_42( './pages/jd_live/components/shopBag/product/index.wxml' );
	;__wxRoute = "pages/jd_live/components/shopBag/product/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/shopBag/product/index.js";define("pages/jd_live/components/shopBag/product/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}var i=require("../../../../../bases/component"),r=e(require("../../../self_npm/miniprogram-computed/index")),o=require("../../../behaviors/exposureBP"),n=e(require("../../../emitter/index")),a=require("../../../utils/common"),u=e(require("../../../utils/mping")),l=e(require("../../../utils/configUtils")),s=e(require("../../../utils/loginUtils")),p=e(require("../../../utils/jumpUtils")),c=require("../../../config/global"),d=require("../../../utils/webSocket"),v=require("../../../../../common/utils");new i.JDComponent({properties:{product:{type:Object,value:{}},position:{type:Number},live:{type:Object,value:{}},pullFlow:{type:Object,value:{}}},behaviors:[(0,o.exposureBP)(".product-item","exposure"),r.default],options:{addGlobalClass:!1},data:{},computed:{showExplain:function(e){var t=e.product.explain;if(!t)return!1;var i=t.type,r=l.default.getConfig("functionSwitch.reserveExplain");return!(!i||!(4!==i&&5!==i||r))},blockInfo:function(e){var t=e.product.skuType;return c.SKU_TYPE_BLOCK["type_"+t]||{allowJump:!0}}},lifetimes:{attached:function(){this.reserveExplainCallBack=this.reserveExplainCallBack.bind(this)}},methods:{exposure:function(){var e=this.properties,t=e.product,i=e.position,r={eventId:"W_jdgwxcx_Liveroom_ProductListCardExpo",payload:{item:t,position:i}};this.triggerEvent("exposure",{eventOption:r,eventId:"W_jdgwxcx_Liveroom_ProductListCardExpo_"+t.sku+"_"+i},{bubbles:!0})},tapExplain:(0,v.debounce)(function(e){var t=this,i=this.properties,r=i.product,o=i.live,l=o.liveId,c=r.explain,d=void 0===c?{}:c,v=r.sku,b=d.type;3!==b?2===b?this.triggerEvent("goexplain",r,{bubbles:!0}):1!==b||d.askDisabled?4!==b&&5!==b||s.default.checkLogin().then(function(i){if(i)n.default.trigger("subscribe-msg",{subscribeType:a.subscribeMsgType.RESERVE_EXPLAIN,isSubscribe:4===b,payload:{tmplId:"P_SCUEYtk7b3vOVx_ixR00fJiUgMhZAXr6UUPjKzVk4",liveId:l,sku:v,type:b,callback:t.reserveExplainCallBack}}),u.default.click({eventId:"WJDLive_Live_Notice_PdIntroducePoint",payload:{sku:v,btnType:4===b?1:2},store:{live:o},event:e});else{var r=encodeURIComponent((0,a.getCurrentPagePath)());p.default.redirectToLogin({returnPage:r}).then(function(){t.tapExplain(e)})}}):this.triggerEvent("askexplain",r,{bubbles:!0}):wx.showToast({title:"主播正在讲解该商品",icon:"none",duration:3e3})},500,{leading:!0,trailing:!1}),reserveExplainCallBack:function(e){var i=e.successful,r=e.type;if(i){var o="product.explain.text";if(4===r){var n;this.setData((n={},t(n,o,"已预约"),t(n,"product.explain.type",5),n))}else{var a;this.setData((a={},t(a,o,"约讲解"),t(a,"product.explain.type",4),a))}}},goProductDetail:(0,v.debounce)(function(e){var t=e.detail.couponID,i=this.data.blockInfo,r=this.properties,o=r.product,n=r.pullFlow,l=r.live,s=r.position;if(i.allowJump){if(1===n.status||10===n.status){var c=l.liveId,v=l.nickName,b=l.pin;(0,d.globalSendMsg)(c,(0,a.getChatGroupUpData)({type:"viewer_buy_product",product_id:o.skuId,sort:o.imgTag.sort+"号",groupid:c,nickName:v,pin:b}))}u.default.click({eventId:"W_jdgwxcx_Liveroom_ProductListCardClick",store:{live:this.properties.live},payload:{position:s,item:o,couponID:t},event:e}),p.default.navigateToProduct(o)}else wx.showToast({title:"此渠道不支持购买"+i.name,icon:"none"})},500,{leading:!0,trailing:!1})}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/shopBag/product/index.js'});require("pages/jd_live/components/shopBag/product/index.js");$gwx83_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_43 || [];
function gz$gwx83_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'shop']],[[6],[[7],[3,'shop']],[3,'name']]])
Z([3,'product-brand'])
Z([[6],[[7],[3,'shop']],[3,'tag']])
Z([[6],[[7],[3,'shop']],[3,'isGoodShop']])
Z([[2,'>'],[[6],[[7],[3,'ratingScore']],[1,0]],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_43=true;
var x=['./pages/jd_live/components/shopBag/shop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_43_1()
var cBL=_v()
_(r,cBL)
if(_oz(z,0,e,s,gg)){cBL.wxVkey=1
var hCL=_n('view')
_rz(z,hCL,'class',1,e,s,gg)
var oDL=_v()
_(hCL,oDL)
if(_oz(z,2,e,s,gg)){oDL.wxVkey=1
}
var cEL=_v()
_(hCL,cEL)
if(_oz(z,3,e,s,gg)){cEL.wxVkey=1
}
var oFL=_v()
_(hCL,oFL)
if(_oz(z,4,e,s,gg)){oFL.wxVkey=1
}
oDL.wxXCkey=1
cEL.wxXCkey=1
oFL.wxXCkey=1
_(cBL,hCL)
}
cBL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/shopBag/shop/index.wxml'] = [$gwx83_XC_43, './pages/jd_live/components/shopBag/shop/index.wxml'];else __wxAppCode__['pages/jd_live/components/shopBag/shop/index.wxml'] = $gwx83_XC_43( './pages/jd_live/components/shopBag/shop/index.wxml' );
	;__wxRoute = "pages/jd_live/components/shopBag/shop/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/shopBag/shop/index.js";define("pages/jd_live/components/shopBag/shop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../bases/component"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../utils/jumpUtils"));new t.JDComponent({properties:{shop:{type:Object,value:{}}},data:{ratingScore:[0,0,0,0,0]},options:{addGlobalClass:!1},lifetimes:{attached:function(){this.setRatingScore()}},methods:{jumpToShop:function(t){e.default.navigateToH5({page:t.currentTarget.dataset.shop.jump})},setRatingScore:function(){var t=this.data.ratingScore,e=this.properties.shop.scoreRankRateGrade,a=parseFloat(e);if(a>=2.5){for(var o=0;o<5;o++)a>=1?t[o]=1:a>0&&(t[o]=a),a-=1;this.setData({ratingScore:t})}}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/shopBag/shop/index.js'});require("pages/jd_live/components/shopBag/shop/index.js");$gwx83_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_44 || [];
function gz$gwx83_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'live']],[3,'author']])
Z([3,'imgBox'])
Z(z[1])
Z([3,'headImg'])
Z([[6],[[6],[[7],[3,'live']],[3,'author']],[3,'avatar']])
Z([3,'60'])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'live']],[3,'status']],[1,1]],[[2,'==='],[[6],[[7],[3,'live']],[3,'status']],[1,10]]],[[2,'==='],[[6],[[7],[3,'live']],[3,'status']],[1,11]]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_44=true;
var x=['./pages/jd_live/components/statusBar/anchorCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_44_1()
var aHL=_v()
_(r,aHL)
if(_oz(z,0,e,s,gg)){aHL.wxVkey=1
var tIL=_mz(z,'view',['class',1,'ref',1],[],e,s,gg)
var bKL=_mz(z,'jfs-image',['class',3,'src',1,'width',2],[],e,s,gg)
_(tIL,bKL)
var eJL=_v()
_(tIL,eJL)
if(_oz(z,6,e,s,gg)){eJL.wxVkey=1
}
eJL.wxXCkey=1
_(aHL,tIL)
}
aHL.wxXCkey=1
aHL.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/statusBar/anchorCard/index.wxml'] = [$gwx83_XC_44, './pages/jd_live/components/statusBar/anchorCard/index.wxml'];else __wxAppCode__['pages/jd_live/components/statusBar/anchorCard/index.wxml'] = $gwx83_XC_44( './pages/jd_live/components/statusBar/anchorCard/index.wxml' );
	;__wxRoute = "pages/jd_live/components/statusBar/anchorCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/statusBar/anchorCard/index.js";define("pages/jd_live/components/statusBar/anchorCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var o=require("../../../../../bases/component"),t=require("../../../api/common"),i=e(require("../../../emitter/index")),l=e(require("../../../utils/jumpUtils")),r=e(require("../../../utils/mping")),n=e(require("../../../utils/loginUtils")),u=require("../../../utils/common"),s=require("../../../behaviors/exposureBP");new o.JDComponent({behaviors:[s.exposureBPAfterAction],properties:{live:{type:Object,value:{}},viewer:{type:Number,value:0}},data:{isFollowed:!0},lifetimes:{ready:function(){this.autoFollowed=this.autoFollowed.bind(this),i.default.on("autoFollowed",this.autoFollowed)},detached:function(){i.default.off("autoFllowed",this.autoFollowed)}},observers:{"live.author.followStatus":function(e){var o=this;0===e&&this.setData({isFollowed:!1},function(){o.createExposureBP(".no-follow","exposureFollowBtn")})}},methods:{follow:function(e){var o=this;n.default.checkLogin().then(function(t){if(t)o.doFollow(e);else{var i=encodeURIComponent((0,u.getCurrentPagePath)());l.default.redirectToLogin({returnPage:i}).then(function(){o.follow(e)})}})},doFollow:function(e){var o=this,i=this.properties.live.author,l=this.data.isFollowed;(0,t.followAuthorToM)({authorId:i.authorId,op:l?2:1}).then(function(i){var n=i.code,u=i.subCode,s=i.data;if(n===t.SUCCESS_CODE&&u===t.SUCCESS_CODE&&s){var a=s.followStatus,d=s.msg;o.setData({isFollowed:1===a}),wx.showToast({title:d,icon:"none",duration:2e3})}else l?wx.showToast({title:"取关失败",icon:"none",duration:2e3}):wx.showToast({title:"关注失败",icon:"none",duration:2e3});r.default.click({eventId:"W_jdgwxcx_LiveRoomFollowClick",payload:{followState:l?0:1},store:{live:o.properties.live},event:e})})},autoFollowed:function(){this.setData({isFollowed:!0})},exposureFollowBtn:function(){var e=this.properties.live;r.default.exposure({eventId:"W_jdgwxcx_LiveRoomFollowExpo",store:{live:e}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/statusBar/anchorCard/index.js'});require("pages/jd_live/components/statusBar/anchorCard/index.js");$gwx83_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_45 || [];
function gz$gwx83_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'liveId']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_45=true;
var x=['./pages/jd_live/components/statusBar/idCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_45_1()
var xML=_v()
_(r,xML)
if(_oz(z,0,e,s,gg)){xML.wxVkey=1
}
xML.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/statusBar/idCard/index.wxml'] = [$gwx83_XC_45, './pages/jd_live/components/statusBar/idCard/index.wxml'];else __wxAppCode__['pages/jd_live/components/statusBar/idCard/index.wxml'] = $gwx83_XC_45( './pages/jd_live/components/statusBar/idCard/index.wxml' );
	;__wxRoute = "pages/jd_live/components/statusBar/idCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/statusBar/idCard/index.js";define("pages/jd_live/components/statusBar/idCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../bases/component").JDComponent)({properties:{liveId:{type:Number,value:0}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/statusBar/idCard/index.js'});require("pages/jd_live/components/statusBar/idCard/index.js");$gwx83_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_46 || [];
function gz$gwx83_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card'])
Z([a,[3,'top:'],[[7],[3,'statusBarTop']],[3,'px; width: '],[[7],[3,'statusBarWidth']],[3,'px']])
Z([[2,'!=='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,0]])
Z([3,'anchor-card'])
Z([[7],[3,'live']])
Z([[7],[3,'viewer']])
Z([a,[3,'idCard '],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'pullFlow']],[3,'status']],[1,0]],[[6],[[7],[3,'live']],[3,'liveId']]],[1,'noAnchor']]])
Z([[6],[[7],[3,'pullFlow']],[3,'liveId']])
Z([a,[3,'left: '],[[7],[3,'idCardLeft']],[3,'px;top: '],[[7],[3,'idCardTop']],z[1][5]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_46=true;
var x=['./pages/jd_live/components/statusBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_46_1()
var fOL=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cPL=_v()
_(fOL,cPL)
if(_oz(z,2,e,s,gg)){cPL.wxVkey=1
var hQL=_mz(z,'anchor-card',['class',3,'live',1,'viewer',2],[],e,s,gg)
_(cPL,hQL)
}
var oRL=_mz(z,'id-card',['class',6,'liveId',1,'style',2],[],e,s,gg)
_(fOL,oRL)
cPL.wxXCkey=1
cPL.wxXCkey=3
_(r,fOL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/statusBar/index.wxml'] = [$gwx83_XC_46, './pages/jd_live/components/statusBar/index.wxml'];else __wxAppCode__['pages/jd_live/components/statusBar/index.wxml'] = $gwx83_XC_46( './pages/jd_live/components/statusBar/index.wxml' );
	;__wxRoute = "pages/jd_live/components/statusBar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/statusBar/index.js";define("pages/jd_live/components/statusBar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../utils/jumpUtils"));new e.JDComponent({properties:{showId:{type:Boolean,value:!1},showAnchor:{type:Boolean,value:!1},pullFlow:{type:Object,value:{}},live:{type:Object,value:{}},viewer:{type:Number,value:0}},data:{statusBarTop:0,idCardTop:0,idCardLeft:0},attached:function(){var e=wx.getMenuButtonBoundingClientRect(),t=e.top,a=e.width,o=e.left,u=e.height,r=Math.round(a/2)+o;this.setData({statusBarTop:t-3,statusBarWidth:o-6,idCardLeft:r,idCardTop:u+9})},methods:{goBack:function(){getCurrentPages().length>1?t.default.navigateBack({delta:1}):t.default.redirectToHome()}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/statusBar/index.js'});require("pages/jd_live/components/statusBar/index.js");$gwx83_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_47 || [];
function gz$gwx83_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'liveData']])
Z([[7],[3,'pullFlowData']])
Z([[7],[3,'subsGuider']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_47=true;
var x=['./pages/jd_live/components/topCard/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_47_1()
var oTL=_mz(z,'notice-video',['liveData',0,'pullFlowData',1],[],e,s,gg)
_(r,oTL)
var lUL=_n('subscribe-guider')
_rz(z,lUL,'props',2,e,s,gg)
_(r,lUL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/topCard/index.wxml'] = [$gwx83_XC_47, './pages/jd_live/components/topCard/index.wxml'];else __wxAppCode__['pages/jd_live/components/topCard/index.wxml'] = $gwx83_XC_47( './pages/jd_live/components/topCard/index.wxml' );
	;__wxRoute = "pages/jd_live/components/topCard/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/topCard/index.js";define("pages/jd_live/components/topCard/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../bases/component"),i=e(require("../../self_npm/miniprogram-computed/index")),o=require("../../utils/util"),s=e(require("../../utils/mping")),r=require("../../api/common"),n=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}(require("../../../../common/subscribe-guider/helper")),u=e(require("../../utils/jumpUtils")),a=require("../../utils/common"),c=e(require("../../utils/loginUtils")),l=require("../../behaviors/exposureBP");new t.JDComponent({pureDataPattern:/^_/,behaviors:[l.exposureBPAfterAction,i.default],properties:{liveId:{type:String},liveData:{type:Object,value:{}},pullFlowData:{type:Object,value:{}}},data:{currentTime:o.LiveDate.serverNow(),remindStatus:!1,showNoticeRemind:!1,showCountdown:!1,subsGuider:null,subClick:!1},computed:{remindBtnType:function(e){return e.remindStatus?2:1},countdown:function(e){var t=e.liveData.publishTime?e.liveData.publishTime-e.currentTime:1/0;return Math.round(t/1e3)}},watch:{liveId:function(e){var t=this;e&&(0,r.subscribeCheck)(e).then(function(e){if(e.code===r.SUCCESS_CODE&&e.subCode===r.SUCCESS_CODE){var i=e.data||{},o=i.subscribeStatus,s=void 0===o?2:o,n=i.templateId,u=void 0===n?"":n;t.setData({remindStatus:1==s,_msgTemplateId:u,showNoticeRemind:!!u}),t.$setTimeout(function(){t.createExposureBP("#subscribe-btn","subscribeExpo")},1e3)}console.log("countdown 预约状态",e)})},liveData:function(e){var t=e.publishTime,i=o.LiveDate.serverNow(),s=t-i;this.setData({showCountdown:s>1e3&&s<864e5,currentTime:i})},currentTime:function(e){var t=this,i=this.data,s=i.showCountdown,r=i.liveData.publishTime;s&&e<r?(this.$clearTimeout(this.countdownTimer),this.countdownTimer=this.$setTimeout(function(){t.setData({currentTime:o.LiveDate.serverNow()})},1e3)):this.setData({showCountdown:!1})}},lifetimes:{detached:function(){this.$clearTimeout(this.countdownTimer)}},methods:{subscribe:function(e){var t=this,i=this.properties.liveData,o=i.isLogin,r=this.data.remindBtnType;1==o?c.default.checkLogin().then(function(i){if(i)t.doSubscribe(e);else{var o=encodeURIComponent((0,a.getCurrentPagePath)());u.default.redirectToLogin({returnPage:o})}}):this.doSubscribe(e),s.default.click({eventId:"W_jdgwxcx_LiveReserveButton1",store:{live:i},payload:{type:r},event:e})},doSubscribe:function(){var e=this,t=this.properties.liveData.liveId,i=this.data,o=i.remindBtnType,s=i._msgTemplateId;this.setData({subClick:!0}),1==o?(n.delayShow({page:this,delay:700}),wx.requestSubscribeMessage({tmplIds:[s],success:function(i){var o=i[s];"accept"===o?(e.setData({remindStatus:!0}),(0,r.subscribeReport)({liveId:t,type:1}),wx.showToast({icon:"none",title:"您已订阅消息提醒~"})):"reject"===o&&e.$setTimeout(function(){n.guide2Setting({page:e})},300),console.log("subscribe",o)},fail:function(t){20004===t.errCode?e.$setTimeout(function(){n.guide2Setting({page:e})},300):wx.showToast({icon:"none",title:"订阅失败了，稍后再试试"}),console.log("subscribe",t)},complete:function(){console.log("subscribe complete"),n.hide(),e.setData({subClick:!1})}})):((0,r.subscribeReport)({liveId:t,type:2}),this.setData({remindStatus:!1,subClick:!1}))},reloadData:function(){this.triggerEvent("reload",{},{bubbles:!0,composed:!0})},subscribeExpo:function(e){var t=this.data,i=t.liveData,o=t.remindBtnType;s.default.exposure({eventId:"W_jdgwxcx_LiveReserveButtonExpo",store:{live:i},payload:{type:o}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/topCard/index.js'});require("pages/jd_live/components/topCard/index.js");$gwx83_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_48 || [];
function gz$gwx83_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'notice-video'])
Z([[2,'&&'],[[7],[3,'showVideo']],[[6],[[7],[3,'pullFlowData']],[3,'videoUrl']]])
Z([3,'onPaused'])
Z([3,'onPlay'])
Z([3,'onPlayEnd'])
Z([3,'fill'])
Z([3,'player'])
Z([3,'video'])
Z([3,'contain'])
Z([[6],[[7],[3,'pullFlowData']],[3,'blurredImg']])
Z([[7],[3,'safeArea']])
Z([[6],[[7],[3,'pullFlowData']],[3,'videoUrl']])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_48=true;
var x=['./pages/jd_live/components/topCard/noticeVideo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_48_1()
var tWL=_n('view')
_rz(z,tWL,'class',0,e,s,gg)
var eXL=_v()
_(tWL,eXL)
if(_oz(z,1,e,s,gg)){eXL.wxVkey=1
var bYL=_mz(z,'video-player',['autoPlay',-1,'bind:paused',2,'bind:play',1,'bind:playend',2,'fillMode',3,'id',4,'mode',5,'objectFit',6,'poster',7,'safeArea',8,'src',9],[],e,s,gg)
_(eXL,bYL)
}
else{eXL.wxVkey=2
var oZL=_v()
_(eXL,oZL)
if(_oz(z,12,e,s,gg)){oZL.wxVkey=1
}
oZL.wxXCkey=1
}
eXL.wxXCkey=1
eXL.wxXCkey=3
_(r,tWL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/topCard/noticeVideo/index.wxml'] = [$gwx83_XC_48, './pages/jd_live/components/topCard/noticeVideo/index.wxml'];else __wxAppCode__['pages/jd_live/components/topCard/noticeVideo/index.wxml'] = $gwx83_XC_48( './pages/jd_live/components/topCard/noticeVideo/index.wxml' );
	;__wxRoute = "pages/jd_live/components/topCard/noticeVideo/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/topCard/noticeVideo/index.js";define("pages/jd_live/components/topCard/noticeVideo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../bases/component").JDComponent)({properties:{liveData:{type:Object,value:{}},pullFlowData:{type:Object,value:{}}},data:{showVideo:!1,_safeOffsetTop:0,safeArea:{top:0,bottom:0},isPaused:!0},lifetimes:{created:function(){},attached:function(){},ready:function(){this.player=this.selectComponent("#player");var t=wx.getSystemInfoSync();this.setData({_safeOffsetTop:t.statusBarHeight,"safeArea.top":0})},moved:function(){},detached:function(){}},methods:{startPlay:function(){this.setData({showVideo:!0}),this.onPlay()},onPlay:function(){this.setData({isPaused:!1})},onPaused:function(){this.setData({isPaused:!0})},onPlayEnd:function(){this.setData({showVideo:!1})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/topCard/noticeVideo/index.js'});require("pages/jd_live/components/topCard/noticeVideo/index.js");$gwx83_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_49 || [];
function gz$gwx83_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setShareInfo'])
Z([[7],[3,'option']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_49=true;
var x=['./pages/jd_live/pages/channel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_49_1()
var o2L=_mz(z,'channel',['bind:updateshareinfo',0,'option',1],[],e,s,gg)
_(r,o2L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/pages/channel/index.wxml'] = [$gwx83_XC_49, './pages/jd_live/pages/channel/index.wxml'];else __wxAppCode__['pages/jd_live/pages/channel/index.wxml'] = $gwx83_XC_49( './pages/jd_live/pages/channel/index.wxml' );
	;__wxRoute = "pages/jd_live/pages/channel/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/pages/channel/index.js";define("pages/jd_live/pages/channel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/page").JDPage)({data:{},onShareAppMessage:function(){return this.shareInfo},onShareTimeline:function(){return this.shareInfo},onAddToFavorites:function(){return this.shareInfo},setShareInfo:function(n){this.shareInfo=n.detail},onLoad:function(n){this.setData({option:n})},onShow:function(){console.log("plugin page channel show")},onHide:function(){console.log("plugin page channel hide")},onUnload:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/jd_live/pages/channel/index.js'});require("pages/jd_live/pages/channel/index.js");$gwx83_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_50 || [];
function gz$gwx83_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'pullFlow']],[3,'liveId']]]])
Z([[7],[3,'live']])
Z([[7],[3,'product']])
Z([[7],[3,'pullFlow']])
Z([[7],[3,'explainVideo']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_50=true;
var x=['./pages/jd_live/pages/explain/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_50_1()
var c4L=_v()
_(r,c4L)
if(_oz(z,0,e,s,gg)){c4L.wxVkey=1
var h5L=_mz(z,'explain',['live',1,'product',1,'pullFlow',2,'videoUrl',3],[],e,s,gg)
_(c4L,h5L)
}
c4L.wxXCkey=1
c4L.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/pages/explain/index.wxml'] = [$gwx83_XC_50, './pages/jd_live/pages/explain/index.wxml'];else __wxAppCode__['pages/jd_live/pages/explain/index.wxml'] = $gwx83_XC_50( './pages/jd_live/pages/explain/index.wxml' );
	;__wxRoute = "pages/jd_live/pages/explain/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/pages/explain/index.js";define("pages/jd_live/pages/explain/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../bases/page"),a=require("../../api/common"),i=e(require("../../utils/jumpUtils")),o=e(require("../../utils/mping"));new t.JDPage({data:{pullFlow:{},live:{},product:{},explainVideo:""},onLoad:function(e){var t=this,a=this.getOpenerEventChannel();console.log("explain page",e),"1"===e.inner?a.on("sendExplainDataOnLoad",function(e){var a=e.pullFlow,i=e.live,o=e.product,n=o.explain,l=void 0===n?{}:n;t.setData({pullFlow:a,live:i,product:o,explainVideo:l.videoUrl})}):this.fetchData()},onReady:function(){wx.showToast({title:"您正在查看主播刚刚讲解过的画面",icon:"none"})},onShow:function(){var e=this.getMdPageParam();o.default.pv({pageId:"WJDLive_ExplainVideo",pparam:e})},onHide:function(){o.default.pageUnload()},onUnload:function(){o.default.pageUnload()},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var e=this.data.product,t=this.options,a=t.liveId,o=t.sku;return{title:"主播刚介绍了这个商品，还不错哟，推荐给你~",path:i.default.getUrl("explain",{liveId:a,sku:o}),imageUrl:e&&e.img||""}},fetchLiveDetailToM:function(e,t){var i=this;(0,a.liveDetailToM)({liveId:e,sku:t,isNeedVideo:!0}).then(function(e){var t=e.code,o=e.subCode,n=e.data;if(t===a.SUCCESS_CODE&&o===a.SUCCESS_CODE&&n){var l=n.newPopupSku;i.setData({live:n,product:l})}})},fetchImmedeatePlayToM:function(e,t){var i=this;(0,a.getImmedeatePlayToM)({liveId:e,sku:t}).then(function(e){var t=e.code,o=e.subCode,n=e.data;if(t===a.SUCCESS_CODE&&o===a.SUCCESS_CODE&&n){var l=n.skuVideoUrl;i.setData({pullFlow:n,explainVideo:l})}})},fetchData:function(){var e=this.options,t=e.liveId,a=e.sku;this.fetchLiveDetailToM(t,a),this.fetchImmedeatePlayToM(t,a)},getMdPageParam:function(){var e=this.options;return e.liveId+"_"+e.sku}});
},{isPage:true,isComponent:true,currentFile:'pages/jd_live/pages/explain/index.js'});require("pages/jd_live/pages/explain/index.js");$gwx83_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_51 || [];
function gz$gwx83_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setShareInfo'])
Z([[7],[3,'option']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_51=true;
var x=['./pages/jd_live/pages/liveRoom/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_51_1()
var c7L=_mz(z,'liveroom',['bind:updateshareinfo',0,'option',1],[],e,s,gg)
_(r,c7L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/pages/liveRoom/index.wxml'] = [$gwx83_XC_51, './pages/jd_live/pages/liveRoom/index.wxml'];else __wxAppCode__['pages/jd_live/pages/liveRoom/index.wxml'] = $gwx83_XC_51( './pages/jd_live/pages/liveRoom/index.wxml' );
	;__wxRoute = "pages/jd_live/pages/liveRoom/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/pages/liveRoom/index.js";define("pages/jd_live/pages/liveRoom/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/page").JDPage)({data:{},onShareAppMessage:function(){return this.shareInfo},setShareInfo:function(o){this.shareInfo=o.detail},onLoad:function(o){this.setData({option:o})},onShow:function(){console.log("plugin page liveroom show")},onHide:function(){console.log("plugin page liveroom hide")},onUnload:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/jd_live/pages/liveRoom/index.js'});require("pages/jd_live/pages/liveRoom/index.js");$gwx83_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_52 || [];
function gz$gwx83_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onConfirm'])
Z([3,'onInput'])
Z([3,'search'])
Z([[7],[3,'searchText']])
Z([[2,'==='],[[7],[3,'status']],[1,0]])
Z([3,'onSearch'])
Z(z[5])
Z([[2,'==='],[[7],[3,'status']],[1,1]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[2,'>'],[[6],[[7],[3,'searchResult']],[3,'count']],[1,0]]])
Z([3,'onScroll'])
Z([3,'lodeMore'])
Z([[7],[3,'scrollTop']])
Z([1,false])
Z([a,[3,'height: calc(100vh - '],[[2,'+'],[[2,'+'],[[7],[3,'barTop']],[1,32]],[1,6]],[3,'px)']])
Z([[9],[[9],[[9],[[9],[[8],'title',[1,'相关直播']],[[8],'result',[[7],[3,'searchResult']]]],[[8],'isNoMore',[[7],[3,'isNoMore']]]],[[8],'mtest',[[7],[3,'mtest']]]],[[8],'keyword',[[7],[3,'searchText']]]])
Z([3,'Wrapper'])
Z([[7],[3,'showBackTopImage']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[7],[3,'loading']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[2,'==='],[[6],[[7],[3,'searchResult']],[3,'count']],[1,0]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[2,'>'],[[6],[[7],[3,'defaultResult']],[3,'count']],[1,0]]])
Z([[9],[[9],[[9],[[9],[[8],'title',[1,'推荐直播']],[[8],'result',[[7],[3,'defaultResult']]]],[[8],'isNoMore',[1,true]]],[[8],'mtest',[[7],[3,'mtest']]]],[[8],'keyword',[[7],[3,'searchText']]]])
Z(z[15])
Z([[2,'==='],[[7],[3,'status']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_52=true;
var x=['./pages/jd_live/pages/search/index.wxml','wrapperTpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_52_1()
var l9L=e_[x[0]].i
_ai(l9L,x[1],e_,x[0],1,1)
var xEM=_mz(z,'search',['bind:confirm',0,'bind:input',1,'class',1,'value',2],[],e,s,gg)
_(r,xEM)
var a0L=_v()
_(r,a0L)
if(_oz(z,4,e,s,gg)){a0L.wxVkey=1
var oFM=_n('view')
var fGM=_n('history-word')
_rz(z,fGM,'bind:search',5,e,s,gg)
_(oFM,fGM)
var cHM=_n('hot-words')
_rz(z,cHM,'bind:search',6,e,s,gg)
_(oFM,cHM)
_(a0L,oFM)
}
var tAM=_v()
_(r,tAM)
if(_oz(z,7,e,s,gg)){tAM.wxVkey=1
}
var eBM=_v()
_(r,eBM)
if(_oz(z,8,e,s,gg)){eBM.wxVkey=1
var hIM=_mz(z,'scroll-view',['enhanced',-1,'scrollAnchoring',-1,'scrollWithAnimation',-1,'scrollY',-1,'bind:scroll',9,'bind:scrolltolower',1,'scrollTop',2,'showScrollbar',3,'style',4],[],e,s,gg)
var oLM=_v()
_(hIM,oLM)
var lMM=_oz(z,15,e,s,gg)
var aNM=_gd(x[0],lMM,e_,d_)
if(aNM){
var tOM=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
oLM.wxXCkey=3
aNM(tOM,tOM,oLM,gg)
gg.f=cur_globalf
}
else _w(lMM,x[0],44,10)
var oJM=_v()
_(hIM,oJM)
if(_oz(z,16,e,s,gg)){oJM.wxVkey=1
}
var cKM=_v()
_(hIM,cKM)
if(_oz(z,17,e,s,gg)){cKM.wxVkey=1
}
oJM.wxXCkey=1
cKM.wxXCkey=1
_(eBM,hIM)
}
var bCM=_v()
_(r,bCM)
if(_oz(z,18,e,s,gg)){bCM.wxVkey=1
var ePM=_v()
_(bCM,ePM)
if(_oz(z,19,e,s,gg)){ePM.wxVkey=1
var bQM=_v()
_(ePM,bQM)
var oRM=_oz(z,21,e,s,gg)
var xSM=_gd(x[0],oRM,e_,d_)
if(xSM){
var oTM=_1z(z,20,e,s,gg) || {}
var cur_globalf=gg.f
bQM.wxXCkey=3
xSM(oTM,oTM,bQM,gg)
gg.f=cur_globalf
}
else _w(oRM,x[0],75,12)
}
ePM.wxXCkey=1
}
var oDM=_v()
_(r,oDM)
if(_oz(z,22,e,s,gg)){oDM.wxVkey=1
}
a0L.wxXCkey=1
a0L.wxXCkey=3
tAM.wxXCkey=1
eBM.wxXCkey=1
bCM.wxXCkey=1
oDM.wxXCkey=1
l9L.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/pages/search/index.wxml'] = [$gwx83_XC_52, './pages/jd_live/pages/search/index.wxml'];else __wxAppCode__['pages/jd_live/pages/search/index.wxml'] = $gwx83_XC_52( './pages/jd_live/pages/search/index.wxml' );
	;__wxRoute = "pages/jd_live/pages/search/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/pages/search/index.js";define("pages/jd_live/pages/search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t},a=require("../../../../bases/page"),i=t(require("../../self_npm/@jd/mp-recycle-view/index")),o=t(require("../../self_npm/miniprogram-computed/index")),s=t(require("../../components/search/historyCache")),n=require("../../api/common"),r=t(require("../../utils/mping")),c={initial:0,search:1,result:2,empty:3};new a.JDPage({behaviors:[o.default],data:{barTop:0,barWidth:0,searchText:"",pageNo:1,status:c.initial,associationalWords:[],searchResult:[],isNoMore:!1,scrollHeight:0,loading:!1,mtest:"",showBackTopImage:!1,scrollTop:0},onLoad:function(){var t=wx.getMenuButtonBoundingClientRect(),e=t.top,a=t.left,i=t.height,o=t.bottom,s=e+(i-32)/2,n=a;console.log(e,a,i,o),this.setData({barTop:s,barWidth:n}),this.expoList=[]},onReady:function(){},onShow:function(){r.default.pv({pageId:"WJDLive_Search"})},onUnload:function(){r.default.pageUnload()},onHide:function(){r.default.pageUnload()},onConfirm:function(t){var e=t.detail.value;r.default.click({eventId:"WJDLive_Search_Search",payload:{keyword:e},event:t}),this.goSearch(e)},onInput:function(t){var e=this,a=t.detail.value;this.setData({searchText:a},function(){return e.getAssociationalWords()})},onSearch:function(t){var e=this,a=t.detail.word;this.$setTimeout(function(){e.goSearch(a)},100)},goSearch:function(t){var e=this,a=t.trim();if(!a)return wx.showToast({title:"关键词不能为空",icon:"none"}),void this.setData({searchText:a});wx.showLoading({title:"搜索中...",mask:!0}),this.setData({searchText:a,pageNo:1,isNoMore:!1},function(){e.getSearchResult()}),s.default.add(t)},creatKey:function(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]).map(function(t){var a=[];return a.push(t.liveId),a.push(t.templateType),t.sku&&a.push(t.sku),t.skus&&t.skus[0]&&a.push(t.skus[0].sku),e({},t,{key:a.join("_")})})},creatResult:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=this.creatKey(t.sectionData);return{firstLine:e.filter(function(t,e){return e%2==0}),secondLine:e.filter(function(t,e){return e%2==1}),total:e,count:e.length}},addResult:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},a=t.total.concat(this.creatKey(e.sectionData));return{firstLine:a.filter(function(t,e){return e%2==0}),secondLine:a.filter(function(t,e){return e%2==1}),total:a,count:t.count+a.length}},getSearchResult:function(){var t=this,e=this.data,a=e.pageNo,i=e.searchText,o={page:a,keyword:i};this.setData({loading:!0}),(0,n.getLiveSearchToM)(o).then(function(e){var i=e.code,o=e.subCode,s=e.data,r=e.mtest;if(wx.hideLoading(),i===n.SUCCESS_CODE&&o===n.SUCCESS_CODE){var u=s.find(function(t){return 1===t.sectionType}),h=s.find(function(t){return 2===t.sectionType});if(1===a){var l=t.creatResult(u),d=t.creatResult(h);t.setData({mtest:r,searchResult:l,defaultResult:d,status:l.count>0||d.count>0?c.result:c.empty})}else u&&u.sectionData&&u.sectionData.length>0?t.setData({searchResult:t.addResult(t.data.searchResult,u)}):t.setData({isNoMore:!0})}else 1===a?t.setData({status:c.empty}):wx.showToast({title:"遇到点小问题，请稍后再试~",icon:"none"});t.setData({loading:!1})})},getAssociationalWords:function(){var t=this,e=this.data.searchText;if(e){var a={keyword:e};(0,n.getAssociationalWordToM)(a).then(function(e){var a=e.code,i=e.subCode,o=e.data;a===n.SUCCESS_CODE&&i===n.SUCCESS_CODE&&t.setData({associationalWords:o,status:c.search})})}else this.setData({associationalWords:[],status:c.initial})},onTapBack:function(){wx.navigateBack()},onTapAssociationalWordItem:function(t){var e=t.currentTarget.dataset,a=e.item,i=e.idx;this.goSearch(a),r.default.click({eventId:"WJDLive_Search_AssociativeWord",payload:{keyword:a,position:i},event:t})},recycleViewReady:function(){this.ctx=(0,i.default)({id:"recycleId",dataKey:"recycleList",page:this,itemSize:function(t){return 1===t.templateType||3===t.templateType?{width:this.transformRpx(750),height:this.transformRpx(360)+this.transformRpx(30)+(t.isFirst?this.transformRpx(24):0)}:2===t.templateType?{width:this.transformRpx(750),height:this.transformRpx(510)}:4===t.templateType?{width:this.transformRpx(750),height:this.transformRpx(136)+this.transformRpx(24)+this.transformRpx(24)}:{width:this.transformRpx(750),height:this.transformRpx(0)}}}),this.ctx.append([])},lodeMore:function(){var t=this.data.isNoMore;this.isScrolling||t||(this.isScrolling=!0,this.onScrollToLower())},onScrollToLower:function(){var t=this,e=this.data.pageNo;this.setData({pageNo:e+1},function(){t.getSearchResult(),t.isScrolling=!1})},onScroll:function(t){var e=t.detail;this.data.showBackTopImage||e.scrollTop>=800&&this.setData({showBackTopImage:!0})},onExposure:function(t){var e=t.detail,a=e.eventId,i=e.eventOption;this.expoList.includes(a)||(this.expoList.push(a),r.default.exposure(i))},backToTop:function(){this.setData({scrollTop:0,showBackTopImage:!1})}});
},{isPage:true,isComponent:true,currentFile:'pages/jd_live/pages/search/index.js'});require("pages/jd_live/pages/search/index.js");$gwx83_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_53 || [];
function gz$gwx83_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_53=true;
var x=['./pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_53_1()
var cVM=_n('slot')
_(r,cVM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item.wxml'] = [$gwx83_XC_53, './pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item.wxml'];else __wxAppCode__['pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item.wxml'] = $gwx83_XC_53( './pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item.wxml' );
	;__wxRoute = "pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item.js";define("pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};module.exports=function(t){function n(e){if(o[e])return o[e].exports;var r=o[e]={i:e,l:!1,exports:{}};return t[e].call(r.exports,r,r.exports,n),r.l=!0,r.exports}var o={};return n.m=t,n.c=o,n.d=function(e,t,o){n.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:o})},n.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},n.t=function(t,o){if(1&o&&(t=n(t)),8&o)return t;if(4&o&&"object"===(void 0===t?"undefined":e(t))&&t&&t.__esModule)return t;var r=Object.create(null);if(n.r(r),Object.defineProperty(r,"default",{enumerable:!0,value:t}),2&o&&"string"!=typeof t)for(var u in t)n.d(r,u,function(e){return t[e]}.bind(null,u));return r},n.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return n.d(t,"a",t),t},n.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},n.p="",n(n.s=5)}({5:function(e,t,n){Component({relations:{"./recycle-view":{type:"parent",linked:function(){}}},properties:{},data:{},methods:{heightChange:function(){}}})}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item.js'});require("pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item.js");$gwx83_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_54 || [];
function gz$gwx83_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_beginToScroll'])
Z([3,'wrap'])
Z([3,'content'])
Z([a,[3,'height:'],[[2,'?:'],[[7],[3,'useInPage']],[[2,'+'],[[2,'+'],[[7],[3,'totalHeight']],[[2,'?:'],[[7],[3,'hasBeforeSlotHeight']],[[7],[3,'beforeSlotHeight']],[1,0]]],[[2,'?:'],[[7],[3,'hasAfterSlotHeight']],[[7],[3,'afterSlotHeight']],[1,0]]],[[7],[3,'height']]],[3,'px;width:'],[[7],[3,'width']],[3,'px;transform:translateZ(0);-webkit-transform:translateZ(0);']])
Z([3,'_refresherabort'])
Z([3,'_refresherpulling'])
Z([3,'_refresherrefresh'])
Z([3,'_refresherrestore'])
Z([3,'_scrollViewDidScroll'])
Z([3,'_scrollToLower'])
Z([3,'_scrollToUpper'])
Z(z[2])
Z([[7],[3,'enableBackToTop']])
Z([[7],[3,'lowerThreshold']])
Z([[7],[3,'refresherBackground']])
Z([[7],[3,'refresherDefaultStyle']])
Z([[7],[3,'refresherEnabled']])
Z([[7],[3,'refresherThreshold']])
Z([[7],[3,'refresherTriggered']])
Z([[7],[3,'innerScrollIntoView']])
Z([[7],[3,'innerScrollTop']])
Z([[7],[3,'scrollWithAnimation']])
Z([1,false])
Z([[2,'?:'],[[7],[3,'useInPage']],[1,false],[[7],[3,'scrollY']]])
Z([3,'height:100%;position: relative;'])
Z([[7],[3,'throttle']])
Z([[7],[3,'upperThreshold']])
Z([3,'refresher'])
Z([3,'itemsize'])
Z([3,'before'])
Z([3,'after'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_54=true;
var x=['./pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_54_1()
var oXM=_mz(z,'view',['bindtouchstart',0,'class',1,'id',1,'style',2],[],e,s,gg)
var cYM=_mz(z,'scroll-view',['scrollAnchoring',-1,'bindrefresherabort',4,'bindrefresherpulling',1,'bindrefresherrefresh',2,'bindrefresherrestore',3,'bindscroll',4,'bindscrolltolower',5,'bindscrolltoupper',6,'class',7,'enableBackToTop',8,'lowerThreshold',9,'refresherBackground',10,'refresherDefaultStyle',11,'refresherEnabled',12,'refresherThreshold',13,'refresherTriggered',14,'scrollIntoView',15,'scrollTop',16,'scrollWithAnimation',17,'scrollX',18,'scrollY',19,'style',20,'throttle',21,'upperThreshold',22],[],e,s,gg)
var oZM=_n('slot')
_rz(z,oZM,'name',27,e,s,gg)
_(cYM,oZM)
var l1M=_n('slot')
_rz(z,l1M,'name',28,e,s,gg)
_(cYM,l1M)
var a2M=_n('slot')
_rz(z,a2M,'name',29,e,s,gg)
_(cYM,a2M)
var t3M=_n('slot')
_(cYM,t3M)
var e4M=_n('slot')
_rz(z,e4M,'name',30,e,s,gg)
_(cYM,e4M)
_(oXM,cYM)
_(r,oXM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view.wxml'] = [$gwx83_XC_54, './pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view.wxml'];else __wxAppCode__['pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view.wxml'] = $gwx83_XC_54( './pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view.wxml' );
	;__wxRoute = "pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view.js";define("pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};module.exports=function(t){function i(e){if(r[e])return r[e].exports;var o=r[e]={i:e,l:!1,exports:{}};return t[e].call(o.exports,o,o.exports,i),o.l=!0,o.exports}var r={};return i.m=t,i.c=r,i.d=function(e,t,r){i.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:r})},i.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},i.t=function(t,r){if(1&r&&(t=i(t)),8&r)return t;if(4&r&&"object"===(void 0===t?"undefined":e(t))&&t&&t.__esModule)return t;var o=Object.create(null);if(i.r(o),Object.defineProperty(o,"default",{enumerable:!0,value:t}),2&r&&"string"!=typeof t)for(var n in t)i.d(o,n,function(e){return t[e]}.bind(null,n));return o},i.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return i.d(t,"a",t),t},i.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},i.p="",i(i.s=6)}({0:function(e,t,i){var r=!1,o=void 0,n=void 0;!function(){var e=wx.getSystemInfoSync();r="ios"===e.platform;var t=e.screenWidth||375,i=e.pixelRatio||2;t===o&&i===n||(o=t,n=i)}();var l=function(e){return 0===e?0:(e=e/750*o,0===(e=Math.floor(e+1e-4))?1!==n&&r?.5:1:e)},s=/([+-]?\d+(?:\.\d+)?)rpx/gi;e.exports={transformRpx:function(e,t){if("string"!=typeof e)return e;var i=s;return e.replace(i,function(e,i){return l(Number(i))+(t?"px":"")})}}},6:function(e,t,i){var r=wx.getSystemInfoSync(),o=i(0).transformRpx;Component({options:{multipleSlots:!0},relations:{"../recycle-item/recycle-item":{type:"child",linked:function(e){if(!this._hasCheckSize){this._hasCheckSize=!0;var t=this.boundingClientRect(this._pos.beginIndex);if(!t)return;setTimeout(function(){try{e.createSelectorQuery().select(".wx-recycle-item").boundingClientRect(function(e){!e||e.width===t.width&&e.height===t.height||console.warn("[recycle-view] the size in <recycle-item> is not the same with param itemSize, expect {width: "+e.width+", height: "+e.height+"} but got {width: "+t.width+", height: "+t.height+"}")}).exec()}catch(e){}},10)}}}},properties:{debug:{type:Boolean,value:!1},scrollY:{type:Boolean,value:!0},batch:{type:Boolean,value:!1,public:!0,observer:"_recycleInnerBatchDataChanged"},batchKey:{type:String,value:"batchSetRecycleData",public:!0},scrollTop:{type:Number,value:0,public:!0,observer:"_scrollTopChanged",observeAssignments:!0},height:{type:Number,value:r.windowHeight,public:!0,observer:"_heightChanged"},width:{type:Number,value:r.windowWidth,public:!0,observer:"_widthChanged"},upperThreshold:{type:Number,value:50,public:!0},lowerThreshold:{type:Number,value:50,public:!0},scrollToIndex:{type:Number,public:!0,value:0,observer:"_scrollToIndexChanged",observeAssignments:!0},scrollWithAnimation:{type:Boolean,public:!0,value:!1},enableBackToTop:{type:Boolean,public:!0,value:!1},throttle:{type:Boolean,public:!0,value:!0},placeholderImage:{type:String,public:!0,value:""},screen:{type:Number,public:!0,value:4},refresherEnabled:{type:Boolean,public:!0,value:!0},refresherTriggered:{type:Boolean,public:!0,value:!1},refresherDefaultStyle:{type:String,public:!0,value:"black"},refresherBackground:{type:String,public:!0,value:""},refresherThreshold:{type:Number,public:!0,value:60}},data:{innerBeforeHeight:0,innerAfterHeight:0,innerScrollTop:0,innerScrollIntoView:"",placeholderImageStr:"",totalHeight:0,useInPage:!1},attached:function(){this.data.placeholderImage&&this.setData({placeholderImageStr:o(this.data.placeholderImage,!0)}),this.setItemSize({array:[],map:{},totalHeight:0})},ready:function(){var e=this;this._initPosition(function(){e._isReady=!0,e._updateTimerId||e._scrollViewDidScroll({detail:{scrollLeft:e._pos.left,scrollTop:e._pos.top,ignoreScroll:!0}},!0)}),this._freshing=!1},detached:function(){this.page=null,this.context&&(this.context.destroy(),this.context=null)},observers:{refresherTriggered:function(e){!e&&this._freshing&&(this._freshing=!1)}},methods:{_refresherrefresh:function(e){this._freshing||(this._freshing=!0,this.triggerEvent("refresherrefresh",e.detail,{bubbles:!0,composed:!0}))},_refresherpulling:function(e){this.triggerEvent("refresherpulling",e.detail,{bubbles:!0,composed:!0})},_refresherrestore:function(e){this.triggerEvent("refresherrestore",e.detail,{bubbles:!0,composed:!0})},_refresherabort:function(e){this.triggerEvent("refresherabort",e.detail,{bubbles:!0,composed:!0})},_log:function(){var e=void 0;if(this.data.debug){for(var t=new Date,i=t.getHours()+":"+t.getMinutes()+":"+t.getSeconds()+"."+t.getMilliseconds(),r=arguments.length,o=Array(r),n=0;n<r;n++)o[n]=arguments[n];Array.prototype.splice.call(o,0,0,i),(e=console).log.apply(e,o)}},_scrollToUpper:function(e){this.triggerEvent("scrolltoupper",e.detail)},_scrollToLower:function(e){this.triggerEvent("scrolltolower",e.detail)},_beginToScroll:function(){this._lastScrollTop||(this._lastScrollTop=this._pos&&(this._pos.top||0))},_clearList:function(e){this.currentScrollTop=0,this._lastScrollTop=0;var t=this._pos;t.beginIndex=this._pos.endIndex=-1,t.afterHeight=t.minTop=t.maxTop=0,this.page._recycleViewportChange({detail:{data:t,id:this.id}},e)},_isValid:function(){return this.page&&this.context&&this.context.isDataReady},_scrollViewDidScroll:function(e,t){if(this._isValid())if(e.detail.ignoreScroll||this.triggerEvent("scroll",e.detail),this.currentScrollTop=e.detail.scrollTop,this._pos.height&&this.sizeArray.length)if(this._isScrollingWithAnimation)this._isScrollingWithAnimation=!1;else{var i=this._pos,r=this,o=e.detail.scrollLeft,n=e.detail.scrollTop,l=Math.abs(n-this._lastScrollTop);if(!t&&Math.abs(n-i.top)<1.5*i.height)this._log("【not exceed height");else{this._lastScrollTop=n;var s=this.data.screen;this._log("SHOW_SCREENS",s,n),this._calcViewportIndexes(o,n,function(s,h,a,c,d){r._log("scrollDistance",l,"indexes",s,h),t||i.beginIndex!==s||i.endIndex!==h||i.minTop!==a||i.afterHeight!==c?(r._log("【check】before setData, old pos is",i.minTop,i.maxTop,a,d),r._throttle=!1,i.left=o,i.top=n,i.beginIndex=s,i.endIndex=h,i.minTop=a,i.maxTop=d,i.afterHeight=c,i.ignoreBeginIndex=i.ignoreEndIndex=-1,r.page._recycleViewportChange({detail:{data:r._pos,id:r.id}},function(){e.detail.cb&&e.detail.cb()})):r._log("------------is the same beginIndex and endIndex")})}}else this._clearList(e.detail.cb)},_calcViewportIndexes:function(e,t,i){var r=this;this._getBeforeSlotHeight(function(){var o=r.__calcViewportIndexes(e,t),n=o.beginIndex,l=o.endIndex,s=o.minTop,h=o.afterHeight,a=o.maxTop;i&&i(n,l,s,h,a)})},_getBeforeSlotHeight:function(e){void 0!==this.data.beforeSlotHeight?e&&e(this.data.beforeSlotHeight):this.reRender(e)},_getAfterSlotHeight:function(e){void 0!==this.data.afterSlotHeight?e&&e(this.data.afterSlotHeight):this.reRender(e)},_getIndexes:function(e,t){if(e===t&&0===t)return{beginIndex:-1,endIndex:-1};for(var i=Math.floor(e/200),r=Math.ceil(t/200),o=Math.floor(this.data.width/200),n=void 0,l=void 0,s=this.sizeMap,h=i;h<=r;h++)for(var a=0;a<o;a++){var c=h+"."+a;if(s[c])for(var d=0;d<s[c].length;d++)void 0!==n?n>s[c][d]?n=s[c][d]:l<s[c][d]&&(l=s[c][d]):n=l=s[c][d]}return{beginIndex:n,endIndex:l}},_isIndexValid:function(e,t){return!(void 0===e||-1===e||void 0===t||-1===t||t>=this.sizeArray.length)},__calcViewportIndexes:function(e,t){if(!this.sizeArray.length)return{};var i=this._pos;void 0===e&&(e=i.left),void 0===t&&(t=i.top);var r=this.data.beforeSlotHeight||0,o=this.data.screen,n=t-i.height*o-r,l=t+i.height*o-r;l>this.totalHeight&&(n-=l-this.totalHeight,l=this.totalHeight),n<r&&(l+=Math.min(r-n,this.totalHeight),n=0);var s=this._getIndexes(n,l),h=s.beginIndex,a=s.endIndex;if(a>=this.sizeArray.length&&(a=this.sizeArray.length-1),!this._isIndexValid(h,a))return{beginIndex:-1,endIndex:-1,minTop:0,afterHeight:0,maxTop:0};var c=this.sizeArray[a].beforeHeight+this.sizeArray[a].height;return{beginIndex:h,endIndex:a,minTop:this.sizeArray[h].beforeHeight,afterHeight:this.totalHeight-c,maxTop:l}},setItemSize:function(e){this.sizeArray=e.array,this.sizeMap=e.map,e.totalHeight!==this.totalHeight&&this.setData({totalHeight:e.totalHeight,useInPage:this.useInPage||!1}),this.totalHeight=e.totalHeight},setList:function(e,t){this._currentSetDataKey=e,this._currentSetDataList=t},setPage:function(e){this.page=e},forceUpdate:function(e,t){var i=this;if(!this._isReady)return this._updateTimerId&&clearTimeout(this._updateTimerId),void(this._updateTimerId=setTimeout(function(){i.forceUpdate(e,t)},10));this._updateTimerId=null;var r=this;t?this.reRender(function(){r._scrollViewDidScroll({detail:{scrollLeft:r._pos.left,scrollTop:r.currentScrollTop||r.data.scrollTop||0,ignoreScroll:!0,cb:e}},!0)}):this._scrollViewDidScroll({detail:{scrollLeft:r._pos.left,scrollTop:r.currentScrollTop||r.data.scrollTop||0,ignoreScroll:!0,cb:e}},!0)},_initPosition:function(e){var t=this;t._pos={left:t.data.scrollLeft||0,top:t.data.scrollTop||0,width:this.data.width,height:Math.max(500,this.data.height),direction:0},this.reRender(e)},_widthChanged:function(e){return this._isReady?(this._pos.width=e,this.forceUpdate(),e):e},_heightChanged:function(e){return this._isReady?(this._pos.height=Math.max(500,e),this.forceUpdate(),e):e},reRender:function(e){function t(){n._lastBeforeSlotHeight===r&&n._lastAfterSlotHeight===o||n.setData({hasBeforeSlotHeight:!0,hasAfterSlotHeight:!0,beforeSlotHeight:r,afterSlotHeight:o}),n._lastBeforeSlotHeight=r,n._lastAfterSlotHeight=o,e&&e()}var i=this,r=void 0,o=void 0,n=this,l=!1,s=!1;this.setData({hasBeforeSlotHeight:!1,hasAfterSlotHeight:!1},function(){i.createSelectorQuery().select(".slot-before").boundingClientRect(function(e){r=e.height,l=!0,s&&t&&t()}).exec(),i.createSelectorQuery().select(".slot-after").boundingClientRect(function(e){o=e.height,s=!0,l&&t&&t()}).exec()})},_setInnerBeforeAndAfterHeight:function(e){void 0!==e.beforeHeight&&(this._tmpBeforeHeight=e.beforeHeight),e.afterHeight&&(this._tmpAfterHeight=e.afterHeight)},_recycleInnerBatchDataChanged:function(e){var t=this;if(void 0!==this._tmpBeforeHeight){var i={innerBeforeHeight:this._tmpBeforeHeight||0,innerAfterHeight:this._tmpAfterHeight||0};void 0!==this._tmpInnerScrollTop&&(i.innerScrollTop=this._tmpInnerScrollTop);var r={},o=!1;void 0!==this._currentSetDataKey&&(r[this._currentSetDataKey]=this._currentSetDataList,o=!0);var n=this.data.scrollWithAnimation;o&&t.page.setData(r),t.setData(i,function(){t.setData({scrollWithAnimation:n}),"function"==typeof e&&e()}),delete this._currentSetDataKey,delete this._currentSetDataList,this._tmpBeforeHeight=void 0,this._tmpAfterHeight=void 0,this._tmpInnerScrollTop=void 0}},_renderByScrollTop:function(e){this._scrollViewDidScroll({detail:{scrollLeft:this._pos.scrollLeft,scrollTop:e,ignoreScroll:!0}},!0),this.data.scrollWithAnimation&&(this._isScrollingWithAnimation=!0),this.setData({innerScrollTop:e})},_scrollTopChanged:function(e,t){var i=this;return this._isInitScrollTop||0!==e?(this.currentScrollTop=e,this._isReady?(this._isInitScrollTop=!0,this._scrollTopTimerId=null,void 0===this._lastScrollTop&&(this._lastScrollTop=this.data.scrollTop),Math.abs(e-this._lastScrollTop)<this._pos.height?(this.setData({innerScrollTop:e}),e):(this._isScrollTopChanged?this._renderByScrollTop(e):setTimeout(function(){i._isScrollTopChanged=!0,i._renderByScrollTop(e)},10),e)):(this._scrollTopTimerId&&clearTimeout(this._scrollTopTimerId),this._scrollTopTimerId=setTimeout(function(){i._scrollTopChanged(e,t)},10),e)):(this._isInitScrollTop=!0,e)},_scrollToIndexChanged:function(e,t){var i=this;if(!this._isInitScrollToIndex&&0===e)return this._isInitScrollToIndex=!0,e;if(!this._isReady)return this._scrollToIndexTimerId&&clearTimeout(this._scrollToIndexTimerId),this._scrollToIndexTimerId=setTimeout(function(){i._scrollToIndexChanged(e,t)},10),e;this._isInitScrollToIndex=!0,this._scrollToIndexTimerId=null,void 0===this._lastScrollTop&&(this._lastScrollTop=this.data.scrollTop);var r=this.boundingClientRect(e);if(!r)return e;var o=r.top+(this.data.beforeSlotHeight||0);return this.currentScrollTop=o,Math.abs(o-this._lastScrollTop)<this._pos.height?(this.setData({innerScrollTop:o}),e):(this._isScrollToIndexChanged?this._renderByScrollTop(o):setTimeout(function(){i._isScrollToIndexChanged=!0,i._renderByScrollTop(o)},10),e)},boundingClientRect:function(e){return e<0||e>=this.sizeArray.length?null:{left:0,top:this.sizeArray[e].beforeHeight,width:this.sizeArray[e].width,height:this.sizeArray[e].height}},getIndexesInViewport:function(e){e||(e=1);var t=this.currentScrollTop,i=t+e;i<0&&(i=0);var r=t+this.data.height-e;r>this.totalHeight&&(r=this.totalHeight);for(var o=[],n=0;n<this.sizeArray.length&&(this.sizeArray[n].beforeHeight+this.sizeArray[n].height>=i&&this.sizeArray[n].beforeHeight<=r&&o.push(n),!(this.sizeArray[n].beforeHeight>r));n++);return o},getTotalHeight:function(){return this.totalHeight},setUseInPage:function(e){this.useInPage=e},setPlaceholderImage:function(e,t){var i=["data:image/svg+xml,%3Csvg height='"+t.height+"' width='"+t.width+"' xmlns='http://www.w3.org/2000/svg'%3E"];e.forEach(function(e){i.push("%3Crect width='"+e.width+"' x='"+e.left+"' height='"+e.height+"' y='"+e.top+"' style='fill:rgb(204,204,204);' /%3E")}),i.push("%3C/svg%3E"),this.setData({placeholderImageStr:i.join("")})}}})}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view.js'});require("pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view.js");