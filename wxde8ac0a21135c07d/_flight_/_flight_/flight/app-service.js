var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('flight/components/bubble-tip/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('flight/components/carousel/carousel',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('flight/components/common-modal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('flight/components/guardian-modal/modal',{"component":true,"usingComponents":{"modal":"../modal/modal"}});__wxCodeSpace__.addComponentStaticConfig('flight/components/image-popup/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('flight/components/modal/modal',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('flight/pages/activity-diseaseInsurance/index',{"navigationBarTitleText":"领最高20万防疫保障","navigationBarTextStyle":"black","disableScroll":true,"usingComponents":{"modal":"../../components/modal/modal","carousel":"../../components/carousel/carousel","image-popup":"../../components/image-popup/index"}});__wxCodeSpace__.addComponentStaticConfig('flight/pages/activity-help/index',{"navigationBarTitleText":"美团机票助力活动","disableScroll":true,"usingComponents":{"modal":"../../components/modal/modal","bubble-tip":"../../components/bubble-tip/index"}});__wxCodeSpace__.addComponentStaticConfig('flight/pages/coupon-list/index',{"navigationBarTitleText":"优惠活动","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F24E4C","usingComponents":{"common-modal":"../../components/common-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('flight/pages/list/index',{"navigationBarTitleText":"航班列表","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('flight/pages/order-detail-price/index',{"navigationBarTitleText":"价格明细","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#ffffff","enablePullDownRefresh":false,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('flight/pages/order-detail/index',{"navigationBarTitleText":"订单详情","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F0F0F0","enablePullDownRefresh":false,"usingComponents":{"modal":"../../components/modal/modal"}});__wxCodeSpace__.addComponentStaticConfig('flight/pages/order-form/index',{"navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F5F5F5","usingComponents":{"guardian-modal":"../../components/guardian-modal/modal"}});__wxCodeSpace__.addComponentStaticConfig('flight/pages/ota/index',{"navigationBarTitleText":"美团机票","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#FFFFFF","backgroundColor":"#F0F0F0","enablePullDownRefresh":false,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('flight/pages/passenger/index',{"navigationBarTitleText":"","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#ffffff","backgroundColor":"#F4F4F4","usingComponents":{"guardian-modal":"../../components/guardian-modal/modal"}});__wxCodeSpace__.addComponentStaticConfig('flight/platform/calendar/calendar',{"enablePullDownRefresh":false,"usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("flight/pages/list/index",["flight/pages/list/template/list-filter","flight/pages/list/template/list-nodata","flight/pages/list/template/list","flight/pages/list/template/switch-date","flight/platform/loading/loading"]);__wxCodeSpace__.addTemplateDependencies("flight/pages/order-form/index",["flight/pages/order-form/template/coupon","flight/pages/order-form/template/modal-flight-detail","flight/pages/order-form/template/modal-order-detail","flight/pages/order-form/template/modal-passenger-list","flight/pages/order-form/template/modal-swiper/index","flight/pages/order-form/template/no-data","flight/platform/loading/loading"]);__wxCodeSpace__.addTemplateDependencies("flight/pages/order-form/template/modal-swiper/index",["flight/pages/order-form/template/modal-swiper/aai-info","flight/pages/order-form/template/modal-swiper/buy-info","flight/pages/order-form/template/modal-swiper/children-ticket-info","flight/pages/order-form/template/modal-swiper/fdi-info","flight/pages/order-form/template/modal-swiper/refund-info"]);__wxCodeSpace__.addTemplateDependencies("flight/pages/ota/index",["flight/pages/ota/template/ota-detail","flight/pages/ota/template/ota-info","flight/pages/ota/template/ota-list","flight/pages/ota/template/ota-nothing"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76 || [];
function gz$gwx76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_1)return __WXML_GLOBAL__.ops_cached.$gwx76_1
__WXML_GLOBAL__.ops_cached.$gwx76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'filter'])
Z(z[0])
Z([3,'selectPriceHandler'])
Z([3,'filter-type-item'])
Z([[2,'?:'],[[7],[3,'isPrice']],[1,'https://p1.meituan.net/travelcube/38b177840512736ff048b8278ff0585d588.png'],[1,'https://p0.meituan.net/travelcube/502c67b2e7b2f1c9076583ec1712320e964.png']])
Z([3,'selectStartHandler'])
Z(z[3])
Z([[2,'?:'],[[7],[3,'isStart']],[1,'https://p1.meituan.net/travelcube/8c8b07432091503a608f13f2013b23b11120.png'],[1,'https://p0.meituan.net/travelcube/97824e0004c2e2d8ea0c5873f7bce556745.png']])
})(__WXML_GLOBAL__.ops_cached.$gwx76_1);return __WXML_GLOBAL__.ops_cached.$gwx76_1
}
function gz$gwx76_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_2)return __WXML_GLOBAL__.ops_cached.$gwx76_2
__WXML_GLOBAL__.ops_cached.$gwx76_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'no-data'])
Z([[2,'==='],[[7],[3,'resultStatus']],[1,'noNetwork']])
Z([3,'no-data-image'])
Z([3,'https://p0.meituan.net/codeman/25e50823cc61678c30363b9bf9f4803d47543.png'])
Z([[2,'==='],[[7],[3,'resultStatus']],[1,'noResult']])
Z(z[0])
Z(z[4])
Z(z[2])
Z([3,'https://p1.meituan.net/codeman/2342d9d8ea85a0fbcd1323a5d65b608c41914.png'])
Z([[2,'||'],[[2,'==='],[[7],[3,'apicode']],[1,'10006']],[[2,'==='],[[7],[3,'apicode']],[1,'10001']]])
})(__WXML_GLOBAL__.ops_cached.$gwx76_2);return __WXML_GLOBAL__.ops_cached.$gwx76_2
}
function gz$gwx76_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_3)return __WXML_GLOBAL__.ops_cached.$gwx76_3
__WXML_GLOBAL__.ops_cached.$gwx76_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list'])
Z([3,'idx'])
Z([3,'flight'])
Z([[7],[3,'flightList']])
Z([3,'unique'])
Z([3,'clickFlightHandler'])
Z([3,'list-item'])
Z([[7],[3,'idx']])
Z([[7],[3,'flight']])
Z([3,'ticket-station'])
Z([3,'station-traincode'])
Z([3,'list-arrow-image'])
Z([3,'https://p0.meituan.net/travelcube/df8f6a78638b8115beb9cfcd7ec664f3300.png'])
Z([[2,'&&'],[[6],[[7],[3,'flight']],[3,'stops']],[[2,'>'],[[6],[[6],[[7],[3,'flight']],[3,'stops']],[3,'length']],[1,0]]])
Z([[2,'==='],[[6],[[6],[[7],[3,'flight']],[3,'serviceTag']],[3,'content1']],[1,'票少']])
Z([3,'ticket-num'])
Z([3,'ticket-num-image'])
Z([[6],[[7],[3,'flight']],[3,'image']])
Z([[2,'>'],[[6],[[7],[3,'flight']],[3,'is_shared']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx76_3);return __WXML_GLOBAL__.ops_cached.$gwx76_3
}
function gz$gwx76_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_4)return __WXML_GLOBAL__.ops_cached.$gwx76_4
__WXML_GLOBAL__.ops_cached.$gwx76_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'switch-date'])
Z(z[0])
Z([[2,'||'],[[7],[3,'isDisablePre']],[[7],[3,'isLoaded']]])
Z([3,'date-arrow'])
Z([3,'https://p0.meituan.net/wxapp/578325c0a5b7992e537e30f63f6c9782251.png'])
Z([3,'throttlePreviewHandler'])
Z([3,'switch-date-preview'])
Z(z[3])
Z([3,'https://p1.meituan.net/wxapp/168b0b19585301b6c966f05128b4b46f347.png'])
Z([3,'selectDateHanler'])
Z([3,'switch-date-content'])
Z([3,'calender-image'])
Z([3,'https://p1.meituan.net/wxapp/8988441b9d6346d48492f5426878b15c414.png'])
Z([[2,'||'],[[7],[3,'isDisableNext']],[[7],[3,'isLoaded']]])
Z([3,'date-arrow date-arrow-next'])
Z(z[4])
Z([3,'throttleNextHandler'])
Z([3,'switch-date-next'])
Z(z[14])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx76_4);return __WXML_GLOBAL__.ops_cached.$gwx76_4
}
function gz$gwx76_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_5)return __WXML_GLOBAL__.ops_cached.$gwx76_5
__WXML_GLOBAL__.ops_cached.$gwx76_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'orderFormData']],[[6],[[7],[3,'orderFormData']],[3,'passengerList']]],[[2,'>'],[[6],[[6],[[7],[3,'orderFormData']],[3,'passengerList']],[3,'length']],[1,0]]])
Z([3,'gotoCouponPage'])
Z([3,'text checkbox'])
Z([3,'https://p1.meituan.net/travelcube/2e4402efa76c23410c0c9b09181156b7475.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_5);return __WXML_GLOBAL__.ops_cached.$gwx76_5
}
function gz$gwx76_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_6)return __WXML_GLOBAL__.ops_cached.$gwx76_6
__WXML_GLOBAL__.ops_cached.$gwx76_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal-flight-detail'])
Z([[7],[3,'flightDetailVisible']])
Z([3,'modal flight-detail-modal'])
Z([3,'detail'])
Z([3,'background'])
Z([3,'https://p0.meituan.net/travelcube/0c867021ac3ebb626d5e8eb2e6ceb4b01473.png'])
Z([3,'stopover'])
Z([3,'icon'])
Z([3,'https://p0.meituan.net/travelcube/df8f6a78638b8115beb9cfcd7ec664f3300.png'])
Z([[6],[[7],[3,'stops']],[3,'length']])
Z([[7],[3,'sharefn']])
Z(z[7])
Z([3,'https://p0.meituan.net/travelcube/8cb88a598c1c4adfa2109b4854309cd5519.png'])
Z([3,'closeFlightDetail'])
Z([3,'close-icon'])
Z([3,'../../../images/close2.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_6);return __WXML_GLOBAL__.ops_cached.$gwx76_6
}
function gz$gwx76_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_7)return __WXML_GLOBAL__.ops_cached.$gwx76_7
__WXML_GLOBAL__.ops_cached.$gwx76_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal-order-detail'])
Z([[7],[3,'orderDetailVisible']])
Z(z[1])
Z([3,'order-detail-modal'])
Z([[2,'!=='],[[6],[[7],[3,'price']],[3,'amount']],[[6],[[7],[3,'price']],[3,'adultNumber']]])
Z([[2,'||'],[[7],[3,'isAaiBought']],[[7],[3,'isFdiBought']]])
Z([3,'extra-price'])
Z([[7],[3,'isAaiBought']])
Z([[7],[3,'isFdiBought']])
Z([[2,'&&'],[[7],[3,'discountDetail']],[[2,'>'],[[6],[[7],[3,'discountDetail']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx76_7);return __WXML_GLOBAL__.ops_cached.$gwx76_7
}
function gz$gwx76_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_8)return __WXML_GLOBAL__.ops_cached.$gwx76_8
__WXML_GLOBAL__.ops_cached.$gwx76_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal-passenger-list'])
Z([[7],[3,'passengerListVisible']])
Z([[2,'+'],[1,'transition passenger-list '],[[2,'?:'],[[7],[3,'passengerListVisible']],[1,'passenger-list-up'],[1,'passenger-list-down']]])
Z([3,'addPassenger'])
Z([3,'add'])
Z([3,'https://p1.meituan.net/travelcube/9fc15bb0c224db9a6a4f7cdc070b60a01165.png'])
Z([[7],[3,'passengerList']])
Z([[7],[3,'index']])
Z([3,'list-item'])
Z([3,'checkPassenger'])
Z([3,'icon'])
Z(z[7])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([3,'https://p0.meituan.net/travelcube/50de7e1d775a189123bf0b03f5252773761.png'])
Z([3,'https://p0.meituan.net/travelcube/3e17093491fcc38f023b06ff9f231418431.png'])
Z([3,'editPassenger'])
Z(z[10])
Z(z[7])
Z([3,'https://p0.meituan.net/travelcube/c09ec3fc7a7aa863668d726282579b69539.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_8);return __WXML_GLOBAL__.ops_cached.$gwx76_8
}
function gz$gwx76_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_9)return __WXML_GLOBAL__.ops_cached.$gwx76_9
__WXML_GLOBAL__.ops_cached.$gwx76_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'aai-info'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_9);return __WXML_GLOBAL__.ops_cached.$gwx76_9
}
function gz$gwx76_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_10)return __WXML_GLOBAL__.ops_cached.$gwx76_10
__WXML_GLOBAL__.ops_cached.$gwx76_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'buy-info'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_10);return __WXML_GLOBAL__.ops_cached.$gwx76_10
}
function gz$gwx76_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_11)return __WXML_GLOBAL__.ops_cached.$gwx76_11
__WXML_GLOBAL__.ops_cached.$gwx76_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'children-ticket-info'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_11);return __WXML_GLOBAL__.ops_cached.$gwx76_11
}
function gz$gwx76_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_12)return __WXML_GLOBAL__.ops_cached.$gwx76_12
__WXML_GLOBAL__.ops_cached.$gwx76_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fdi-info'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_12);return __WXML_GLOBAL__.ops_cached.$gwx76_12
}
function gz$gwx76_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_13)return __WXML_GLOBAL__.ops_cached.$gwx76_13
__WXML_GLOBAL__.ops_cached.$gwx76_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal-swiper'])
Z([[2,'+'],[1,'modal swipe-modal transition '],[[2,'?:'],[[6],[[7],[3,'tabList']],[3,'length']],[1,'down-to-up-after'],[1,'down-to-up-before']]])
Z([[7],[3,'tabList']])
Z([[7],[3,'index']])
Z([[10],[[7],[3,'flightDetail']]])
Z([[7],[3,'item']])
Z([3,'closeSwiperModal'])
Z([3,'close-icon'])
Z([3,'https://p0.meituan.net/travelcube/c9732cebc4e03d8d6c1720b89bd176f2528.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_13);return __WXML_GLOBAL__.ops_cached.$gwx76_13
}
function gz$gwx76_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_14)return __WXML_GLOBAL__.ops_cached.$gwx76_14
__WXML_GLOBAL__.ops_cached.$gwx76_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'refund-info'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_14);return __WXML_GLOBAL__.ops_cached.$gwx76_14
}
function gz$gwx76_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_15)return __WXML_GLOBAL__.ops_cached.$gwx76_15
__WXML_GLOBAL__.ops_cached.$gwx76_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'no-data'])
Z([[7],[3,'isNoNetwork']])
Z([3,'no-data-image'])
Z([3,'https://p0.meituan.net/codeman/25e50823cc61678c30363b9bf9f4803d47543.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_15);return __WXML_GLOBAL__.ops_cached.$gwx76_15
}
function gz$gwx76_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_16)return __WXML_GLOBAL__.ops_cached.$gwx76_16
__WXML_GLOBAL__.ops_cached.$gwx76_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ota-detail'])
Z([3,'switchDetailView'])
Z([a,[3,'ota-detail-popup '],[[2,'?:'],[[7],[3,'detailView']],[1,'transition'],[1,'']]])
Z([a,[3,'flex ota-detail-popup-content '],z[2][2]])
Z([[6],[[7],[3,'data']],[3,'site']])
Z([3,'flex-item header'])
Z([3,'header-close-icon'])
Z([3,'https://p0.meituan.net/travelcube/c9732cebc4e03d8d6c1720b89bd176f2528.png'])
Z([[2,'==='],[[6],[[6],[[7],[3,'data']],[3,'site']],[3,'siteType']],[1,1]])
Z([3,'header-flagship'])
Z([3,'header-flagship-content-icon'])
Z([[6],[[6],[[7],[3,'data']],[3,'site']],[3,'image']])
Z([3,'header-flagship-image'])
Z([3,'https://p1.meituan.net/codeman/ecf8ae7445101606e3f0b6075e98340825476.png'])
Z([3,'header-common'])
Z([[6],[[6],[[7],[3,'data']],[3,'site']],[3,'serviceTag']])
Z([[6],[[6],[[7],[3,'data']],[3,'site']],[3,'iata']])
Z([3,'header-common-info'])
Z([3,'header-common-info-icon'])
Z([3,'https://p0.meituan.net/travelcube/7f129710ebbbbcfe33dce6d368811678878.png'])
Z(z[18])
Z(z[19])
Z([3,'flex-item content'])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'luggage']],[[6],[[6],[[6],[[7],[3,'data']],[3,'specialNote']],[3,'content']],[3,'length']]])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'luggage']],[[6],[[6],[[6],[[7],[3,'data']],[3,'luggage']],[3,'content']],[3,'length']]])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'itinerary']],[[6],[[6],[[6],[[7],[3,'data']],[3,'itinerary']],[3,'content']],[3,'length']]])
Z([3,'flex-item footer-price'])
Z([[6],[[6],[[7],[3,'data']],[3,'ticket']],[3,'insurance']])
Z([[2,'<'],[[6],[[6],[[7],[3,'data']],[3,'ticket']],[3,'ticketNum']],[1,9]])
})(__WXML_GLOBAL__.ops_cached.$gwx76_16);return __WXML_GLOBAL__.ops_cached.$gwx76_16
}
function gz$gwx76_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_17)return __WXML_GLOBAL__.ops_cached.$gwx76_17
__WXML_GLOBAL__.ops_cached.$gwx76_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ota-info'])
Z(z[0])
Z([3,'ota-info-arrow-line'])
Z([3,'arrow-image'])
Z([3,'https://p0.meituan.net/travelcube/df8f6a78638b8115beb9cfcd7ec664f3300.png'])
Z([[6],[[7],[3,'data']],[3,'stops']])
Z([[6],[[7],[3,'data']],[3,'shareFn']])
Z([3,'icon'])
Z([3,'https://p0.meituan.net/travelcube/8cb88a598c1c4adfa2109b4854309cd5519.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_17);return __WXML_GLOBAL__.ops_cached.$gwx76_17
}
function gz$gwx76_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_18)return __WXML_GLOBAL__.ops_cached.$gwx76_18
__WXML_GLOBAL__.ops_cached.$gwx76_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ota-list'])
Z([[7],[3,'data']])
Z([3,'list'])
Z([3,'order'])
Z([3,'flex list'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'orderTypeEnum']],[3,'otaList']])
Z([[6],[[6],[[7],[3,'item']],[3,'productName']],[3,'length']])
Z([3,'ac'])
Z([[6],[[7],[3,'item']],[3,'image']])
Z([3,'ac-icon'])
Z(z[9])
Z([[6],[[7],[3,'item']],[3,'slogan']])
Z([[2,'<'],[[6],[[7],[3,'item']],[3,'ticket']],[1,9]])
})(__WXML_GLOBAL__.ops_cached.$gwx76_18);return __WXML_GLOBAL__.ops_cached.$gwx76_18
}
function gz$gwx76_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_19)return __WXML_GLOBAL__.ops_cached.$gwx76_19
__WXML_GLOBAL__.ops_cached.$gwx76_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ota-nothing'])
Z([[2,'!'],[[7],[3,'apicode']]])
Z([3,'ota-nothing-img'])
Z([3,'https://p0.meituan.net/codeman/25e50823cc61678c30363b9bf9f4803d47543.png'])
Z(z[2])
Z([3,'widthFix'])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx76_19);return __WXML_GLOBAL__.ops_cached.$gwx76_19
}
function gz$gwx76_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_20)return __WXML_GLOBAL__.ops_cached.$gwx76_20
__WXML_GLOBAL__.ops_cached.$gwx76_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loading'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_20);return __WXML_GLOBAL__.ops_cached.$gwx76_20
}
__WXML_GLOBAL__.ops_set.$gwx76=z;
__WXML_GLOBAL__.ops_init.$gwx76=true;
var nv_require=function(){var nnm={"m_./flight/pages/activity-help/index.wxml:randomModule":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./flight/pages/activity-help/index.wxml']={};
f_['./flight/pages/activity-help/index.wxml']['randomModule'] =nv_require("m_./flight/pages/activity-help/index.wxml:randomModule");
function np_0(){var nv_module={nv_exports:{}};var nv_getRandomInt = (function (nv_max){return(Math.nv_floor(Math.nv_random() * Math.nv_floor(nv_max)))});nv_module.nv_exports.nv_getRandomInt = nv_getRandomInt;return nv_module.nv_exports;}

var x=['./flight/pages/list/template/list-filter.wxml','./flight/pages/list/template/list-nodata.wxml','./flight/pages/list/template/list.wxml','./flight/pages/list/template/switch-date.wxml','./flight/pages/order-form/template/coupon.wxml','./flight/pages/order-form/template/modal-flight-detail.wxml','./flight/pages/order-form/template/modal-order-detail.wxml','./flight/pages/order-form/template/modal-passenger-list.wxml','./flight/pages/order-form/template/modal-swiper/aai-info.wxml','./flight/pages/order-form/template/modal-swiper/buy-info.wxml','./flight/pages/order-form/template/modal-swiper/children-ticket-info.wxml','./flight/pages/order-form/template/modal-swiper/fdi-info.wxml','./flight/pages/order-form/template/modal-swiper/index.wxml','aai-info.wxml','fdi-info.wxml','refund-info.wxml','children-ticket-info.wxml','buy-info.wxml','./flight/pages/order-form/template/modal-swiper/refund-info.wxml','./flight/pages/order-form/template/no-data.wxml','./flight/pages/ota/template/ota-detail.wxml','./flight/pages/ota/template/ota-info.wxml','./flight/pages/ota/template/ota-list.wxml','./flight/pages/ota/template/ota-nothing.wxml','./flight/platform/loading/loading.wxml'];d_[x[0]]={}
d_[x[0]]["filter"]=function(e,s,r,gg){
var z=gz$gwx76_1()
var b=x[0]+':filter'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/list/template/list-filter.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var oD=_n('image')
_rz(z,oD,'src',4,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var cF=_n('image')
_rz(z,cF,'src',7,e,s,gg)
_(fE,cF)
_(oB,fE)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx76_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["no-data"]=function(e,s,r,gg){
var z=gz$gwx76_2()
var b=x[1]+':no-data'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/list/template/list-nodata.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var oD=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,4,e,s,gg)){xC.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',5,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
var oH=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(cF,oH)
}
var hG=_v()
_(fE,hG)
if(_oz(z,9,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
_(xC,fE)
}
oB.wxXCkey=1
oB.wxXCkey=3
xC.wxXCkey=1
xC.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx76_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["list"]=function(e,s,r,gg){
var z=gz$gwx76_3()
var b=x[2]+':list'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/list/template/list.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_mz(z,'view',['bindtap',5,'class',1,'data-index',2,'data-item',3],[],fE,oD,gg)
var cI=_n('view')
_rz(z,cI,'class',9,fE,oD,gg)
var lK=_n('view')
_rz(z,lK,'class',10,fE,oD,gg)
var tM=_mz(z,'image',['class',11,'src',1],[],fE,oD,gg)
_(lK,tM)
var aL=_v()
_(lK,aL)
if(_oz(z,13,fE,oD,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
_(cI,lK)
var oJ=_v()
_(cI,oJ)
if(_oz(z,14,fE,oD,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
_(oH,cI)
var eN=_n('view')
_rz(z,eN,'class',15,fE,oD,gg)
var oP=_mz(z,'image',['class',16,'src',1],[],fE,oD,gg)
_(eN,oP)
var bO=_v()
_(eN,bO)
if(_oz(z,18,fE,oD,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
_(oH,eN)
_(cF,oH)
return cF
}
oB.wxXCkey=4
_2z(z,3,xC,e,s,gg,oB,'flight','idx','unique')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx76_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["switch-date"]=function(e,s,r,gg){
var z=gz$gwx76_4()
var b=x[3]+':switch-date'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/list/template/switch-date.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(xC,fE)
}
else{xC.wxVkey=2
var cF=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var hG=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(cF,hG)
_(xC,cF)
}
var oH=_mz(z,'view',['catchtap',9,'class',1],[],e,s,gg)
var cI=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(oH,cI)
_(oB,oH)
var oD=_v()
_(oB,oD)
if(_oz(z,13,e,s,gg)){oD.wxVkey=1
var oJ=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(oD,oJ)
}
else{oD.wxVkey=2
var lK=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
var aL=_mz(z,'image',['class',18,'src',1],[],e,s,gg)
_(lK,aL)
_(oD,lK)
}
xC.wxXCkey=1
xC.wxXCkey=3
xC.wxXCkey=3
oD.wxXCkey=1
oD.wxXCkey=3
oD.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx76_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["coupon"]=function(e,s,r,gg){
var z=gz$gwx76_5()
var b=x[4]+':coupon'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/order-form/template/coupon.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var oD=_n('image')
_rz(z,oD,'src',4,e,s,gg)
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx76_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["modal-flight-detail"]=function(e,s,r,gg){
var z=gz$gwx76_6()
var b=x[5]+':modal-flight-detail'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/order-form/template/modal-flight-detail.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
var cF=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(oD,cF)
var hG=_n('view')
_rz(z,hG,'class',6,e,s,gg)
var cI=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,9,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
_(oD,hG)
var fE=_v()
_(oD,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
var oJ=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(fE,oJ)
}
fE.wxXCkey=1
fE.wxXCkey=3
_(xC,oD)
var lK=_mz(z,'view',['bindtap',13,'class',1],[],e,s,gg)
var aL=_n('image')
_rz(z,aL,'src',15,e,s,gg)
_(lK,aL)
_(xC,lK)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx76_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["modal-order-detail"]=function(e,s,r,gg){
var z=gz$gwx76_7()
var b=x[6]+':modal-order-detail'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/order-form/template/modal-order-detail.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',6,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,7,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,8,e,s,gg)){oJ.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
_(cF,oH)
}
var hG=_v()
_(oD,hG)
if(_oz(z,9,e,s,gg)){hG.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,oD)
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
var m6=function(e,s,r,gg){
var z=gz$gwx76_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
d_[x[7]]["modal-passenger-list"]=function(e,s,r,gg){
var z=gz$gwx76_8()
var b=x[7]+':modal-passenger-list'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/order-form/template/modal-passenger-list.wxml"],"",1)
if(p_[b]){_wl(b,x[7]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var fE=_n('image')
_rz(z,fE,'src',5,e,s,gg)
_(oD,fE)
_(xC,oD)
var cF=_v()
_(xC,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_n('view')
_rz(z,aL,'class',8,cI,oH,gg)
var tM=_mz(z,'view',['bindtap',9,'class',1,'data-index',2],[],cI,oH,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,12,cI,oH,gg)){eN.wxVkey=1
var bO=_n('image')
_rz(z,bO,'src',13,cI,oH,gg)
_(eN,bO)
}
else{eN.wxVkey=2
var oP=_n('image')
_rz(z,oP,'src',14,cI,oH,gg)
_(eN,oP)
}
eN.wxXCkey=1
eN.wxXCkey=3
eN.wxXCkey=3
_(aL,tM)
var xQ=_mz(z,'view',['bindtap',15,'class',1,'data-index',2],[],cI,oH,gg)
var oR=_n('image')
_rz(z,oR,'src',18,cI,oH,gg)
_(xQ,oR)
_(aL,xQ)
_(oJ,aL)
return oJ
}
cF.wxXCkey=4
_2z(z,6,hG,e,s,gg,cF,'item','index','{{index}}')
_(r,xC)
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m7=function(e,s,r,gg){
var z=gz$gwx76_8()
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
d_[x[8]]["aai-info"]=function(e,s,r,gg){
var z=gz$gwx76_9()
var b=x[8]+':aai-info'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/order-form/template/modal-swiper/aai-info.wxml"],"",1)
if(p_[b]){_wl(b,x[8]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m8=function(e,s,r,gg){
var z=gz$gwx76_9()
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
d_[x[9]]["buy-info"]=function(e,s,r,gg){
var z=gz$gwx76_10()
var b=x[9]+':buy-info'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/order-form/template/modal-swiper/buy-info.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx76_10()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
d_[x[10]]["children-ticket-info"]=function(e,s,r,gg){
var z=gz$gwx76_11()
var b=x[10]+':children-ticket-info'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/order-form/template/modal-swiper/children-ticket-info.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m10=function(e,s,r,gg){
var z=gz$gwx76_11()
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
d_[x[11]]["fdi-info"]=function(e,s,r,gg){
var z=gz$gwx76_12()
var b=x[11]+':fdi-info'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/order-form/template/modal-swiper/fdi-info.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m11=function(e,s,r,gg){
var z=gz$gwx76_12()
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
d_[x[12]]["modal-swiper"]=function(e,s,r,gg){
var z=gz$gwx76_13()
var b=x[12]+':modal-swiper'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/order-form/template/modal-swiper/index.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,5,cF,fE,gg)
var lK=_gd(x[12],oJ,e_,d_)
if(lK){
var aL=_1z(z,4,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[12],1,439)
return hG
}
xC.wxXCkey=2
_2z(z,2,oD,e,s,gg,xC,'item','index','{{index}}')
var tM=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var eN=_n('image')
_rz(z,eN,'src',8,e,s,gg)
_(tM,eN)
_(oB,tM)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m12=function(e,s,r,gg){
var z=gz$gwx76_13()
var eN=e_[x[12]].i
_ai(eN,x[13],e_,x[12],1,2)
_ai(eN,x[14],e_,x[12],1,32)
_ai(eN,x[15],e_,x[12],1,62)
_ai(eN,x[16],e_,x[12],1,95)
_ai(eN,x[17],e_,x[12],1,137)
eN.pop()
eN.pop()
eN.pop()
eN.pop()
eN.pop()
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[x[13],x[14],x[15],x[16],x[17]],ic:[]}
d_[x[18]]={}
d_[x[18]]["refund-info"]=function(e,s,r,gg){
var z=gz$gwx76_14()
var b=x[18]+':refund-info'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/order-form/template/modal-swiper/refund-info.wxml"],"",1)
if(p_[b]){_wl(b,x[18]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m13=function(e,s,r,gg){
var z=gz$gwx76_14()
return r
}
e_[x[18]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
d_[x[19]]["no-data"]=function(e,s,r,gg){
var z=gz$gwx76_15()
var b=x[19]+':no-data'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/order-form/template/no-data.wxml"],"",1)
if(p_[b]){_wl(b,x[19]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m14=function(e,s,r,gg){
var z=gz$gwx76_15()
return r
}
e_[x[19]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
d_[x[20]]["ota-detail"]=function(e,s,r,gg){
var z=gz$gwx76_16()
var b=x[20]+':ota-detail'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/ota/template/ota-detail.wxml"],"",1)
if(p_[b]){_wl(b,x[20]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',3,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',5,e,s,gg)
var hG=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,8,e,s,gg)){cF.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',9,e,s,gg)
var cI=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(oH,cI)
var oJ=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(oH,oJ)
_(cF,oH)
}
else{cF.wxVkey=2
var lK=_n('view')
_rz(z,lK,'class',14,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,15,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,16,e,s,gg)){tM.wxVkey=1
}
var eN=_n('view')
_rz(z,eN,'class',17,e,s,gg)
var bO=_mz(z,'image',['class',18,'src',1],[],e,s,gg)
_(eN,bO)
var oP=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(eN,oP)
_(lK,eN)
aL.wxXCkey=1
tM.wxXCkey=1
_(cF,lK)
}
cF.wxXCkey=1
cF.wxXCkey=3
cF.wxXCkey=3
_(oD,fE)
}
var xQ=_n('view')
_rz(z,xQ,'class',22,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,23,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,24,e,s,gg)){fS.wxVkey=1
}
var cT=_v()
_(xQ,cT)
if(_oz(z,25,e,s,gg)){cT.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
cT.wxXCkey=1
_(xC,xQ)
var hU=_n('view')
_rz(z,hU,'class',26,e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,27,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(hU,cW)
if(_oz(z,28,e,s,gg)){cW.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
_(xC,hU)
oD.wxXCkey=1
oD.wxXCkey=3
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m15=function(e,s,r,gg){
var z=gz$gwx76_16()
return r
}
e_[x[20]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
d_[x[21]]["ota-info"]=function(e,s,r,gg){
var z=gz$gwx76_17()
var b=x[21]+':ota-info'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/ota/template/ota-info.wxml"],"",1)
if(p_[b]){_wl(b,x[21]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
var cF=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,6,e,s,gg)){xC.wxVkey=1
var hG=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(xC,hG)
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m16=function(e,s,r,gg){
var z=gz$gwx76_17()
return r
}
e_[x[21]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
d_[x[22]]["ota-list"]=function(e,s,r,gg){
var z=gz$gwx76_18()
var b=x[22]+':ota-list'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/ota/template/ota-list.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_mz(z,'view',['catchtap',3,'class',1,'data-item',2,'data-type',3],[],fE,oD,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,7,fE,oD,gg)){cI.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',8,fE,oD,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,9,fE,oD,gg)){aL.wxVkey=1
var eN=_mz(z,'image',['class',10,'src',1],[],fE,oD,gg)
_(aL,eN)
}
var tM=_v()
_(lK,tM)
if(_oz(z,12,fE,oD,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
aL.wxXCkey=3
tM.wxXCkey=1
_(cI,lK)
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,13,fE,oD,gg)){oJ.wxVkey=1
}
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
_(cF,oH)
return cF
}
oB.wxXCkey=4
_2z(z,1,xC,e,s,gg,oB,'item','index','list')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m17=function(e,s,r,gg){
var z=gz$gwx76_18()
return r
}
e_[x[22]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
d_[x[23]]["ota-nothing"]=function(e,s,r,gg){
var z=gz$gwx76_19()
var b=x[23]+':ota-nothing'
r.wxVkey=b
gg.f=$gdc(f_["./flight/pages/ota/template/ota-nothing.wxml"],"",1)
if(p_[b]){_wl(b,x[23]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(oB,xC)
}
else{oB.wxVkey=2
var oD=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(oB,oD)
}
oB.wxXCkey=1
oB.wxXCkey=3
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m18=function(e,s,r,gg){
var z=gz$gwx76_19()
return r
}
e_[x[23]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
d_[x[24]]["loading"]=function(e,s,r,gg){
var z=gz$gwx76_20()
var b=x[24]+':loading'
r.wxVkey=b
gg.f=$gdc(f_["./flight/platform/loading/loading.wxml"],"",1)
if(p_[b]){_wl(b,x[24]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m19=function(e,s,r,gg){
var z=gz$gwx76_20()
return r
}
e_[x[24]]={f:m19,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/list/template/list-filter.wxml'] = [$gwx76, './flight/pages/list/template/list-filter.wxml'];else __wxAppCode__['flight/pages/list/template/list-filter.wxml'] = $gwx76( './flight/pages/list/template/list-filter.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/list/template/list-nodata.wxml'] = [$gwx76, './flight/pages/list/template/list-nodata.wxml'];else __wxAppCode__['flight/pages/list/template/list-nodata.wxml'] = $gwx76( './flight/pages/list/template/list-nodata.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/list/template/list.wxml'] = [$gwx76, './flight/pages/list/template/list.wxml'];else __wxAppCode__['flight/pages/list/template/list.wxml'] = $gwx76( './flight/pages/list/template/list.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/list/template/switch-date.wxml'] = [$gwx76, './flight/pages/list/template/switch-date.wxml'];else __wxAppCode__['flight/pages/list/template/switch-date.wxml'] = $gwx76( './flight/pages/list/template/switch-date.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/order-form/template/coupon.wxml'] = [$gwx76, './flight/pages/order-form/template/coupon.wxml'];else __wxAppCode__['flight/pages/order-form/template/coupon.wxml'] = $gwx76( './flight/pages/order-form/template/coupon.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/order-form/template/modal-flight-detail.wxml'] = [$gwx76, './flight/pages/order-form/template/modal-flight-detail.wxml'];else __wxAppCode__['flight/pages/order-form/template/modal-flight-detail.wxml'] = $gwx76( './flight/pages/order-form/template/modal-flight-detail.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/order-form/template/modal-order-detail.wxml'] = [$gwx76, './flight/pages/order-form/template/modal-order-detail.wxml'];else __wxAppCode__['flight/pages/order-form/template/modal-order-detail.wxml'] = $gwx76( './flight/pages/order-form/template/modal-order-detail.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/order-form/template/modal-passenger-list.wxml'] = [$gwx76, './flight/pages/order-form/template/modal-passenger-list.wxml'];else __wxAppCode__['flight/pages/order-form/template/modal-passenger-list.wxml'] = $gwx76( './flight/pages/order-form/template/modal-passenger-list.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/order-form/template/modal-swiper/aai-info.wxml'] = [$gwx76, './flight/pages/order-form/template/modal-swiper/aai-info.wxml'];else __wxAppCode__['flight/pages/order-form/template/modal-swiper/aai-info.wxml'] = $gwx76( './flight/pages/order-form/template/modal-swiper/aai-info.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/order-form/template/modal-swiper/buy-info.wxml'] = [$gwx76, './flight/pages/order-form/template/modal-swiper/buy-info.wxml'];else __wxAppCode__['flight/pages/order-form/template/modal-swiper/buy-info.wxml'] = $gwx76( './flight/pages/order-form/template/modal-swiper/buy-info.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/order-form/template/modal-swiper/children-ticket-info.wxml'] = [$gwx76, './flight/pages/order-form/template/modal-swiper/children-ticket-info.wxml'];else __wxAppCode__['flight/pages/order-form/template/modal-swiper/children-ticket-info.wxml'] = $gwx76( './flight/pages/order-form/template/modal-swiper/children-ticket-info.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/order-form/template/modal-swiper/fdi-info.wxml'] = [$gwx76, './flight/pages/order-form/template/modal-swiper/fdi-info.wxml'];else __wxAppCode__['flight/pages/order-form/template/modal-swiper/fdi-info.wxml'] = $gwx76( './flight/pages/order-form/template/modal-swiper/fdi-info.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/order-form/template/modal-swiper/index.wxml'] = [$gwx76, './flight/pages/order-form/template/modal-swiper/index.wxml'];else __wxAppCode__['flight/pages/order-form/template/modal-swiper/index.wxml'] = $gwx76( './flight/pages/order-form/template/modal-swiper/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/order-form/template/modal-swiper/refund-info.wxml'] = [$gwx76, './flight/pages/order-form/template/modal-swiper/refund-info.wxml'];else __wxAppCode__['flight/pages/order-form/template/modal-swiper/refund-info.wxml'] = $gwx76( './flight/pages/order-form/template/modal-swiper/refund-info.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/order-form/template/no-data.wxml'] = [$gwx76, './flight/pages/order-form/template/no-data.wxml'];else __wxAppCode__['flight/pages/order-form/template/no-data.wxml'] = $gwx76( './flight/pages/order-form/template/no-data.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/ota/template/ota-detail.wxml'] = [$gwx76, './flight/pages/ota/template/ota-detail.wxml'];else __wxAppCode__['flight/pages/ota/template/ota-detail.wxml'] = $gwx76( './flight/pages/ota/template/ota-detail.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/ota/template/ota-info.wxml'] = [$gwx76, './flight/pages/ota/template/ota-info.wxml'];else __wxAppCode__['flight/pages/ota/template/ota-info.wxml'] = $gwx76( './flight/pages/ota/template/ota-info.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/ota/template/ota-list.wxml'] = [$gwx76, './flight/pages/ota/template/ota-list.wxml'];else __wxAppCode__['flight/pages/ota/template/ota-list.wxml'] = $gwx76( './flight/pages/ota/template/ota-list.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/ota/template/ota-nothing.wxml'] = [$gwx76, './flight/pages/ota/template/ota-nothing.wxml'];else __wxAppCode__['flight/pages/ota/template/ota-nothing.wxml'] = $gwx76( './flight/pages/ota/template/ota-nothing.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/platform/loading/loading.wxml'] = [$gwx76, './flight/platform/loading/loading.wxml'];else __wxAppCode__['flight/platform/loading/loading.wxml'] = $gwx76( './flight/platform/loading/loading.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/common/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./request"),e={taskCompleteConfirm:function(e){return(0,t.FlightNetwork)("/homepage/activity/task/completeConfirm").data(e).POST()},queryWXRewardList:function(e){return(0,t.FlightNetwork)("/homepage/activity/task/queryWXRewardList").params(e).GET()},diseaseInsuranceStatus:function(e){return(0,t.FlightNetwork)("/homepage/activity/rights/issueRightsActivity").params(e).GET()}};module.exports={api:e};
},{isPage:false,isComponent:false,currentFile:'flight/common/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/common/mockData.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={completeConfirm:{code:"0",msg:"活动无在线玩法aaaa",rewardResultList:[{rewardTitle:"11测试红包的标题啊啊啊啊啊",rewardType:"1",rewardValue:"500",rewardDescription:"2020.09.08前有效"},{rewardTitle:"2测试红包的标题啊啊啊啊啊",rewardType:"1",rewardValue:"50",rewardDescription:"2020.09.08前有效"},{rewardTitle:"3测试红包的标题啊啊啊啊啊",rewardType:"0",rewardValue:"50",rewardDescription:"2020.09.08前有效"},{rewardTitle:"4测试红包的标题啊啊啊啊啊",rewardType:"1",rewardValue:"50",rewardDescription:"2020.09.08前有效"},{rewardTitle:"1测试红包的标题啊啊啊啊啊",rewardType:"1",rewardValue:"50",rewardDescription:"2020.09.08前有效"},{rewardTitle:"2测试红包的标题啊啊啊啊啊",rewardType:"0",rewardValue:"50",rewardDescription:"2020.09.08前有效"},{rewardTitle:"3测试红包的标题啊啊啊啊啊",rewardType:"0",rewardValue:"50",rewardDescription:"2020.09.08前有效"},{rewardTitle:"4测试红包的标题啊啊啊啊啊",rewardType:"0",rewardValue:"50",rewardDescription:"2020.09.08前有效"}]}};
},{isPage:false,isComponent:false,currentFile:'flight/common/mockData.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/common/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../@babel/runtime/helpers/classCallCheck"),a=require("../../@babel/runtime/helpers/createClass"),i=require("../../npm/@mtfe/mt-weapp-api/dist/index.js"),n=require("../config/config.js"),s=getApp(),u=require("./util.js");function o(t,e){return new Promise((function(r,a){t&&t.url||a();var n={method:"POST",header:{"content-type":"application/json",cookie:"token="+s.globalData.token},success:function(t){t&&t.data?r(t.data):a(t)},fail:function(t){a(t),e&&e()}},u={};u.header=Object.assign({},n.header,t.header),u.data=Object.assign({},n.data,t.data);var o=Object.assign({},n,t,u);(0,i.request)(o)}))}var c=function(){function i(t){r(this,i),this.urlString=t,this.baseURLString="https://api-flight.meituan.com",this.paramDict=null,this.dataDict=null,this.headersDict=null,this.mockUrl=null}var c,l;return a(i,[{key:"_getUrl",value:function(){if(-1==this.urlString.indexOf("http")&&(this.urlString=this.baseURLString+this.urlString),this.paramDict){var t=u.stringify(this.paramDict);t&&(this.urlString+="?".concat(t))}return this.urlString}},{key:"mock",value:function(t){return this.mockUrl=t,this}},{key:"getMockData",value:function(){try{var t=require("./mockData.js");return console.log("mockData===>",t[this.mockUrl]),Promise.resolve(t[this.mockUrl])}catch(t){return console.log("mockerror===>",t),Promise.reject()}}},{key:"baseURL",value:function(t){return this.baseURLString=t,this}},{key:"params",value:function(t){return this.paramDict=t,this}},{key:"data",value:function(t){var e={token:s.globalData.token,userId:s.globalData.userId,uuid:s.globalData.uuid,category:s.globalData.sysInfo.platform,deviceCategory:s.globalData.sysInfo.platform};return this.dataDict=Object.assign({},e,this.dataDict),this.dataDict=t,this}},{key:"headers",value:function(t){return this.headersDict=t,this}},{key:"GET",value:(l=e(t().mark((function e(){var r,a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n.isProd||!this.mockUrl||!this.mockUrl.length){t.next=2;break}return t.abrupt("return",getMockData());case 2:return r=this._getUrl(),a={url:r,method:"GET",header:this.headersDict,data:this.dataDict},t.abrupt("return",o(a));case 5:case"end":return t.stop()}}),e,this)}))),function(){return l.apply(this,arguments)})},{key:"POST",value:(c=e(t().mark((function e(){var r,a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n.isProd||!this.mockUrl||!this.mockUrl.length){t.next=2;break}return t.abrupt("return",this.getMockData());case 2:return r=this._getUrl(),a={url:r,method:"POST",header:this.headersDict,data:this.dataDict},t.abrupt("return",o(a));case 5:case"end":return t.stop()}}),e,this)}))),function(){return c.apply(this,arguments)})}]),i}();module.exports={FlightNetwork:function(t){return new c(t)},request:o};
},{isPage:false,isComponent:false,currentFile:'flight/common/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/common/request/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=t(require("../../utils/request")),a=t(require("../utm-tags")),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1});a.default.init();var n=getApp(),o=0;module.exports=function(t){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},s=r.showCodeError,u=void 0===s||s,d=r.extractData,l=void 0===d||d,g=r.method,f=void 0===g?"GET":g,m=r.isStream,c=void 0===m||m,p=r.showLoading,v=void 0===p||p,h=r.loadingText,T=void 0===h?null:h,b=r.ignoreBusinessError,q=void 0!==b&&b,w=r.dataType,j=void 0===w?"application/json":w,x=r.timeout,D=void 0===x?null:x,E=r.duration,k=void 0===E?null:E,y=f.toUpperCase(),I="flight."+t;a.default.initToken(),a.default._initUuid();var O=function(t){if(parseInt(t.status)!==parseInt(o)&&!q&&u&&(t.message||t.msg)){var e={title:t.message||t.msg};e.title.length>7&&(e=Object.assign(e,{icon:"none"})),i.showToast(e)}return l?t.data:t};if("GET"===y){var C={token:n.globalData.token,userid:n.globalData.userId};return r.data=r.data||{},r.data=Object.assign({},C,a.default.getTags(),r.data),new Promise((function(t,a){e.default.loading(v,T,k).timeout(D).stream(c).get(I,r.data).then((function(e){t(O(e))}),(function(t){a(t)}))}))}return new Promise((function(t,i){e.default.loading(v,T,k).timeout(D).stream(c).post(I,r.data,{},Object.assign({},a.default.getTags(),r.query||{}),j).then((function(e){t(O(e))})).catch((function(t){i(t)}))}))};
},{isPage:false,isComponent:false,currentFile:'flight/common/request/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/common/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof"),n=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1}),t=require("../../npm/@mtfe/wx-rc-finger/dist/finger.js"),r=getApp();module.exports={stringify:function(n){try{return n&&Object.keys(n)&&Object.keys(n).length?Object.keys(n).map((function(t){var r=n[t];return null==r?"":("object"==e(r)&&Object.keys(r)&&Object.keys(r).length&&(r=JSON.stringify(r)),"".concat(t,"=").concat(encodeURIComponent(r)))})).join("&"):""}catch(e){return""}},getRiskParams:function(){var e=r.globalData,n=e.userId,i=e.uuid,o=e.appid,c=e.openId,s=e.token;return new Promise((function(e){t.g((function(t){var r={platform:13,userId:n,token:s,uuId:i,wxRiskLevel:JSON.stringify({appid:o,openid:c,mchid:1399386702}),fingerprint:t};e(r)}))}))},getUserInfo:function(){return new Promise((function(e,t){n.getUserInfo({success:function(n){e(n.userInfo)},fail:function(e){t(e)}})}))},isIphoneX:function(){try{var e=n.getSystemInfoSync();return/iPhone X|iPhone 11|iPhone 12/i.test(e.model)}catch(e){return console.error(e),!1}}};
},{isPage:false,isComponent:false,currentFile:'flight/common/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/common/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof"),e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1}),r={validatePhone:function(t){var e=t.trim();return(e=e.replace(/[^\d]/g,""))?e.length<11?"手机号不足11位":this.isDigit(e,"phone")?e.startsWith("1")?"":"请输入正确的手机号":"请输入正确的手机号1":"请输入手机号码"},isDigit:function(t){if(!t)return!1;for(var e=0,r=new RegExp("^[0-9]*$"),n=0;n<t.length;n+=1)r.test(t.charAt(n))&&(e+=1);return e===t.length},getDateString:function(t){return t.getFullYear()+"-"+(parseInt(t.getMonth()+1,10)>9?t.getMonth()+1:"0"+(t.getMonth()+1))+"-"+(parseInt(t.getDate(),10)>9?t.getDate():"0"+t.getDate())},identityCodeValid:function(t){var e=t,r=!0;if(e&&/(^\d{15}$)|(^\d{17}([0-9]|X)$)/i.test(e))if({11:"北京",12:"天津",13:"河北",14:"山西",15:"内蒙古",21:"辽宁",22:"吉林",23:"黑龙江 ",31:"上海",32:"江苏",33:"浙江",34:"安徽",35:"福建",36:"江西",37:"山东",41:"河南",42:"湖北 ",43:"湖南",44:"广东",45:"广西",46:"海南",50:"重庆",51:"四川",52:"贵州",53:"云南",54:"西藏 ",61:"陕西",62:"甘肃",63:"青海",64:"宁夏",65:"新疆",71:"台湾",81:"香港",82:"澳门",91:"国外 "}[e.substr(0,2)])if(/^(18|19|20)\d{2}$/.test(e.substr(6,4)))if(/^(0[1-9]|1[0-2])((0[1-9])|((1|2)[0-9])|30|31)$/.test(e.substr(10,4))){if(18===e.length){e=e.split("");for(var n=[7,9,10,5,8,4,2,1,6,3,7,9,10,5,8,4,2],a=0,i=0;i<17;i++)a+=e[i]*n[i];[1,0,"X",9,8,7,6,5,4,3,2][a%11].toString()!==e[17]&&(r=!1)}}else r=!1;else r=!1;else r=!1;else r=!1;return r},test:function(t,e){return"personId"===e?r.identityCodeValid(t):{personId:"",phone:/^0?(13|15|17|18|14)[0-9]{9}$/,chinese:/^[a-zA-Z\u4E00-\u9FA5][a-zA-Z\u4E00-\u9FA5.·\s]{0,28}[a-zA-Z\u4E00-\u9FA5]$/,email:/^(\w)+(\.\w+)*@(\w)+((\.\w+)+)$/,password:/((?=.*[0-9])(?=.*[A-z]))|((?=.*[A-z])(?=.*[^A-z0-9]))|((?=.*[0-9])(?=.*[^A-z0-9]))^.{6,20}$/,english:/^[a-zA-Z]+$/,hasChinese:/[\u4E00-\u9FA5]+/g,number:/^[0-9]+$/}[e].test(t)},getDateFromString:function(t){var e=new Date(t.substring(0,10)),r=t.substring(11,13),n=t.substring(14,16),a=t.substring(17,19);return r?e.setHours(r):e.setHours(0),n&&e.setMinutes(n),a&&e.setSeconds(a),e},addDate:function(t,e){var r=new Date(t);return r.setDate(r.getDate()+e),r.getFullYear()+"-"+(r.getMonth()+1<10?"0"+(r.getMonth()+1):r.getMonth()+1)+"-"+(r.getDate()<10?"0"+r.getDate():r.getDate())},getWeekDay:function(t){var e=t.getDay();return"周"+"日一二三四五六".charAt(e)},getDayDiff:function(t,e){for(var r=new Date(t.getFullYear(),t.getMonth(),t.getDate()),n=new Date(e.getFullYear(),e.getMonth(),e.getDate()),a=0;r<n;)r=new Date(t.getFullYear(),t.getMonth(),t.getDate()+ ++a);return a},formatTime:function(e){var r,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"yyyy-MM-dd",a=n;if(!e)return"";if("object"!==t(e)){var i=parseInt(e);10===i.toString().length&&(i*=1e3),r=new Date(i)}else r=e;var s={"M+":r.getMonth()+1,"d+":r.getDate(),"h+":r.getHours(),"m+":r.getMinutes(),"s+":r.getSeconds(),"q+":Math.floor((r.getMonth()+3)/3),S:r.getMilliseconds(),w:"日一二三四五六"[r.getDay()]};for(var g in/(y+)/.test(a)&&(a=a.replace(RegExp.$1,String(r.getFullYear()).substr(4-RegExp.$1.length))),s)new RegExp("("+g+")").test(a)&&(a=a.replace(RegExp.$1,1===RegExp.$1.length?s[g]:("00"+String(s[g])).substr(String(s[g]).length)));return a},dateCustomFormat:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"MM月dd日",r=new Date,n=r.getFullYear(),a=r.getMonth(),i=r.getDate(),s=new Date(n,a,i+1),g=new Date(n,a,i+2),o=this.formatTime(r,"yyyy-MM-dd"),u=t;if(!t||t<o){var l=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);u=this.formatTime(l,"yyyy-MM-dd")}var h=u,d=new Date(u),y=this.formatTime(d,e);return{day:y,customTip:h===this.formatTime(r,"yyyy-MM-dd")?"今天":h===this.formatTime(s,"yyyy-MM-dd")?"明天":h===this.formatTime(g,"yyyy-MM-dd")?"后天":" 周"+"日一二三四五六"[d.getDay()],customDay:u}},safeSetStorageSync:function(t,r){try{e.setStorageSync(t,r)}catch(t){console.info(t)}},dateFormat:function(t){var e="",r="",n="";try{var a=t.split("-");a&&(e=a[0]||"",r=a[1]||"",n=a[2]||"")}catch(t){}return{year:e,month:r,day:n}}};module.exports=r;
},{isPage:false,isComponent:false,currentFile:'flight/common/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/common/utm-tags.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=t(require("./utils")),i=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1});function o(){this.storageKey="/flight/utm-tags",this.tags=i.getStorageSync(this.storageKey)||{}}o.prototype.getTag=function(t){return this.tags[t]},o.prototype.setTag=function(t,i){this.tags[t]=i,e.default.safeSetStorageSync(this.storageKey,this.tags)},o.prototype.getTags=function(){return this.tags},o.prototype.setTags=function(t){for(var i in t)t.hasOwnProperty(i)&&(this.tags[i]=t[i]);e.default.safeSetStorageSync(this.storageKey,this.tags)},o.prototype._initUuid=function(){var t=getApp().globalData.uuid,e=void 0===t?"":t;this.setTag("uuid",e)},o.prototype.initToken=function(){var t=getApp().globalData;t&&t.token&&this.setTag("token",t.token)},o.prototype.init=function(){this._initUuid(),this.setTag("src","kxmb_wx");var t=i.getSystemInfoSync(),e="devtools"===t.platform?"android":t.platform||"h5",o={ios:"kxmb_wx_ios",android:"kxmb_wx_android",h5:"kxmb_wx_h5"}[e];this.setTag("fromid",o),this.setTag("client",e),this.setTag("clientSource","kxmb_wx")};exports.default=new o;
},{isPage:false,isComponent:false,currentFile:'flight/common/utm-tags.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/config/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var c=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=c(require("../common/utm-tags"));t.default.init();var a=t.default.getTag("client"),e=t.default.getTag("src");exports.default={tipIconCity:{pro:"/getTipIconCity/".concat(a,"/").concat("4","/").concat(e,"/"),dev:"/getTipIconCity/".concat(a,"/").concat("4","/").concat(e,"/"),mock:"tipIconCity",attach:{}},orderList:{pro:"/newgetorderlist/".concat(a,"/").concat("4","/").concat(e,"/"),dev:"/newgetorderlist/".concat(a,"/").concat("4","/").concat(e,"/"),attach:{}},passengeroperation:{pro:"/passengeroperation/".concat(a,"/").concat("4","/").concat(e,"/"),dev:"/passengeroperation/".concat(a,"/").concat("4","/").concat(e,"/"),mock:"passengeroperation"},addGuardian:{pro:"/booking/guardian/".concat(a,"/").concat("4","/").concat(e,"/"),dev:"/booking/guardian/".concat(a,"/").concat("4","/").concat(e,"/"),mock:"addGuardian"},orderDetail:{pro:"/orderdetail/".concat(a,"/").concat("4","/").concat(e,"/"),dev:"/orderdetail/".concat(a,"/").concat("4","/").concat(e,"/"),attach:{}},getCitys:{pro:"https://iflight.meituan.com/inter/domesticCity/all?version_name=${version_name}",dev:"https://iflight.meituan.com/inter/domesticCity/all?version_name=${version_name}",attach:{}},getPayparams:{pro:"/getpayparams/".concat(a,"/").concat("4","/").concat(e,"/"),dev:"/getpayparams/".concat(a,"/").concat("4","/").concat(e,"/"),attach:{}},suggestCitys:{pro:"https://iflight.meituan.com/inter/city/suggestion",dev:"https://iflight.meituan.com/inter/city/suggestion",attach:{}},list:{pro:"/OnewayFlightList/".concat(a,"/").concat("4","/").concat(e,"/"),dev:"/OnewayFlightList/".concat(a,"/").concat("4","/").concat(e,"/"),attach:{}},calendarPrice:{pro:"/getLowPriceCalendar/".concat(a,"/").concat("4","/mt%7Cm%7Cm/"),dev:"/getLowPriceCalendar/".concat(a,"/").concat("4","/mt%7Cm%7Cm/"),attach:{}},otaList:{pro:"/getOwOtaList/".concat(a,"/").concat("4","/").concat(e,"/"),dev:"/getOwOtaList/".concat(a,"/").concat("4","/").concat(e,"/"),attach:{}},otaDetail:{pro:"/newotadetail/".concat(a,"/").concat("4","/").concat(e,"/"),dev:"/newotadetail/".concat(a,"/").concat("4","/").concat(e,"/"),attach:{}},cancelFlightOrder:{pro:"/cancelFlightOrder/".concat(a,"/").concat("4","/").concat(e,"/"),dev:"/cancelFlightOrder/".concat(a,"/").concat("4","/").concat(e,"/"),attach:{}},getWxOpenID:{pro:"https://api.weixin.qq.com/sns/jscode2session/",dev:"https://api.weixin.qq.com/sns/jscode2session/"},getPassengerList:{pro:"/getpassengerlist/".concat(a,"/").concat("4","/").concat(e,"/"),dev:"/getpassengerlist/".concat(a,"/").concat("4","/").concat(e,"/")},checkFlightPrice:{pro:"/flightpricecheck/".concat(a,"/").concat("4","/kxmb_wx/"),dev:"/flightpricecheck/".concat(a,"/").concat("4","/kxmb_wx/")},checkOrderPrice:{pro:"/orderpricecheck/".concat(a,"/").concat("4","/").concat(e,"/"),dev:"/orderpricecheck/".concat(a,"/").concat("4","/").concat(e,"/"),mock:"checkOrderPrice"}};
},{isPage:false,isComponent:false,currentFile:'flight/config/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/config/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../npm/@mtfe/mt-weapp-event/lib/index.js")),t=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1}),o=getApp(),n={production:{SpringRudeUrl:"https://i.meituan.com/awp/hfe/block/e82f2537c9c6f688670e/138566/index.html",SpringHomeUrl:"https://i.meituan.com/awp/hfe/block/69456d93f039d2e75975/113594/index.html"},staging:{SpringRudeUrl:"https://i.meituan.com/awp/hfe/block/e82f2537c9c6f688670e/138566/index.html",SpringHomeUrl:"https://i.meituan.com/awp/hfe/block/69456d93f039d2e75975/113594/index.html"},test:{SpringRudeUrl:"https://i.meituan.com/awp/hfe/block/e82f2537c9c6f688670e/138566/index.html",SpringHomeUrl:"https://i.meituan.com/awp/hfe/block/69456d93f039d2e75975/113594/index.html"}},i="release",r="production";try{i=__wxConfig.envVersion}catch(e){}if("develop"==i){var p=t.getStorageSync("$apiPoxyInfo$");console.log("apiPoxyInfo====>",p),r="production"!==(r=p&&p.env||"production")&&"staging"!==r&&"test"!==r?"production":r,e.default.on("apiEnvChanged",(function(e){console.log("api change env to ",e),o.logout(),r="production"!==e&&"staging"!==e&&"test"!==e?r:e,console.log("runtimeEnv is ",r)}))}function c(){return"develop"!=i?"production":(console.log("env is ",r),r)}console.log("init runtimeEnv is ",r);var l={get config(){return"develop"!=i?n.production:n[r]?(console.log("config===>",n[r]),n[r]):n.production},get env(){return c()},get isProd(){return"production"===c()}};module.exports=l;
},{isPage:false,isComponent:false,currentFile:'flight/config/config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/config/env.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;exports.default={base:["https://api-flight.meituan.com","https://apiall.hotel.test.sankuai.com","https://iflight.meituan.com","https://mt-api.kuxun.cn"],forworad:""};
},{isPage:false,isComponent:false,currentFile:'flight/config/env.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/activity-diseaseInsurance/lxstat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../npm/@analytics/wechat-sdk/lib/index.js"));
},{isPage:false,isComponent:false,currentFile:'flight/pages/activity-diseaseInsurance/lxstat.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/activity-help/lxstat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var c=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../npm/@analytics/wechat-sdk/lib/index.js"));module.exports={helpPV:function(){c.default.pageView("c_traffic_3jgwnf6z",null,{category:"traffic"})},helpShare:function(){c.default.moduleClick("b_traffic_4u0c0ly0_mc",null,{category:"traffic",cid:"c_traffic_3jgwnf6z"})},helpClick:function(){c.default.moduleClick("b_traffic_jdwscbhn_mc",null,{category:"traffic",cid:"c_traffic_3jgwnf6z"})},modalBtnClick:function(f){c.default.moduleClick("b_traffic_38cxxrtg_mc",{button_name:f},{category:"traffic",cid:"c_traffic_3jgwnf6z"})},modalShowMV:function(f){c.default.moduleView("b_traffic_8bx7fbt3_mv",{type:f},{category:"traffic",cid:"c_traffic_3jgwnf6z"})},modalCloseMC:function(){c.default.moduleClick("b_traffic_thdql54g_mc",null,{category:"traffic",cid:"c_traffic_3jgwnf6z"})}};
},{isPage:false,isComponent:false,currentFile:'flight/pages/activity-help/lxstat.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/list/list-filter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var r=e(require("./list-sort")),t={sort:function(e){var t=e.flightList||[],i=e.screen;return i.isStart&&t.sort(r.default.orderByStartTime),i.isPrice&&t.sort(r.default.orderByPrice),t}};exports.default=t;
},{isPage:false,isComponent:false,currentFile:'flight/pages/list/list-filter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/list/list-sort.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=function(e,r){return e.departtime&&r.departtime?"--:--"===e.departtime&&"--:--"!==r.departtime?1:"--:--"!==e.departtime&&"--:--"===r.departtime||e.departtime<r.departtime?-1:e.departtime>r.departtime?1:function(e,r){return e.originIndex<=r.originIndex?-1:1}(e,r):!e.departtime&&r.departtime?1:-1};exports.default={orderByStartTime:e,orderByPrice:function(r,t){return 0!==parseInt(r.price)&&0!==parseInt(t.price)&&r.price<t.price?-1:0!==parseInt(r.price)&&0!==parseInt(t.price)&&r.price>t.price?1:e(r,t)}};
},{isPage:false,isComponent:false,currentFile:'flight/pages/list/list-sort.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/list/lxstat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),i="flightlist_domesticflight",e={pv:function(){t.default.pageView(i,null,{category:"traffic"})},pd:function(){t.default.pageDisappear(i,null,{category:"traffic"})},flightCellClick:function(){t.default.moduleClick("b_urnz8fas",null,{category:"traffic",cid:i})},dateClick:function(){t.default.moduleClick("b_traffic_a6nxaz5y_mc",null,{category:"traffic",cid:i})},sortPriceClick:function(){t.default.moduleClick("b_pOs62",{sort_type:"由低到高"},{category:"traffic",cid:i})},sortTimeClick:function(){t.default.moduleClick("b_J0Lmu",{sort_type:"由早到晚"},{category:"traffic",cid:i})},shareClick:function(){t.default.moduleClick("b_traffic_5e7ne6ly_mc",null,{category:"traffic",cid:i})},flightStatusView:function(e){t.default.moduleView("b_traffic_igjl5tba_mv",{status:e},{category:"traffic",cid:i})}};module.exports=e;
},{isPage:false,isComponent:false,currentFile:'flight/pages/list/lxstat.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/list/switch-date.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=t(require("../../common/utils")),a=t(require("./lxstat")),r=t(require("../../utils/service/storage")),i=t(require("../../utils/throttle")),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1});exports.default={initCurrentCalendar:function(t){var a=this;t.isDisablePre=function(t){var a=e.default.formatTime(new Date);return t.startDate.customDay<=a}(t),t.isDisableNext=function(t){var a=e.default.formatTime(new Date((new Date).getTime()+314496e5));return t.startDate.customDay>=a}(t,this.data.originDate),this.setData({currentDate:t,flightList:[]},(function(){a.getList()}))},throttlePreviewHandler:(0,i.default)((function(){this.data.currentDate.isDisablePre||this.data.isLoaded||this.dateChange(-1)}),1e3),throttleNextHandler:(0,i.default)((function(){this.data.currentDate.isDisableNext||this.data.isLoaded||this.dateChange(1)}),1e3),selectDateHanler:function(){a.default.dateClick();var t=this.data.currentDate.startDate.customDay,e=this.data.departCode,r=this.data.arriveCode;n.navigateTo({url:"../../platform/calendar/calendar?channel=flight&range=365&date=".concat(t,"&depart=").concat(e,"&arrive=").concat(r)})},dateChange:function(t){var a=this.data.currentDate,i=e.default.getDateFromString(a.startDate.customDay);i=e.default.formatTime(new Date(i.getFullYear(),i.getMonth(),i.getDate()+t)),a.startDate=e.default.dateCustomFormat(i,"MM.dd"),r.default.set("date.flight",{chosenStart:{date:new Date(a.startDate.customDay).getTime(),dateStr:a.startDate.customDay}}),this.initCurrentCalendar(a)}};
},{isPage:false,isComponent:false,currentFile:'flight/pages/list/switch-date.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/order-detail/lxstat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),i="orderdetail_domesticflight",t={pv:function(){e.default.pageView(i,null,{category:"traffic"})},pd:function(){e.default.pageDisappear(i,null,{category:"traffic"})},priceDetailClick:function(){e.default.moduleClick("b_traffic_1f8fjdxh_mc",null,{category:"traffic",cid:i})},refundInfoClick:function(){e.default.moduleClick("b_traffic_ek5x62ju_mc",null,{category:"traffic",cid:i})},shareClick:function(){e.default.moduleClick("b_traffic_5e7ne6ly_mc",null,{category:"traffic",cid:i})}};module.exports=t;
},{isPage:false,isComponent:false,currentFile:'flight/pages/order-detail/lxstat.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/order-detail/utils/dateFormat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={weekFormat:function(e,t){var r=e;if(!r)return"";var a="";try{var g=r.replace(/-/g,"/"),n=new Date(g),c=t;/(e+)/.test(c)&&(a=c=c.replace(RegExp.$1,(RegExp.$1.length>1?RegExp.$1.length>2?"星期":"周":"")+{0:"日",1:"一",2:"二",3:"三",4:"四",5:"五",6:"六"}[String(n.getDay())]))}catch(e){}return a}};
},{isPage:false,isComponent:false,currentFile:'flight/pages/order-detail/utils/dateFormat.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/order-form/lxstat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),c="traffic",l="submitorder_domesticflight",i={pv:function(){e.default.pageView(l,null,{category:c})},pd:function(){e.default.pageDisappear(l,null,{category:c})},loadErrorView:function(i){e.default.moduleView("b_traffic_awhf165o_mv",{error_cause:i},{category:c,cid:l})},flightInfoClick:function(){e.default.moduleClick("b_traffic_ezt5a5ld_mc",null,{category:c,cid:l})},refundInfoClick:function(){e.default.moduleClick("b_traffic_1f635ezg_mc",null,{category:c,cid:l})},submitClick:function(){e.default.moduleClick("b_zLVhG",null,{category:c,cid:l})},psgListView:function(){e.default.moduleView("b_traffic_f4gtepib_mv",null,{category:c,cid:l})},selectPsgClick:function(){e.default.moduleClick("b_traffic_1d7fej6u_mc",null,{category:c,cid:l})},unselectPsgClick:function(){e.default.moduleClick("b_traffic_nylfqvxb_mc",null,{category:c,cid:l})},editPsgClick:function(){e.default.moduleClick("b_traffic_fvd0jgmu_mc",null,{category:c,cid:l})},addPsgClick:function(){e.default.moduleClick("b_traffic_pvpm35my_mc",null,{category:c,cid:l})},deletePsgClick:function(){e.default.moduleClick("b_dx1dzsdc",null,{category:c,cid:l})},unselectInsuranceClick:function(i){e.default.moduleClick("b_knvigfmi",{name:i},{category:c,cid:l})},selectInsuranceClick:function(i){e.default.moduleClick("b_tgr3su7v",{name:i},{category:c,cid:l})},delayInsuranceClick:function(i){e.default.moduleClick("b_Hr9Qc",{name:i},{category:c,cid:l})},accidentInsuranceClick:function(i){e.default.moduleClick("b_1gzRQ",{name:i},{category:c,cid:l})},editPhoneClick:function(){e.default.moduleClick("b_traffic_8iho18sh_mc",null,{category:c,cid:l})},priceDetailClick:function(i){e.default.moduleClick("b_9hiAS",{name:i},{category:c,cid:l})},refundInfoPV:function(){e.default.pageView("c_traffic_bw6vti35",null,{category:c})},refundInfoPD:function(){e.default.pageDisappear("c_traffic_bw6vti35",null,{category:c})},shareClick:function(){e.default.moduleClick("b_traffic_5e7ne6ly_mc",null,{category:c,cid:l})},order:function(i){i&&e.default.order("b_TTz83",i,null,{category:c,cid:l})}};module.exports=i;
},{isPage:false,isComponent:false,currentFile:'flight/pages/order-form/lxstat.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/order-form/utils/calculate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,r=e(require("./price-help")),t=e(require("./constant"));module.exports={getDiscount:function(e,t){var u=t.passengerList,i=0;return e&&e.forEach((function(e){if(e.selected){var t=r.default.getPassengerNumCanUseAcitivity(u,e);i+=e.discount*t}})),i},groupByType:function(e){var r=[],u=[];return e.filter((function(e){return e.groupType!==t.default.GroupType.Voucher||(r.push(e),!1)})).filter((function(e){return e.groupType!==t.default.GroupType.Discount||(u.push(e),!1)})),{voucherList:r,discountList:u}}};
},{isPage:false,isComponent:false,currentFile:'flight/pages/order-form/utils/calculate.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/order-form/utils/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={ACTIVITY_TYPE:{PLATFORM:0,PANDORA:1,CARRIER:2,OLD_COUPON:-1,FAKE_COUPON:-2,RIGHTS:7},GroupType:{Voucher:1,Discount:2,Rights:3},NewDiscountType:{ByOrder:1,ByAllPassengers:2,BySpecialPassengers:3},VOUCH_CANNOT_USE_REASON_TIPS:{NEED_INSURACE:"请配合航意险搭配使用",PASSENGER_MIN:"该优惠券有最小乘机人数限制:",PASSENGER_MAX:"该优惠券有最大乘机人数限制:",SUPPORT_CHILD:"该优惠券不能用于购买儿童票",SUPPORT_BABY:"该优惠券不能用于购买婴儿票",CANNOT_JOINLY_USE:"优惠券不能叠加使用",PRICE_LIMIT_PRE:"该优惠券满",PRICE_LIMIT_SUFFIX:"元可用",PASSENGER_AGE_LIMIT_TIP:"所选乘机人年龄不符合规则",MUST_CHILD:"该优惠券必须包含儿童",MUST_BABY:"该优惠券必须包含婴儿",COUPON_IDCARD_VERIFIED:"乘机人与领券人实名信息不一致",COUPON_EGNLISH_NAME_LIMIT:"乘机人与领券人英文名字不一致"},CAN_USE_JOINTLY_RULE:{EXCLUDE:"-1",ALL:"0",PLATFORM:"1",PANDORA:"2",CARRIER:"3",MILEAGE:"4"},VOUCH_CHECK_ERROR:{INSURANCE:0,PASSENGER_MIN:1,PASSENGER_MAX:2,SUPPORT_CHILD:3,SUPPORT_BABY:4,XPRODUCT_RULES:5,CANNOT_JOINLY_USE:6,PRICE_LIMIT:7,DISABLE:8,PASSENGER_AGE_MIN:9,PASSENGER_AGE_MAX:10,MUST_CHILD:11,MUST_BABY:12,COUPON_IDCARD_VERIFIED:13,COUPON_EGNLISH_NAME_LIMIT:14},PassengerType:{FTKAdultPassenger:"0",FTKChildPassenger:"1",FTKBabyPassenger:"2",FTKIllegalityPassenger:"-1"},FTKFlightTripProductType:{FTKFlightProductTypePackRoundTrip:0,FTKFlightProductTypeRoundTripTogether:1,FTKFlightProductTypeRoundTripSlf:2,FTKFlightProductTypeSingleTransfer:3,FTKFlightProductTypeSingleTrip:4,FTKFlightProductTypeSingleTransferNew:5},DefaultSelectType:{Selected:1,NotSelected:2}};
},{isPage:false,isComponent:false,currentFile:'flight/pages/order-form/utils/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/order-form/utils/price-help.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../@babel/runtime/helpers/Arrayincludes");var t=e(require("./constant")),r=t.default.NewDiscountType;t.default.VOUCH_CANNOT_USE_REASON_TIPS,t.default.DefaultSelectType,t.default.VOUCH_CHECK_ERROR,t.default.CAN_USE_JOINTLY_RULE,t.default.PassengerType;function n(e,t){var n=0;if(!t||!e||0===e.length)return n;var u=t.restrictInfo&&t.restrictInfo.passengerGranularity;return t.discountType===r.BySpecialPassengers?n=u&&0!==u.length?e&&e.length&&e.reduce((function(e,t){return e+(u.includes(Number(t.type))?1:0)}),0)||0:e.length:t.discountType===r.ByAllPassengers?n=e.length:t.discountType===r.ByOrder&&(n=e.length?1:0),n}module.exports={getPassengerNumCanUseAcitivity:n,getTotalPriceForVouchLimit:function(e,t){var r=t.passengerList,u=(t.insuranceList,t.amount),i=e.fakeActivity&&e.fakeActivity.filter((function(e){return e.selected}))||[];return u-(i&&i.reduce((function(e,t){return e+t.discount*n(r,t)}),0)||0)}};
},{isPage:false,isComponent:false,currentFile:'flight/pages/order-form/utils/price-help.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/order-form/utils/select-voucher.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../@babel/runtime/helpers/regeneratorRuntime");require("../../../../@babel/runtime/helpers/Objectvalues");var r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=t(require("./price-help")),i=t(require("./constant")),u=i.default.ACTIVITY_TYPE,s=i.default.NewDiscountType,c=i.default.VOUCH_CANNOT_USE_REASON_TIPS,o=(i.default.DefaultSelectType,i.default.VOUCH_CHECK_ERROR),a=i.default.CAN_USE_JOINTLY_RULE,f=i.default.PassengerType,I=function(t){return{carrierActivity:t.filter((function(t){return t.activityType===u.CARRIER})),platformActivity:t.filter((function(t){return t.activityType===u.PLATFORM})),fakeActivity:t.filter((function(t){return t.activityType===u.FAKE_COUPON})),rightsActivity:t.filter((function(t){return t.activityType===u.RIGHTS}))}};function l(){return(l=r(e().mark((function t(r,n){var i,s,c,o,a,f,l,p,A,E,m,h;return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=I(r),s=d(i),c=s.isSelectedVoucherExist,o=s.isSelectedActivityExist,a=s.isSelectedCarrierActivityExist,f=s.isSelectedPlaformActivityExist,c||o||a||f){t.next=17;break}if(l=g(i,n),p=l.curMaxCarierActivityModel,A=l.curMaxPlatformActivityModel,E=v([p,A])){t.next=7;break}return t.abrupt("return",r);case 7:if(E.type!==u.OLD_COUPON){t.next=9;break}return t.abrupt("return",r.map((function(t){return C(t,E.card)&&(t.selected=!0),t})));case 9:if(E.type!==u.CARRIER){t.next=13;break}return-1!==(m=r.findIndex((function(t){return t.discount===E.value&&L(t,n,i)})))&&(r[m].selected=!0),t.abrupt("return",r);case 13:if(E.type!==u.PLATFORM){t.next=17;break}return-1!==(h=r.findIndex((function(t){return t.discount===E.value&&L(t,n,i)})))&&(r[h].selected=!0),t.abrupt("return",r);case 17:return t.abrupt("return",r);case 18:case"end":return t.stop()}}),t)})))).apply(this,arguments)}function p(t,e){return t.filter((function(t){return A(t.discountType,0,t.activityType)})).filter((function(t){return n.default.getPassengerNumCanUseAcitivity(e,t)>0})).map((function(t){var r=n.default.getPassengerNumCanUseAcitivity(e,t);return{title:t.orderShow,discount:t.discount,count:t.discountType===s.ByAllPassengers||t.discountType===s.BySpecialPassengers?"".concat(r,"人"):"1单"}}))}var A=function(t,e,r){return 0===e||(t===s.ByAllPassengers||t===s.BySpecialPassengers)&&r!==u.CARRIER};function E(t,e,r){return t&&t[e]?t[e]:r}var v=function(t){return t&&t.reduce((function(t,e){return e.value>=t.value?e:t}),{value:0})},d=function(t){var e=!1;t.platformActivity.some((function(t){return t.selected}))&&(e=!0);var r=!1;t.carrierActivity.some((function(t){return t.selected}))&&(r=!0);var n=!1;t.platformActivity.some((function(t){return t.selected}))&&(n=!0);var i=!1;return t.rightsActivity.some((function(t){return t.selected}))&&(i=!0),{isSelectedVoucherExist:e,isSelectedActivityExist:!1,isSelectedCarrierActivityExist:r,isSelectedPlaformActivityExist:n,isSelectedRightsActivityExist:i}},g=function(t,e){var r=m(t.carrierActivity,e,t),n=m(t.platformActivity,e,t);return{curMaxCarierActivityModel:{card:r,type:u.CARRIER,value:r&&r.discount||0},curMaxPlatformActivityModel:{card:n,type:u.PLATFORM,value:n&&n.discount||0}}},m=function(t,e,r){if(!t||!t.length)return null;var n=null,i=0;return t.forEach((function(t){t.discount>i&&L(t,e,r)&&(n=t,i=t.discount)})),n};function L(t,e,r){return h(t,e,r)}function h(t,e,r){return!!t&&0===y(t,e,r,u.PLATFORM).length}function y(t,e,r,i){var u=e.passengerList,s=e.insuranceList,c=(e.amount,e.flightDate),o=function(t){return Object.values(t).flat()}(r),a=R(o),f=n.default.getTotalPriceForVouchLimit(r,e);return P(c,t,u,a,s,f,i)}var R=function(t){var e=[];return t&&t.forEach((function(t){t.selected&&e.push(t)})),e},P=function(t,e,r,n,i,u,s){return T(e,s,{selectedPassengers:r,departDate:t,selectedNewActivityList:n,selectedInsuranceList:i,priceLimitCurrent:u})},T=function(t,e,r){if(!r||!t)return[];var n,i=[],s=r.selectedPassengers||[],c=r.departDate||0,I=r.selectedNewActivityList||[],l=r.selectedInsuranceList||[],p=r.priceLimitCurrent||0;return e!==u.CARRIER&&e!==u.PLATFORM&&e!==u.FAKE_COUPON||(function(t,e){if(t.restrictInfo&&(!e||e.length<t.restrictInfo.passengerLimitMin))return!1;return!0}(t,s)||i.push(o.PASSENGER_MIN),_(t,s)||i.push(o.PASSENGER_MAX),N(t,s)||i.push(o.SUPPORT_CHILD),function(t,e){if(t.restrictInfo&&!t.restrictInfo.supportBaby&&e&&e.some((function(t){return t.type===f.FTKBabyPassenger})))return!1;return!0}(t,s)||i.push(o.SUPPORT_BABY),function(t,e){if(t.restrictInfo&&e){var r=!1;if(e.forEach((function(t){t.type===f.FTKChildPassenger&&(r=!0)})),t.restrictInfo.PassengerType&&!r)return!1}return!0}(t,s)||i.push(o.MUST_CHILD),function(t,e){if(t.restrictInfo&&e){var r=!1;if(e.forEach((function(t){t.type===f.FTKBabyPassenger&&(r=!0)})),t.restrictInfo.mustContainBaby&&!r)return!1}return!0}(t,s)||i.push(o.MUST_BABY),function(t,e,r){if(t.restrictInfo&&t.restrictInfo.passengerAgeLimitMin&&t.restrictInfo.passengerAgeLimitMin>0&&e&&e.length>0){for(var n=t.restrictInfo&&"0"===t.restrictInfo.passengerAgeRule,i=!1,u=0;u<e.length;u++){var s=e[u],c=M(r,s.birthday);if(n){if(c<Number(t.restrictInfo.passengerAgeLimitMin))return!1;i=!0}else c>Number(t.restrictInfo.passengerAgeLimitMin)&&(i=!0)}return i}return!0}(t,s,c)||i.push(o.PASSENGER_AGE_MIN),function(t,e,r){if(t.restrictInfo&&t.restrictInfo.passengerAgeLimitMax&&t.restrictInfo.passengerAgeLimitMax>0&&e&&e.length>0){for(var n=t.restrictInfo&&"0"===t.restrictInfo.passengerAgeRule,i=!1,u=0;u<e.length;u++){var s=e[u],c=M(r,s.birthday);if(n){if(c>Number(t.restrictInfo.passengerAgeLimitMax))return!1;i=!0}else c<Number(t.restrictInfo.passengerAgeLimitMax)&&(i=!0)}return i}return!0}(t,s,c)||i.push(o.PASSENGER_AGE_MAX),function(t,e){var r=t&&t.restrictInfo&&t.restrictInfo.authPassengerCardIdLimit,n=t&&t.restrictInfo&&t.restrictInfo.authPassengerNameLimit,i=r,u=n,s=e||[],c=1===s.length,o=s.every((function(t){var e=!u||S(n,t.name),s=!i||S(r,t.cardnum);return e&&s}));return!(i||u)||c&&o}(t,s)||i.push(o.COUPON_IDCARD_VERIFIED),function(t,e){var r=t&&t.restrictInfo&&t.restrictInfo.passengerEnglishName;if(!(r&&r.length>0))return!0;if(!e||0===e.length)return!1;var n=!1;return(e||[]).forEach((function(t){r.indexOf(t.name)>-1&&(n=!0)})),n}(t,s)||i.push(o.COUPON_EGNLISH_NAME_LIMIT),function(t,e){var r=e,n=t&&t.restrictInfo&&t.restrictInfo.xproductRuleId,i=Array.isArray(n)?n:n?[n]:null;if(!i||0===i.length)return!0;return i.some((function(t){return r&&r.some((function(e){return(e.id||e.ruleId)===t}))}))}(t,l)||i.push(o.INSURANCE)),((n=t)&&n.restrictInfo&&n.restrictInfo.canUsedJointly||[]).some((function(t){return t===a.EXCLUDE}))||function(t,e,r){if(r===u.CARRIER||r===u.PLATFORM||r===u.FAKE_COUPON){var n=t.restrictInfo&&t.restrictInfo.canUsedJointly,i=!1;if(n&&Array.isArray(n)){var s=e.every((function(e){return!!C(t,e)||O(e.activityType,n)}));i=s}else c=e&&e.filter((function(e){return!C(t,e)})),i=!(c&&c.length>0);return i}return!0;var c}(t,I,e)&&function(t,e,r){var n=!1,i=!1;if(!e||!e.length)return i=!0;i=e.every((function(e){if(C(t,e))return!0;var n=e&&e.restrictInfo&&e.restrictInfo.canUsedJointly;return!!n&&O(r,n)})),n=i;return n}(t,I,e)||i.push(o.CANNOT_JOINLY_USE),function(t,e){if(!t||!t.restrictInfo||!t.restrictInfo.priceLimit)return!0;try{return Number(t.restrictInfo.priceLimit)<=e}catch(t){return!0}}(t,p)||i.push(o.PRICE_LIMIT),function(t){return!t||!t.disable}(t)||i.push(o.DISABLE),i};var _=function(t,e){return!(t.restrictInfo&&e&&e.length>t.restrictInfo.passengerLimitMax)},N=function(t,e){return!(t.restrictInfo&&!t.restrictInfo.supportChild&&e&&e.some((function(t){return t.type===f.FTKChildPassenger})))};function S(t,e){return String(t)===String(e)}function C(t,e){return"".concat(t.couponCode).concat(t.incentiveId)==="".concat(e.couponCode).concat(e.incentiveId)}function O(t,e){switch(t){case u.CARRIER:return e.some((function(t){return t===a.EXCLUDE||t===a.ALL||t===a.CARRIER}));case u.PLATFORM:return e.some((function(t){return t===a.EXCLUDE||t===a.ALL||t===a.PLATFORM}));case u.PANDORA:return e.some((function(t){return t===a.EXCLUDE||t===a.ALL||t===a.PANDORA}));case u.OLD_COUPON:return e.some((function(t){return t===a.EXCLUDE||t===a.ALL||t===a.PLATFORM}));case u.FAKE_COUPON:default:return!0}}function M(t,e){var r=new Date(t),n=new Date(e);if(r.getTime()<n.getTime())return 0;var i=r?r.getFullYear():-1,u=r?r.getMonth()+1:-1,s=r?r.getDate():-1,c=n?n.getFullYear():-1,o=n?n.getMonth()+1:-1,a=n?n.getDate():-1,f=i-c;return u<=o&&(u===o?s<a&&(f-=1):f-=1),f}module.exports={getDiscountDetail:function(t,e){var r=e.passengerList,n=I(t.filter((function(t){return t.selected})));return[].concat(p(n.carrierActivity,r)).concat(p(n.platformActivity,r)).concat(p(n.fakeActivity,r))},getMaxCanUsedCount:function(t,e){var r=I(t);return t.filter((function(t){return h(t,e,r)})).length},parseActivityList:I,updateSelectVoucherAndActivity:function(t,e){return l.apply(this,arguments)},getAllVouchesCheckRuleReasonListByItemAndState:y,setReasonList:function(t,e){var r=[];if(!t)return[];if(t.some((function(t){return t===o.CANNOT_JOINLY_USE}))&&r.push(c.CANNOT_JOINLY_USE),t.some((function(t){return t===o.INSURANCE}))){var n=e&&e.restrictInfo&&e.restrictInfo.xproductRuleIdTips||c.NEED_INSURACE;r.push(n)}if(t.some((function(t){return t===o.SUPPORT_BABY}))){var i=e&&e.restrictInfo&&e.restrictInfo.passengerTypeLimitTips||c.SUPPORT_BABY;r.push(i)}if(t.some((function(t){return t===o.SUPPORT_CHILD}))){var u=e&&e.restrictInfo&&e.restrictInfo.passengerTypeLimitTips||c.SUPPORT_CHILD;-1===r.indexOf(u)&&r.push(u)}if(t.some((function(t){return t===o.MUST_CHILD}))){var s=e&&e.restrictInfo&&e.restrictInfo.passengerTypeLimitTips||c.MUST_CHILD;-1===r.indexOf(s)&&r.push(s)}if(t.some((function(t){return t===o.MUST_BABY}))){var a=e&&e.restrictInfo&&e.restrictInfo.passengerTypeLimitTips||c.MUST_BABY;-1===r.indexOf(a)&&r.push(a)}if(t.some((function(t){return t===o.PASSENGER_MIN}))){var f=e&&e.restrictInfo&&e.restrictInfo.passengerNumLimitTips||"";if(f&&f.length>0)r.push(f);else{var I=e&&e.restrictInfo&&e.restrictInfo.passengerLimitMin||0,l="".concat(c.PASSENGER_MIN).concat(I);r.push(l)}}if(t.some((function(t){return t===o.PASSENGER_MAX}))){var p=e&&e.restrictInfo&&e.restrictInfo.passengerNumLimitTips||"";if(p&&p.length>0)-1===r.indexOf(p)&&r.push(p);else{var A=e&&e.restrictInfo&&e.restrictInfo.passengerLimitMax||0,v="".concat(c.PASSENGER_MAX).concat(A);r.push(v)}}if(t.some((function(t){return t===o.PASSENGER_AGE_MIN}))){var d=e&&e.restrictInfo&&e.restrictInfo.passengerAgeLimitTips||c.PASSENGER_AGE_LIMIT_TIP;r.push(d)}if(t.some((function(t){return t===o.PASSENGER_AGE_MAX}))){var g=e&&e.restrictInfo&&e.restrictInfo.passengerAgeLimitTips||c.PASSENGER_AGE_LIMIT_TIP;-1===r.indexOf(g)&&r.push(g)}if(t.some((function(t){return t===o.PRICE_LIMIT}))){var m=e&&e.restrictInfo&&e.restrictInfo.priceLimit||0,L="".concat(c.PRICE_LIMIT_PRE).concat(m).concat(c.PRICE_LIMIT_SUFFIX);r.push(L)}if(t.some((function(t){return t===o.COUPON_IDCARD_VERIFIED}))){var h=E(e,"restrictInfo.authPassengerLimitMsg",c.COUPON_IDCARD_VERIFIED);-1===r.indexOf(h)&&r.push(h)}if(t.some((function(t){return t===o.COUPON_EGNLISH_NAME_LIMIT}))){var y=E(e,"restrictInfo.passengerEnglishNameLimitTips",c.COUPON_EGNLISH_NAME_LIMIT);-1===r.indexOf(y)&&r.push(y)}return t.some((function(t){return t===o.DISABLE}))&&E(e,"disableTips",[]).forEach((function(t){-1===r.indexOf(t)&&r.push(t)})),r},newVouchesEqual:C};
},{isPage:false,isComponent:false,currentFile:'flight/pages/order-form/utils/select-voucher.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/order-form/widget/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("../../../common/util")),a=e(require("../lxstat")),i=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1});exports.default={onClickDesc:function(e){var a=e.target.dataset&&e.target.dataset.content?e.target.dataset.content.url:"";a&&a.indexOf(".html")>-1&&i.navigateTo({url:"/index/pages/h5/h5?".concat(t.default.stringify({noshare:1,weburl:a,f_openId:0,f_wxUserInfo:0,f_token:0}))})},openFlightDetail:function(){a.default.flightInfoClick(),this.setData({flightDetailVisible:!0})},closeFlightDetail:function(){this.setData({flightDetailVisible:!1})},openInsurance:function(e){var t=this.data,i=t.hasAai,n=t.hasFdi,r=e.target.dataset.type,s=[];switch(r){case"aai-info":a.default.accidentInsuranceClick();break;case"fdi-info":a.default.delayInsuranceClick()}i&&s.push("aai-info"),n&&s.push("fdi-info"),this.setData({tabList:s,currentIndex:s.indexOf(r)})},openTagInfo:function(e){a.default.refundInfoClick();var t=this.data,i=t.hasRrDesc,n=t.hasChildTicket,r=e.currentTarget.dataset.type,s=[];i&&s.push("refund-info"),n&&s.push("children-ticket-info"),s.length&&a.default.refundInfoPV(),this.setData({tabList:s,currentIndex:s.indexOf(r)})},openAgreedInfo:function(e){var t=this.data,a=t.hasAai,i=t.hasFdi,n=e.currentTarget.dataset.type,r=["buy-info"];i&&r.unshift("fdi-info"),a&&r.unshift("aai-info"),this.setData({tabList:r,currentIndex:r.indexOf(n)})},closeSwiperModal:function(){a.default.refundInfoPD(),this.setData({tabList:[],currentIndex:0})},toggleOrderDetail:function(){a.default.priceDetailClick();var e=this.data,t=e.checkedPassengerInfo,i=e.orderDetailVisible;t.amount&&this.setData({orderDetailVisible:!i})}};
},{isPage:false,isComponent:false,currentFile:'flight/pages/order-form/widget/modal.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/order-form/widget/passengerList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),a=e(require("../../../common/request/request")),s=e(require("../../../utils/qs")),n=e(require("../lxstat")),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1});exports.default={openPassengerList:function(){n.default.psgListView(),this.setData({passengerListVisible:!0}),this.getPassengerList()},closePassengerList:function(){this.setData({passengerListVisible:!1})},getPassengerList:function(){var e,s=this,n=s.data.passengerList,r=[],i=t(n);try{for(i.s();!(e=i.n()).done;){var d=e.value;d.checked&&r.push(String(d.sid))}}catch(e){i.e(e)}finally{i.f()}(0,a.default)("getPassengerList",{data:{page:0,pagesize:1e4,token:getApp().globalData.token,userId:getApp().globalData.userId,forwardFn:s.options.fn}}).then((function(e){var t=0,a=0,n=e.filter((function(e){return 0==e.cardtype||1==e.cardtype}));if(n&&n.length){var i=n.map((function(e){var s=-1!==r.indexOf(String(e.sid));return s&&(t++,0===Number(e.type)&&a++),Object.assign({},e,{checked:s})}));s.setData({passengerList:i,checkedPassengerInfo:{amount:t,adultNumber:a}})}else s.setData({passengerList:[],checkedPassengerInfo:{amount:t,adultNumber:a}})})).catch((function(){}))},checkPassenger:function(e){var t=this.data,a=t.passengerList,s=t.checkedPassengerInfo,r=s.amount,i=s.adultNumber,d=e.currentTarget.dataset.index,u=a[d].checked,l=0===Number(a[d].type);if(u?n.default.unselectPsgClick():n.default.selectPsgClick(),u)r--,i-=l?1:0;else{var o=this.validateWhenCheckPassenger(a[d]);if(o||!1===o)return this.showError(o),!1;r++,i+=l?1:0}return a[d].checked=!u,this.setData({passengerList:a,checkedPassengerInfo:{amount:r,adultNumber:i}}),this.appendCouponData("passengerList",a),this.addToAmount(),!0},addPassenger:function(){n.default.addPsgClick();var e={flightDate:this.data.flightDate.fullDate};r.navigateTo({url:"/flight/pages/passenger/index?operation=add&".concat(s.default.stringify(e))})},editPassenger:function(e){n.default.editPsgClick();var t=this.data.passengerList[e.currentTarget.dataset.index],a=t.sid,i=t.name,d=t.type,u=t.cardtype,l=t.cardnum,o=t.phonenum,c=t.sex,g=t.birthday,p=t.nationalName,f=t.nationality,h=t.cardExpired,m=t.surname,v=void 0===m?"":m,b=t.givenname,y={sid:a,name:i,type:d,cardtype:u,cardnum:l,phonenum:o,sex:c,birthday:g,givenname:void 0===b?"":b,surname:v,nationality:f,nationalName:p,cardExpired:h,flightDate:this.data.flightDate.fullDate,operation:"edit"};r.navigateTo({url:"/flight/pages/passenger/index?".concat(s.default.stringify(y))})}};
},{isPage:false,isComponent:false,currentFile:'flight/pages/order-form/widget/passengerList.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/order-form/widget/selectedPassengerList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("../lxstat"));exports.default={delSelectedPassenger:function(e){t.default.deletePsgClick();var r=e.currentTarget.dataset,s=r.index,a=r.type,n=this.data,u=n.passengerList,d=n.checkedPassengerInfo,i=this.data.currentPassengerIndex;if("swipe"===a)i=i===s?"":s,this.setData({currentPassengerIndex:i});else{u[s].checked=!1;var l=d.amount,c=d.adultNumber,o=0===Number(u[s].type);this.setData({passengerList:u,currentPassengerIndex:"",checkedPassengerInfo:{amount:l-1,adultNumber:c-(o?1:0)}}),this.addToAmount()}}};
},{isPage:false,isComponent:false,currentFile:'flight/pages/order-form/widget/selectedPassengerList.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/order-form/widget/validate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),t=require("../../passenger/validate"),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1});exports.default={validateWhenCheckPassenger:function(e){var t=this.data,a=t.flightDetail,i=t.hasChildTicket,n=t.checkedPassengerInfo,o=t.passengerTypeEnum,s=a.ota.rule.buyLimit,c=e.cardnum,l=e.type,u=n.amount,f=a.flight.ticket;return u>=f?(r.showModal({confirmColor:"#F2414C",showCancel:!1,confirmText:"知道了",content:"您所选的航班余票仅剩".concat(f,"张，只可添加").concat(f,"位乘机人")}),!1):u>=9?"最多添加9名乘机人":1!==Number(s)||c?l!=o.Child||i?l==o.Baby?"当前产品不支持婴儿票":l==o.Illegal?"出生不满14天的婴儿不能登机":"":"该航班舱位不支持购买儿童票":"该航班舱位只支持身份证购买"},validateBeforeSubmit:function(){var t=this.data,a=t.isAgreed,i=t.hasChildTicket,n=t.checkedPassengerInfo,o=t.flightDetail,s=n.amount,c=n.adultNumber,l=o.flight.ticket;if(!s)return"请至少添加一名乘机人";if(s>l)return r.showModal({confirmColor:"#F2414C",showCancel:!1,confirmText:"知道了",content:"您所选的航班余票仅剩".concat(l,"张，只可添加").concat(l,"位乘机人")}),!1;if(!a)return"请确认已阅读并同意保险和购票须知服务条款";if(i&&s-c>2*c)return"抱歉，儿童必须在成人陪同下登机，一名成人最多携带两名儿童乘客登机";var u,f=this.generatePassengerInfo()||[],d=e(f);try{for(d.s();!(u=d.n()).done;){var h=u.value,g=this.validatePassenger(h);if(g)return g}}catch(e){d.e(e)}finally{d.f()}return""},validatePassenger:function(e){var r=e||{},a=r.cardtype,i=r.cardExpired,n=r.nationality;if(1===Number(a)){if(!i)return"您选择的乘机人未填写证件有效期信息，请补充";if(!n)return"您选择的乘机人未填写国籍信息，请补充";var o=new Date;o.setHours(0,0,0,0);var s=new Date(i.replace(/-/g,"/")).getTime()-o.getTime();if(s<0||s>t.MAX_CARD_EXPIRED_TIME)return"您选择的乘机人证件有效期最大值为10年，请修改"}return""}};
},{isPage:false,isComponent:false,currentFile:'flight/pages/order-form/widget/validate.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/ota/lxstat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var l=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),t="flightdetail_domesticflight",i={pv:function(){l.default.pageView(t,null,{category:"traffic"})},pd:function(){l.default.pageDisappear(t,null,{category:"traffic"})},otaBookClick:function(){l.default.moduleClick("b_TcT9C",null,{category:"traffic",cid:t})},otaDetailClick:function(){l.default.moduleClick("b_traffic_sozloyfr_mc",null,{category:"traffic",cid:t})},otaDetailCloseClick:function(){l.default.moduleClick("b_traffic_0hlbo3k4_mc",null,{category:"traffic",cid:t})},otaDetailBookClick:function(){l.default.moduleClick("b_traffic_38mg63vf_mc",null,{category:"traffic",cid:t})},shareClick:function(){l.default.moduleClick("b_traffic_5e7ne6ly_mc",null,{category:"traffic",cid:t})}};module.exports=i;
},{isPage:false,isComponent:false,currentFile:'flight/pages/ota/lxstat.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/pages/passenger/validate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.MAX_CARD_EXPIRED_TIME=void 0,exports.getToday=i,exports.toUpperCase=exports.showError=void 0,exports.validateCardExpired=function(e,t){if(1===Number(e)){if(!t)return"请填写证件有效期";var r=new Date(t.replace(/-/g,"/")).getTime()-i().getTime();if(r<0||r>s)return"证件有效期最大值为10年"}return""},exports.validateNational=function(e,t){if(1===Number(e)&&!t)return"请填写国籍信息";return""},exports.validatePassengerPinyinName=exports.validatePassengerName=exports.validatePassengerIdentityCode=exports.validatePassengerCertificateCode=void 0;var t=e(require("../../common/utils")),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1}),n=exports.toUpperCase=function(e){return e.replace(/[a-z]/g,(function(e){return e.toUpperCase()}))},a=exports.showError=function(e){return new Promise((function(t,n){e?r.showModal({content:e,confirmText:"知道了",showCancel:!1,confirmColor:"#F24E4C",success:t,fail:n}):n()}))};exports.validatePassengerName=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=!0,i=t.default.test(e,"chinese"),s=t.default.test(e,"english"),o=n(e);return 0===o.length?(a("乘机人姓名不能为空"),r=!1):s&&o.length<3||i&&o.length<2?(a("姓名过短，请输入正确姓名"),r=!1):s&&o.length>29?(a("您的姓名超过了29个字符，您只需输入英文名字的前29个字符即可"),r=!1):0===o.indexOf("VIP")||0===o.indexOf("VVIP")?(a("乘机人姓名不能以“vip”“vvip”开头"),r=!1):0===o.indexOf("/")||o.lastIndexOf("/")===o.length-1?(a("乘机人姓名不能以“/”开头或结尾"),r=!1):i&&o.length>13?(a("您输入的姓名超过了13个汉字，您只需输入名字中的前13个汉字即可"),r=!1):o.lastIndexOf("/")!==o.indexOf("/")&&(a("乘机人姓名英文或拼音的姓与名分隔符”/”只能出现一次"),r=!1),r},exports.validatePassengerPinyinName=function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=!0;return 0===r.length?(a("".concat(e,"不能为空")),n=!1):(r.length<2||!t.default.test(r,"english"))&&(a("请输入正确的".concat(e)),n=!1),n},exports.validatePassengerIdentityCode=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=!0;if(0===e.length)a("证件号码不能为空"),r=!1;else if(18!==e.length)a("身份证号码长度错误"),r=!1;else if(t.default.test(e,"hasChinese"))a("证件号码中不能含有中文"),r=!1;else if(t.default.test(e,"number"))t.default.test(e,"personId")||(a("身份证号码格式错误，请仔细校对"),r=!1);else{var n=e.replace(/x$/,"");n=n.replace(/X$/,""),t.default.test(n,"number")||(a("身份证中有不能识别的字符"),r=!1)}return r},exports.validatePassengerCertificateCode=function(e,t){var r=String(e),n=Number(t),i=!0;return 0===r.length?(a("证件号码不能为空"),i=!1):1!==n||/^[a-zA-Z0-9]{5,15}$/.test(r)||(a("证件号码长度应为5~15位，由字母、数字组成"),i=!1),i};function i(){var e=new Date;return e.setHours(0,0,0,0),e}var s=exports.MAX_CARD_EXPIRED_TIME=31536e7;
},{isPage:false,isComponent:false,currentFile:'flight/pages/passenger/validate.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/platform/calendar/lxstat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),t="c_traffic_cljh6l7m",a={pv:function(){e.default.pageView(t,null,{category:"traffic"})},pd:function(){console.log("日期选择页pd===>"),e.default.pageDisappear(t,null,{category:"traffic"})},dateClick:function(){e.default.moduleClick("b_traffic_l8v6a8yt_mc",null,{category:"traffic",cid:t})}};module.exports=a;
},{isPage:false,isComponent:false,currentFile:'flight/platform/calendar/lxstat.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/utils/date-format.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports=function(e,t){var g=e;"string"==typeof g&&(g=parseInt(g));var r=new Date(g),n={"m+":r.getMonth()+1,"d+":r.getDate()},p=t;for(var s in/(y+)/.test(p)&&(p=p.replace(RegExp.$1,String(r.getFullYear()).substr(4-RegExp.$1.length))),/(e+)/.test(p)&&(p=p.replace(RegExp.$1,(RegExp.$1.length>1?RegExp.$1.length>2?"星期":"周":"")+{0:"日",1:"一",2:"二",3:"三",4:"四",5:"五",6:"六"}[String(r.getDay())])),n)new RegExp("("+s+")").test(p)&&(p=p.replace(RegExp.$1,1===RegExp.$1.length?n[s]:("00"+n[s]).substr(String(n[s]).length)));return p};
},{isPage:false,isComponent:false,currentFile:'flight/utils/date-format.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/utils/promiseEnhancer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e={},t={};exports.default=function(n){return function(r){var u,c=new Promise((function(e,t){u=t,r&&"function"==typeof r&&r(e,t)})),o=null==n?"DEFAULT_FIRST_KEY":n,i=function(e){return function(n){return function(){t[e]?t[e].push(c):t[e]=[c];var r=function(r){var u=t[e];return n(u)?(t[e]=[],r):Promise.reject({name:"cancel",message:"the promise has been canceled",canceled:!0})};return c.then(r).catch(r)}}};return{getPromise:function(){return c},cancel:function(){u({name:"abort",message:"the promise is aborted",aborted:!0})},getOncePromise:function(){var t=null==n?"DEFAULT_ONCE_KEY":n,r=function(n){return e[t]?Promise.reject({name:"excuted",message:"the promise has been excuted",excuted:!0}):(e[t]=!0,n)};return c.then(r).catch(r)},getLatestPromise:i(null==n?"DEFAULT_LATEST_KEY":n)((function(e){return e&&e[e.length-1]===c})),getFirstPromise:i(o)((function(e){return e&&e[0]===c}))}}};
},{isPage:false,isComponent:false,currentFile:'flight/utils/promiseEnhancer.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/utils/qs.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../@babel/runtime/helpers/typeof"),e=function(r){function e(n){if(t[n])return t[n].exports;var o=t[n]={exports:{},id:n,loaded:!1};return r[n].call(o.exports,o,o.exports,e),o.loaded=!0,o.exports}var t={};return e.m=r,e.c=t,e.p="",e(0)}([function(r,e,t){e.decode=e.parse=t(1),e.encode=e.stringify=t(2)},function(r){function e(r,e){return Object.prototype.hasOwnProperty.call(r,e)}r.exports=function(r,n,o,u){n=n||"&",o=o||"=";var a={};if("string"!=typeof r||0===r.length)return a;var c=/\+/g;r=r.split(n);var i=1e3;u&&"number"==typeof u.maxKeys&&(i=u.maxKeys);var p=r.length;i>0&&p>i&&(p=i);for(var s=0;p>s;++s){var f,l,d,y,v=r[s].replace(c,"%20"),m=v.indexOf(o);m>=0?(f=v.substr(0,m),l=v.substr(m+1)):(f=v,l=""),d=decodeURIComponent(f),y=decodeURIComponent(l),e(a,d)?t(a[d])?a[d].push(y):a[d]=[a[d],y]:a[d]=y}return a};var t=Array.isArray||function(r){return"[object Array]"===Object.prototype.toString.call(r)}},function(e){function t(r,e){if(r.map)return r.map(e);for(var t=[],n=0;n<r.length;n++)t.push(e(r[n],n));return t}var n=function(e){switch(r(e)){case"string":return e;case"boolean":return e?"true":"false";case"number":return isFinite(e)?e:"";default:return""}};e.exports=function(e,a,c,i){return a=a||"&",c=c||"=",null===e&&(e=void 0),"object"==r(e)?t(u(e),(function(r){var u=encodeURIComponent(n(r))+c;return o(e[r])?t(e[r],(function(r){return u+encodeURIComponent(n(r))})).join(a):u+encodeURIComponent(n(e[r]))})).join(a):i?encodeURIComponent(n(i))+c+encodeURIComponent(n(e)):""};var o=Array.isArray||function(r){return"[object Array]"===Object.prototype.toString.call(r)},u=Object.keys||function(r){var e=[];for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&e.push(t);return e}}]);module.exports=e;
},{isPage:false,isComponent:false,currentFile:'flight/utils/qs.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/utils/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../@babel/runtime/helpers/possibleConstructorReturn"),r=require("../../@babel/runtime/helpers/getPrototypeOf"),n=require("../../@babel/runtime/helpers/inherits"),i=require("../../@babel/runtime/helpers/slicedToArray"),a=require("../../@babel/runtime/helpers/typeof"),u=require("../../@babel/runtime/helpers/objectSpread2"),o=require("../../@babel/runtime/helpers/classCallCheck"),l=require("../../@babel/runtime/helpers/createClass"),s=e(require("../config/env")),c=e(require("../config/api")),f=e(require("../utils/qs")),h=e(require("./service/cookie"));function p(e,n,i){return n=r(n),t(e,function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){return!1}}()?Reflect.construct(n,i||[],r(e).constructor):n.apply(e,i))}var d=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1}),v=(getApp(),{timer:0,map:{}}),_=function(){function e(){o(this,e),this._fingerRequest=function(e,t){d.request(u(u({},t),{},{useSign:!0,useSignAndSiua:"GET"!==e}))}}return l(e,[{key:"timeout",value:function(e){return this.timeout=e,this}},{key:"header",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return"object"===a(e)&&(this._header=Object.assign(e,this._header)),this}},{key:"loading",value:function(e,t,r){return"boolean"==typeof e&&(this._loading.enable=e),"string"==typeof t&&(this._loading.text=t),this._loading.duration="number"==typeof r?r:1e4,this}},{key:"stream",value:function(e){return this._streamRelease(),this._stream=!1==!e,this}},{key:"get",value:function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};return this._request(e,"GET",t,r)}},{key:"post",value:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},i=arguments.length>4&&void 0!==arguments[4]?arguments[4]:void 0;return r["content-type"]||(r["content-type"]=i||"application/json"),this._request(e,"POST",t,r,n)}},{key:"_streamRelease",value:function(){v.timer||(v.timer=setInterval((function(){for(var e in v.map)v.map.hasOwnProperty(e)&&Date.now()-v.map[e]>6e3&&delete v.map[e]}),666))}},{key:"_forward",value:function(e,t){var r=e.split("."),n=i(r,2),a=(n[0],n[1],s.default.base),u=s.default.forworad;"string"==typeof a&&(a=[a]);var o=t;/^https?:\/\//.test(o)||(o=a[0]+o);var l=!0;return a.forEach((function(e){0===o.indexOf(e)&&(l=!1)})),l&&(this._header["x-url"]=o,o=u||o),o}},{key:"_setHeader",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return this._header=Object.assign(e,this._header),this._header}},{key:"_setCookie",value:function(){var e=f.default.stringify(h.default.getAllCookie(),";","=");return""!==e&&(this._header.Cookie=e),this._header}},{key:"_hasApiRule",value:function(){return"object"===a(this._getApiRule(nem))}},{key:"_getApiRule",value:function(e){var t=c.default,r=null;return e.split(".").forEach((function(e){!r&&t[e]&&(r=t[e])})),r}},{key:"_loadMock",value:function(e){var t,r=this._getApiRule(e).mock,n=e.split(".");i(n,1)[0];try{t=require("../mock/".concat(r,".js"))}catch(e){t={}}return t}},{key:"_isMock",value:function(e){var t=!1;this._getApiRule(e);return t}},{key:"_getAttach",value:function(e){var t={},r=this._getApiRule(e);return r&&(r.hasOwnProperty("pro"),r.hasOwnProperty("attach")&&(t=r.attach)),t}},{key:"_filterWild",value:function(e){var t={};if("object"===a(e))for(var r in e)/^\$/.test(r)||(t[r]=e[r]);else t=e;return t}},{key:"_wildFilter",value:function(e,t){var r=e;if(/\/\$\w.*(\w|\?|\/)/.test(e)&&"object"===a(t)){var n=[],i=e;i=i.replace(/(\?|#).*/,"").replace(/.*\/\//,""),/\$/g.test(i)&&(n=i.split("/")),n.length>1&&n.forEach((function(e){if(/^\$/g.test(e)){var n=e.replace(/\s/g,"");t.hasOwnProperty(n)&&(r=r.replace(n,t[n]))}}))}return r}},{key:"_urlParamReplace",value:function(e,t){return e.replace(/\$\{([^}]+)\}/g,(function(e,r){return t[r]}))}},{key:"_selectApi",value:function(e){var t=null,r=this._getApiRule(e);return r&&(r.hasOwnProperty("pro")||r.hasOwnProperty("pro"))&&(t=r.pro),t}},{key:"_request",value:function(e,t){var r=this,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:void 0,u=this;return new Promise((function(o,l){if(u._stream){if(v.map.hasOwnProperty(e))return l({});v.map[e]=Date.now()}function s(t){u._loading.enable&&d.hideToast(),u._stream&&v.map.hasOwnProperty(e)&&delete v.map[e],200===t.statusCode&&t.data?o(t.data):l(t)}if(u._loading.enable&&d.showToast({title:u._loading.text,icon:"loading",duration:u._loading.duration}),u._isMock(e))return s(u._loadMock(e));var c={},h={},p=u._getAttach(e);"GET"===t?c=Object.assign(n,p):(c=p,h=n);var _=u._selectApi(e);c=u._filterWild(c);var y=u._wildFilter(_,n);y=u._urlParamReplace(y,c),a&&(c=Object.assign(c,a||{}));var g=f.default.stringify(c),m=y.indexOf("?")>0?"&":"?";y=y+m+g,y=u._forward(e,y),u._setHeader(i),u._setCookie();var k={url:y,data:h,method:t,header:u._header,success:function(e){s(e)},fail:function(e){l(e)}};u.timeout&&(k.timeout=u.timeout),r._fingerRequest(t,k)}))}}]),e}(),y=function(e){function t(){var e;return o(this,t),(e=p(this,t))._header={},e._loading={enable:!1,text:"加载中"},e._stream=!1,e}return n(t,_),l(t,[{key:"_init",value:function(){return this}}]),t}(),g=function(e){function t(){return o(this,t),p(this,t,arguments)}return n(t,y),l(t,null,[{key:"header",value:function(){var e=this._init();return e.header.apply(e,arguments)}},{key:"loading",value:function(){var e=this._init();return e.loading.apply(e,arguments)}},{key:"stream",value:function(){var e=this._init();return e.stream.apply(e,arguments)}},{key:"post",value:function(){var e=this._init();return e.post.apply(e,arguments)}},{key:"get",value:function(){var e=this._init();return e.get.apply(e,arguments)}},{key:"_init",value:function(){return new y}}]),t}();exports.default=g;
},{isPage:false,isComponent:false,currentFile:'flight/utils/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/utils/rohr-1.0.1.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof"),e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1});!function(){function a(t){for(var e=t.length;--e>=0;)t[e]=0}function n(t,e,a,n,r){this.static_tree=t,this.extra_bits=e,this.extra_base=a,this.elems=n,this.max_length=r,this.has_stree=t&&t.length}function r(t,e){this.dyn_tree=t,this.max_code=0,this.stat_desc=e}function i(t){return t<256?lt[t]:lt[256+(t>>>7)]}function s(t,e){t.pending_buf[t.pending++]=255&e,t.pending_buf[t.pending++]=e>>>8&255}function h(t,e,a){t.bi_valid>G-a?(t.bi_buf|=e<<t.bi_valid&65535,s(t,t.bi_buf),t.bi_buf=e>>G-t.bi_valid,t.bi_valid+=a-G):(t.bi_buf|=e<<t.bi_valid&65535,t.bi_valid+=a)}function l(t,e,a){h(t,a[2*e],a[2*e+1])}function o(t,e){var a=0;do{a|=1&t,t>>>=1,a<<=1}while(--e>0);return a>>>1}function _(t,e,a){var n,r,i=new Array(F+1),s=0;for(n=1;n<=F;n++)i[n]=s=s+a[n-1]<<1;for(r=0;r<=e;r++){var h=t[2*r+1];0!==h&&(t[2*r]=o(i[h]++,h))}}function d(t){var e;for(e=0;e<W;e++)t.dyn_ltree[2*e]=0;for(e=0;e<K;e++)t.dyn_dtree[2*e]=0;for(e=0;e<X;e++)t.bl_tree[2*e]=0;t.dyn_ltree[2*Z]=1,t.opt_len=t.static_len=0,t.last_lit=t.matches=0}function u(t){t.bi_valid>8?s(t,t.bi_buf):t.bi_valid>0&&(t.pending_buf[t.pending++]=t.bi_buf),t.bi_buf=0,t.bi_valid=0}function f(t,e,a,n){var r=2*e,i=2*a;return t[r]<t[i]||t[r]===t[i]&&n[e]<=n[a]}function c(t,e,a){for(var n=t.heap[a],r=a<<1;r<=t.heap_len&&(r<t.heap_len&&f(e,t.heap[r+1],t.heap[r],t.depth)&&r++,!f(e,n,t.heap[r],t.depth));)t.heap[a]=t.heap[r],a=r,r<<=1;t.heap[a]=n}function g(t,e,a){var n,r,s,o,_=0;if(0!==t.last_lit)do{n=t.pending_buf[t.d_buf+2*_]<<8|t.pending_buf[t.d_buf+2*_+1],r=t.pending_buf[t.l_buf+_],_++,0===n?l(t,r,e):(l(t,(s=ot[r])+P+1,e),0!==(o=at[s])&&h(t,r-=_t[s],o),l(t,s=i(--n),a),0!==(o=nt[s])&&h(t,n-=dt[s],o))}while(_<t.last_lit);l(t,Z,e)}function p(t,e){var a,n,r,i=e.dyn_tree,s=e.stat_desc.static_tree,h=e.stat_desc.has_stree,l=e.stat_desc.elems,o=-1;for(t.heap_len=0,t.heap_max=Y,a=0;a<l;a++)0!==i[2*a]?(t.heap[++t.heap_len]=o=a,t.depth[a]=0):i[2*a+1]=0;for(;t.heap_len<2;)i[2*(r=t.heap[++t.heap_len]=o<2?++o:0)]=1,t.depth[r]=0,t.opt_len--,h&&(t.static_len-=s[2*r+1]);for(e.max_code=o,a=t.heap_len>>1;a>=1;a--)c(t,i,a);r=l;do{a=t.heap[1],t.heap[1]=t.heap[t.heap_len--],c(t,i,1),n=t.heap[1],t.heap[--t.heap_max]=a,t.heap[--t.heap_max]=n,i[2*r]=i[2*a]+i[2*n],t.depth[r]=(t.depth[a]>=t.depth[n]?t.depth[a]:t.depth[n])+1,i[2*a+1]=i[2*n+1]=r,t.heap[1]=r++,c(t,i,1)}while(t.heap_len>=2);t.heap[--t.heap_max]=t.heap[1],function(t,e){var a,n,r,i,s,h,l=e.dyn_tree,o=e.max_code,_=e.stat_desc.static_tree,d=e.stat_desc.has_stree,u=e.stat_desc.extra_bits,f=e.stat_desc.extra_base,c=e.stat_desc.max_length,g=0;for(i=0;i<=F;i++)t.bl_count[i]=0;for(l[2*t.heap[t.heap_max]+1]=0,a=t.heap_max+1;a<Y;a++)(i=l[2*l[2*(n=t.heap[a])+1]+1]+1)>c&&(i=c,g++),l[2*n+1]=i,n>o||(t.bl_count[i]++,s=0,n>=f&&(s=u[n-f]),h=l[2*n],t.opt_len+=h*(i+s),d&&(t.static_len+=h*(_[2*n+1]+s)));if(0!==g){do{for(i=c-1;0===t.bl_count[i];)i--;t.bl_count[i]--,t.bl_count[i+1]+=2,t.bl_count[c]--,g-=2}while(g>0);for(i=c;0!==i;i--)for(n=t.bl_count[i];0!==n;)(r=t.heap[--a])>o||(l[2*r+1]!==i&&(t.opt_len+=(i-l[2*r+1])*l[2*r],l[2*r+1]=i),n--)}}(t,e),_(i,o,t.bl_count)}function b(t,e,a){var n,r,i=-1,s=e[1],h=0,l=7,o=4;for(0===s&&(l=138,o=3),e[2*(a+1)+1]=65535,n=0;n<=a;n++)r=s,s=e[2*(n+1)+1],++h<l&&r===s||(h<o?t.bl_tree[2*r]+=h:0!==r?(r!==i&&t.bl_tree[2*r]++,t.bl_tree[2*$]++):h<=10?t.bl_tree[2*tt]++:t.bl_tree[2*et]++,h=0,i=r,0===s?(l=138,o=3):r===s?(l=6,o=3):(l=7,o=4))}function v(t,e,a){var n,r,i=-1,s=e[1],o=0,_=7,d=4;for(0===s&&(_=138,d=3),n=0;n<=a;n++)if(r=s,s=e[2*(n+1)+1],!(++o<_&&r===s)){if(o<d)do{l(t,r,t.bl_tree)}while(0!=--o);else 0!==r?(r!==i&&(l(t,r,t.bl_tree),o--),l(t,$,t.bl_tree),h(t,o-3,2)):o<=10?(l(t,tt,t.bl_tree),h(t,o-3,3)):(l(t,et,t.bl_tree),h(t,o-11,7));o=0,i=r,0===s?(_=138,d=3):r===s?(_=6,d=3):(_=7,d=4)}}function w(t,e,a,n){h(t,(J<<1)+(n?1:0),3),function(t,e,a,n){u(t),n&&(s(t,a),s(t,~a)),M.arraySet(t.pending_buf,t.window,e,a,t.pending),t.pending+=a}(t,e,a,!0)}function m(t,e){return t.msg=yt[e],e}function y(t){return(t<<1)-(t>4?9:0)}function k(t){for(var e=t.length;--e>=0;)t[e]=0}function z(t){var e=t.state,a=e.pending;a>t.avail_out&&(a=t.avail_out),0!==a&&(M.arraySet(t.output,e.pending_buf,e.pending_out,a,t.next_out),t.next_out+=a,e.pending_out+=a,t.total_out+=a,t.avail_out-=a,e.pending-=a,0===e.pending&&(e.pending_out=0))}function x(t,e){bt._tr_flush_block(t,t.block_start>=0?t.block_start:-1,t.strstart-t.block_start,e),t.block_start=t.strstart,z(t.strm)}function A(t,e){t.pending_buf[t.pending++]=e}function B(t,e){t.pending_buf[t.pending++]=e>>>8&255,t.pending_buf[t.pending++]=255&e}function S(t,e,a,n){var r=t.avail_in;return r>n&&(r=n),0===r?0:(t.avail_in-=r,M.arraySet(e,t.input,t.next_in,r,a),1===t.state.wrap?t.adler=vt(t.adler,e,r,a):2===t.state.wrap&&(t.adler=mt(t.adler,e,r,a)),t.next_in+=r,t.total_in+=r,r)}function C(t,e){var a,n,r=t.max_chain_length,i=t.strstart,s=t.prev_length,h=t.nice_match,l=t.strstart>t.w_size-Kt?t.strstart-(t.w_size-Kt):0,o=t.window,_=t.w_mask,d=t.prev,u=t.strstart+Wt,f=o[i+s-1],c=o[i+s];t.prev_length>=t.good_match&&(r>>=2),h>t.lookahead&&(h=t.lookahead);do{if(o[(a=e)+s]===c&&o[a+s-1]===f&&o[a]===o[i]&&o[++a]===o[i+1]){i+=2,a++;do{}while(o[++i]===o[++a]&&o[++i]===o[++a]&&o[++i]===o[++a]&&o[++i]===o[++a]&&o[++i]===o[++a]&&o[++i]===o[++a]&&o[++i]===o[++a]&&o[++i]===o[++a]&&i<u);if(n=Wt-(u-i),i=u-Wt,n>s){if(t.match_start=e,s=n,n>=h)break;f=o[i+s-1],c=o[i+s]}}}while((e=d[e&_])>l&&0!=--r);return s<=t.lookahead?s:t.lookahead}function T(t){var e,a,n,r,i,s=t.w_size;do{if(r=t.window_size-t.lookahead-t.strstart,t.strstart>=s+(s-Kt)){M.arraySet(t.window,t.window,s,s,0),t.match_start-=s,t.strstart-=s,t.block_start-=s,e=a=t.hash_size;do{n=t.head[--e],t.head[e]=n>=s?n-s:0}while(--a);e=a=s;do{n=t.prev[--e],t.prev[e]=n>=s?n-s:0}while(--a);r+=s}if(0===t.strm.avail_in)break;if(a=S(t.strm,t.window,t.strstart+t.lookahead,r),t.lookahead+=a,t.lookahead+t.insert>=Pt)for(i=t.strstart-t.insert,t.ins_h=t.window[i],t.ins_h=(t.ins_h<<t.hash_shift^t.window[i+1])&t.hash_mask;t.insert&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[i+Pt-1])&t.hash_mask,t.prev[i&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=i,i++,t.insert--,!(t.lookahead+t.insert<Pt)););}while(t.lookahead<Kt&&0!==t.strm.avail_in)}function j(t,e){for(var a,n;;){if(t.lookahead<Kt){if(T(t),t.lookahead<Kt&&e===kt)return ee;if(0===t.lookahead)break}if(a=0,t.lookahead>=Pt&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+Pt-1])&t.hash_mask,a=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),0!==a&&t.strstart-a<=t.w_size-Kt&&(t.match_length=C(t,a)),t.match_length>=Pt)if(n=bt._tr_tally(t,t.strstart-t.match_start,t.match_length-Pt),t.lookahead-=t.match_length,t.match_length<=t.max_lazy_match&&t.lookahead>=Pt){t.match_length--;do{t.strstart++,t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+Pt-1])&t.hash_mask,a=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart}while(0!=--t.match_length);t.strstart++}else t.strstart+=t.match_length,t.match_length=0,t.ins_h=t.window[t.strstart],t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+1])&t.hash_mask;else n=bt._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++;if(n&&(x(t,!1),0===t.strm.avail_out))return ee}return t.insert=t.strstart<Pt-1?t.strstart:Pt-1,e===At?(x(t,!0),0===t.strm.avail_out?ne:re):t.last_lit&&(x(t,!1),0===t.strm.avail_out)?ee:ae}function D(t,e){for(var a,n,r;;){if(t.lookahead<Kt){if(T(t),t.lookahead<Kt&&e===kt)return ee;if(0===t.lookahead)break}if(a=0,t.lookahead>=Pt&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+Pt-1])&t.hash_mask,a=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart),t.prev_length=t.match_length,t.prev_match=t.match_start,t.match_length=Pt-1,0!==a&&t.prev_length<t.max_lazy_match&&t.strstart-a<=t.w_size-Kt&&(t.match_length=C(t,a),t.match_length<=5&&(t.strategy===It||t.match_length===Pt&&t.strstart-t.match_start>4096)&&(t.match_length=Pt-1)),t.prev_length>=Pt&&t.match_length<=t.prev_length){r=t.strstart+t.lookahead-Pt,n=bt._tr_tally(t,t.strstart-1-t.prev_match,t.prev_length-Pt),t.lookahead-=t.prev_length-1,t.prev_length-=2;do{++t.strstart<=r&&(t.ins_h=(t.ins_h<<t.hash_shift^t.window[t.strstart+Pt-1])&t.hash_mask,a=t.prev[t.strstart&t.w_mask]=t.head[t.ins_h],t.head[t.ins_h]=t.strstart)}while(0!=--t.prev_length);if(t.match_available=0,t.match_length=Pt-1,t.strstart++,n&&(x(t,!1),0===t.strm.avail_out))return ee}else if(t.match_available){if((n=bt._tr_tally(t,0,t.window[t.strstart-1]))&&x(t,!1),t.strstart++,t.lookahead--,0===t.strm.avail_out)return ee}else t.match_available=1,t.strstart++,t.lookahead--}return t.match_available&&(n=bt._tr_tally(t,0,t.window[t.strstart-1]),t.match_available=0),t.insert=t.strstart<Pt-1?t.strstart:Pt-1,e===At?(x(t,!0),0===t.strm.avail_out?ne:re):t.last_lit&&(x(t,!1),0===t.strm.avail_out)?ee:ae}function I(t,e,a,n,r){this.good_length=t,this.max_lazy=e,this.nice_length=a,this.max_chain=n,this.func=r}function E(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=Vt,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new M.Buf16(2*Jt),this.dyn_dtree=new M.Buf16(2*(2*Nt+1)),this.bl_tree=new M.Buf16(2*(2*qt+1)),k(this.dyn_ltree),k(this.dyn_dtree),k(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new M.Buf16(Lt+1),this.heap=new M.Buf16(2*Mt+1),k(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new M.Buf16(2*Mt+1),k(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function U(t){var e;return t&&t.state?(t.total_in=t.total_out=0,t.data_type=Rt,(e=t.state).pending=0,e.pending_out=0,e.wrap<0&&(e.wrap=-e.wrap),e.status=e.wrap?Yt:$t,t.adler=2===e.wrap?0:1,e.last_flush=kt,bt._tr_init(e),St):m(t,Tt)}function O(t){var e=U(t);return e===St&&function(t){t.window_size=2*t.w_size,k(t.head),t.max_lazy_match=gt[t.level].max_lazy,t.good_match=gt[t.level].good_length,t.nice_match=gt[t.level].nice_length,t.max_chain_length=gt[t.level].max_chain,t.strstart=0,t.block_start=0,t.lookahead=0,t.insert=0,t.match_length=t.prev_length=Pt-1,t.match_available=0,t.ins_h=0}(t.state),e}function R(t,e,a,n,r,i){if(!t)return Tt;var s=1;if(e===Dt&&(e=6),n<0?(s=0,n=-n):n>15&&(s=2,n-=16),r<1||r>Ht||a!==Vt||n<8||n>15||e<0||e>9||i<0||i>Ot)return m(t,Tt);8===n&&(n=9);var h=new E;return t.state=h,h.strm=t,h.wrap=s,h.gzhead=null,h.w_bits=n,h.w_size=1<<h.w_bits,h.w_mask=h.w_size-1,h.hash_bits=r+7,h.hash_size=1<<h.hash_bits,h.hash_mask=h.hash_size-1,h.hash_shift=~~((h.hash_bits+Pt-1)/Pt),h.window=new M.Buf8(2*h.w_size),h.head=new M.Buf16(h.hash_size),h.prev=new M.Buf16(h.w_size),h.lit_bufsize=1<<r+6,h.pending_buf_size=4*h.lit_bufsize,h.pending_buf=new M.Buf8(h.pending_buf_size),h.d_buf=1*h.lit_bufsize,h.l_buf=3*h.lit_bufsize,h.level=e,h.strategy=i,h.method=a,O(t)}function V(t,e){if(e<65537&&(t.subarray&&le||!t.subarray&&he))return String.fromCharCode.apply(null,M.shrinkBuf(t,e));for(var a="",n=0;n<e;n++)a+=String.fromCharCode(t[n]);return a}function H(t){if(!(this instanceof H))return new H(t);this.options=M.assign({level:ge,method:be,chunkSize:16384,windowBits:15,memLevel:8,strategy:pe,to:""},t||{});var e=this.options;e.raw&&e.windowBits>0?e.windowBits=-e.windowBits:e.gzip&&e.windowBits>0&&e.windowBits<16&&(e.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new ue,this.strm.avail_out=0;var a=se.deflateInit2(this.strm,e.level,e.method,e.windowBits,e.memLevel,e.strategy);if(a!==ce)throw new Error(yt[a]);if(e.header&&se.deflateSetHeader(this.strm,e.header),e.dictionary){var n;if(n="string"==typeof e.dictionary?de.string2buf(e.dictionary):"[object ArrayBuffer]"===fe.call(e.dictionary)?new Uint8Array(e.dictionary):e.dictionary,(a=se.deflateSetDictionary(this.strm,n))!==ce)throw new Error(yt[a]);this._dict_set=!0}}var M=function(e,a){return function(e,a){var n="undefined"!=typeof Uint8Array&&"undefined"!=typeof Uint16Array&&"undefined"!=typeof Int32Array;a.assign=function(e){for(var a=Array.prototype.slice.call(arguments,1);a.length;){var n=a.shift();if(n){if("object"!=t(n))throw new TypeError(n+"must be non-object");for(var r in n)n.hasOwnProperty(r)&&(e[r]=n[r])}}return e},a.shrinkBuf=function(t,e){return t.length===e?t:t.subarray?t.subarray(0,e):(t.length=e,t)};var r={arraySet:function(t,e,a,n,r){if(e.subarray&&t.subarray)t.set(e.subarray(a,a+n),r);else for(var i=0;i<n;i++)t[r+i]=e[a+i]},flattenChunks:function(t){var e,a,n,r,i,s;for(n=0,e=0,a=t.length;e<a;e++)n+=t[e].length;for(s=new Uint8Array(n),r=0,e=0,a=t.length;e<a;e++)i=t[e],s.set(i,r),r+=i.length;return s}},i={arraySet:function(t,e,a,n,r){for(var i=0;i<n;i++)t[r+i]=e[a+i]},flattenChunks:function(t){return[].concat.apply([],t)}};a.setTyped=function(t){t?(a.Buf8=Uint8Array,a.Buf16=Uint16Array,a.Buf32=Int32Array,a.assign(a,r)):(a.Buf8=Array,a.Buf16=Array,a.Buf32=Array,a.assign(a,i))},a.setTyped(n)}(0,(a={exports:{}}).exports),a.exports}(),N=0,q=1,J=0,L=29,P=256,W=P+1+L,K=30,X=19,Y=2*W+1,F=15,G=16,Q=7,Z=256,$=16,tt=17,et=18,at=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],nt=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],rt=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],it=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],st=new Array(2*(W+2));a(st);var ht=new Array(2*K);a(ht);var lt=new Array(512);a(lt);var ot=new Array(256);a(ot);var _t=new Array(L);a(_t);var dt=new Array(K);a(dt);var ut,ft,ct,gt,pt=!1,bt={_tr_init:function(t){pt||(function(){var t,e,a,r,i,s=new Array(F+1);for(a=0,r=0;r<L-1;r++)for(_t[r]=a,t=0;t<1<<at[r];t++)ot[a++]=r;for(ot[a-1]=r,i=0,r=0;r<16;r++)for(dt[r]=i,t=0;t<1<<nt[r];t++)lt[i++]=r;for(i>>=7;r<K;r++)for(dt[r]=i<<7,t=0;t<1<<nt[r]-7;t++)lt[256+i++]=r;for(e=0;e<=F;e++)s[e]=0;for(t=0;t<=143;)st[2*t+1]=8,t++,s[8]++;for(;t<=255;)st[2*t+1]=9,t++,s[9]++;for(;t<=279;)st[2*t+1]=7,t++,s[7]++;for(;t<=287;)st[2*t+1]=8,t++,s[8]++;for(_(st,W+1,s),t=0;t<K;t++)ht[2*t+1]=5,ht[2*t]=o(t,5);ut=new n(st,at,P+1,W,F),ft=new n(ht,nt,0,K,F),ct=new n(new Array(0),rt,0,X,Q)}(),pt=!0),t.l_desc=new r(t.dyn_ltree,ut),t.d_desc=new r(t.dyn_dtree,ft),t.bl_desc=new r(t.bl_tree,ct),t.bi_buf=0,t.bi_valid=0,d(t)},_tr_stored_block:w,_tr_flush_block:function(t,e,a,n){var r,i,s=0;t.level>0?(2===t.strm.data_type&&(t.strm.data_type=function(t){var e,a=4093624447;for(e=0;e<=31;e++,a>>>=1)if(1&a&&0!==t.dyn_ltree[2*e])return N;if(0!==t.dyn_ltree[18]||0!==t.dyn_ltree[20]||0!==t.dyn_ltree[26])return q;for(e=32;e<P;e++)if(0!==t.dyn_ltree[2*e])return q;return N}(t)),p(t,t.l_desc),p(t,t.d_desc),s=function(t){var e;for(b(t,t.dyn_ltree,t.l_desc.max_code),b(t,t.dyn_dtree,t.d_desc.max_code),p(t,t.bl_desc),e=X-1;e>=3&&0===t.bl_tree[2*it[e]+1];e--);return t.opt_len+=3*(e+1)+5+5+4,e}(t),r=t.opt_len+3+7>>>3,(i=t.static_len+3+7>>>3)<=r&&(r=i)):r=i=a+5,a+4<=r&&-1!==e?w(t,e,a,n):4===t.strategy||i===r?(h(t,2+(n?1:0),3),g(t,st,ht)):(h(t,4+(n?1:0),3),function(t,e,a,n){var r;for(h(t,e-257,5),h(t,a-1,5),h(t,n-4,4),r=0;r<n;r++)h(t,t.bl_tree[2*it[r]+1],3);v(t,t.dyn_ltree,e-1),v(t,t.dyn_dtree,a-1)}(t,t.l_desc.max_code+1,t.d_desc.max_code+1,s+1),g(t,t.dyn_ltree,t.dyn_dtree)),d(t),n&&u(t)},_tr_tally:function(t,e,a){return t.pending_buf[t.d_buf+2*t.last_lit]=e>>>8&255,t.pending_buf[t.d_buf+2*t.last_lit+1]=255&e,t.pending_buf[t.l_buf+t.last_lit]=255&a,t.last_lit++,0===e?t.dyn_ltree[2*a]++:(t.matches++,e--,t.dyn_ltree[2*(ot[a]+P+1)]++,t.dyn_dtree[2*i(e)]++),t.last_lit===t.lit_bufsize-1},_tr_align:function(t){h(t,2,3),l(t,Z,st),function(t){16===t.bi_valid?(s(t,t.bi_buf),t.bi_buf=0,t.bi_valid=0):t.bi_valid>=8&&(t.pending_buf[t.pending++]=255&t.bi_buf,t.bi_buf>>=8,t.bi_valid-=8)}(t)}},vt=function(t,e,a,n){for(var r=65535&t|0,i=t>>>16&65535|0,s=0;0!==a;){a-=s=a>2e3?2e3:a;do{i=i+(r=r+e[n++]|0)|0}while(--s);r%=65521,i%=65521}return r|i<<16|0},wt=function(){for(var t,e=[],a=0;a<256;a++){t=a;for(var n=0;n<8;n++)t=1&t?3988292384^t>>>1:t>>>1;e[a]=t}return e}(),mt=function(t,e,a,n){t^=-1;for(var r=n;r<n+a;r++)t=t>>>8^wt[255&(t^e[r])];return-1^t},yt={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"},kt=0,zt=1,xt=3,At=4,Bt=5,St=0,Ct=1,Tt=-2,jt=-5,Dt=-1,It=1,Et=2,Ut=3,Ot=4,Rt=2,Vt=8,Ht=9,Mt=286,Nt=30,qt=19,Jt=2*Mt+1,Lt=15,Pt=3,Wt=258,Kt=Wt+Pt+1,Xt=32,Yt=42,Ft=69,Gt=73,Qt=91,Zt=103,$t=113,te=666,ee=1,ae=2,ne=3,re=4,ie=3;gt=[new I(0,0,0,0,(function(t,e){var a=65535;for(a>t.pending_buf_size-5&&(a=t.pending_buf_size-5);;){if(t.lookahead<=1){if(T(t),0===t.lookahead&&e===kt)return ee;if(0===t.lookahead)break}t.strstart+=t.lookahead,t.lookahead=0;var n=t.block_start+a;if((0===t.strstart||t.strstart>=n)&&(t.lookahead=t.strstart-n,t.strstart=n,x(t,!1),0===t.strm.avail_out))return ee;if(t.strstart-t.block_start>=t.w_size-Kt&&(x(t,!1),0===t.strm.avail_out))return ee}return t.insert=0,e===At?(x(t,!0),0===t.strm.avail_out?ne:re):(t.strstart>t.block_start&&(x(t,!1),t.strm.avail_out),ee)})),new I(4,4,8,4,j),new I(4,5,16,8,j),new I(4,6,32,32,j),new I(4,4,16,16,D),new I(8,16,32,32,D),new I(8,16,128,128,D),new I(8,32,128,256,D),new I(32,128,258,1024,D),new I(32,258,258,4096,D)];var se={deflateInit:function(t,e){return R(t,e,Vt,15,8,0)},deflateInit2:R,deflateReset:O,deflateResetKeep:U,deflateSetHeader:function(t,e){return t&&t.state?2!==t.state.wrap?Tt:(t.state.gzhead=e,St):Tt},deflate:function(t,e){var a,n,r,i;if(!t||!t.state||e>Bt||e<0)return t?m(t,Tt):Tt;if(n=t.state,!t.output||!t.input&&0!==t.avail_in||n.status===te&&e!==At)return m(t,0===t.avail_out?jt:Tt);if(n.strm=t,a=n.last_flush,n.last_flush=e,n.status===Yt)if(2===n.wrap)t.adler=0,A(n,31),A(n,139),A(n,8),n.gzhead?(A(n,(n.gzhead.text?1:0)+(n.gzhead.hcrc?2:0)+(n.gzhead.extra?4:0)+(n.gzhead.name?8:0)+(n.gzhead.comment?16:0)),A(n,255&n.gzhead.time),A(n,n.gzhead.time>>8&255),A(n,n.gzhead.time>>16&255),A(n,n.gzhead.time>>24&255),A(n,9===n.level?2:n.strategy>=Et||n.level<2?4:0),A(n,255&n.gzhead.os),n.gzhead.extra&&n.gzhead.extra.length&&(A(n,255&n.gzhead.extra.length),A(n,n.gzhead.extra.length>>8&255)),n.gzhead.hcrc&&(t.adler=mt(t.adler,n.pending_buf,n.pending,0)),n.gzindex=0,n.status=Ft):(A(n,0),A(n,0),A(n,0),A(n,0),A(n,0),A(n,9===n.level?2:n.strategy>=Et||n.level<2?4:0),A(n,ie),n.status=$t);else{var s=Vt+(n.w_bits-8<<4)<<8;s|=(n.strategy>=Et||n.level<2?0:n.level<6?1:6===n.level?2:3)<<6,0!==n.strstart&&(s|=Xt),s+=31-s%31,n.status=$t,B(n,s),0!==n.strstart&&(B(n,t.adler>>>16),B(n,65535&t.adler)),t.adler=1}if(n.status===Ft)if(n.gzhead.extra){for(r=n.pending;n.gzindex<(65535&n.gzhead.extra.length)&&(n.pending!==n.pending_buf_size||(n.gzhead.hcrc&&n.pending>r&&(t.adler=mt(t.adler,n.pending_buf,n.pending-r,r)),z(t),r=n.pending,n.pending!==n.pending_buf_size));)A(n,255&n.gzhead.extra[n.gzindex]),n.gzindex++;n.gzhead.hcrc&&n.pending>r&&(t.adler=mt(t.adler,n.pending_buf,n.pending-r,r)),n.gzindex===n.gzhead.extra.length&&(n.gzindex=0,n.status=Gt)}else n.status=Gt;if(n.status===Gt)if(n.gzhead.name){r=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>r&&(t.adler=mt(t.adler,n.pending_buf,n.pending-r,r)),z(t),r=n.pending,n.pending===n.pending_buf_size)){i=1;break}i=n.gzindex<n.gzhead.name.length?255&n.gzhead.name.charCodeAt(n.gzindex++):0,A(n,i)}while(0!==i);n.gzhead.hcrc&&n.pending>r&&(t.adler=mt(t.adler,n.pending_buf,n.pending-r,r)),0===i&&(n.gzindex=0,n.status=Qt)}else n.status=Qt;if(n.status===Qt)if(n.gzhead.comment){r=n.pending;do{if(n.pending===n.pending_buf_size&&(n.gzhead.hcrc&&n.pending>r&&(t.adler=mt(t.adler,n.pending_buf,n.pending-r,r)),z(t),r=n.pending,n.pending===n.pending_buf_size)){i=1;break}i=n.gzindex<n.gzhead.comment.length?255&n.gzhead.comment.charCodeAt(n.gzindex++):0,A(n,i)}while(0!==i);n.gzhead.hcrc&&n.pending>r&&(t.adler=mt(t.adler,n.pending_buf,n.pending-r,r)),0===i&&(n.status=Zt)}else n.status=Zt;if(n.status===Zt&&(n.gzhead.hcrc?(n.pending+2>n.pending_buf_size&&z(t),n.pending+2<=n.pending_buf_size&&(A(n,255&t.adler),A(n,t.adler>>8&255),t.adler=0,n.status=$t)):n.status=$t),0!==n.pending){if(z(t),0===t.avail_out)return n.last_flush=-1,St}else if(0===t.avail_in&&y(e)<=y(a)&&e!==At)return m(t,jt);if(n.status===te&&0!==t.avail_in)return m(t,jt);if(0!==t.avail_in||0!==n.lookahead||e!==kt&&n.status!==te){var h=n.strategy===Et?function(t,e){for(var a;;){if(0===t.lookahead&&(T(t),0===t.lookahead)){if(e===kt)return ee;break}if(t.match_length=0,a=bt._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++,a&&(x(t,!1),0===t.strm.avail_out))return ee}return t.insert=0,e===At?(x(t,!0),0===t.strm.avail_out?ne:re):t.last_lit&&(x(t,!1),0===t.strm.avail_out)?ee:ae}(n,e):n.strategy===Ut?function(t,e){for(var a,n,r,i,s=t.window;;){if(t.lookahead<=Wt){if(T(t),t.lookahead<=Wt&&e===kt)return ee;if(0===t.lookahead)break}if(t.match_length=0,t.lookahead>=Pt&&t.strstart>0&&((n=s[r=t.strstart-1])===s[++r]&&n===s[++r]&&n===s[++r])){i=t.strstart+Wt;do{}while(n===s[++r]&&n===s[++r]&&n===s[++r]&&n===s[++r]&&n===s[++r]&&n===s[++r]&&n===s[++r]&&n===s[++r]&&r<i);t.match_length=Wt-(i-r),t.match_length>t.lookahead&&(t.match_length=t.lookahead)}if(t.match_length>=Pt?(a=bt._tr_tally(t,1,t.match_length-Pt),t.lookahead-=t.match_length,t.strstart+=t.match_length,t.match_length=0):(a=bt._tr_tally(t,0,t.window[t.strstart]),t.lookahead--,t.strstart++),a&&(x(t,!1),0===t.strm.avail_out))return ee}return t.insert=0,e===At?(x(t,!0),0===t.strm.avail_out?ne:re):t.last_lit&&(x(t,!1),0===t.strm.avail_out)?ee:ae}(n,e):gt[n.level].func(n,e);if(h!==ne&&h!==re||(n.status=te),h===ee||h===ne)return 0===t.avail_out&&(n.last_flush=-1),St;if(h===ae&&(e===zt?bt._tr_align(n):e!==Bt&&(bt._tr_stored_block(n,0,0,!1),e===xt&&(k(n.head),0===n.lookahead&&(n.strstart=0,n.block_start=0,n.insert=0))),z(t),0===t.avail_out))return n.last_flush=-1,St}return e!==At?St:n.wrap<=0?Ct:(2===n.wrap?(A(n,255&t.adler),A(n,t.adler>>8&255),A(n,t.adler>>16&255),A(n,t.adler>>24&255),A(n,255&t.total_in),A(n,t.total_in>>8&255),A(n,t.total_in>>16&255),A(n,t.total_in>>24&255)):(B(n,t.adler>>>16),B(n,65535&t.adler)),z(t),n.wrap>0&&(n.wrap=-n.wrap),0!==n.pending?St:Ct)},deflateEnd:function(t){var e;return t&&t.state?(e=t.state.status)!==Yt&&e!==Ft&&e!==Gt&&e!==Qt&&e!==Zt&&e!==$t&&e!==te?m(t,Tt):(t.state=null,e===$t?m(t,-3):St):Tt},deflateSetDictionary:function(t,e){var a,n,r,i,s,h,l,o,_=e.length;if(!t||!t.state)return Tt;if(2===(i=(a=t.state).wrap)||1===i&&a.status!==Yt||a.lookahead)return Tt;for(1===i&&(t.adler=vt(t.adler,e,_,0)),a.wrap=0,_>=a.w_size&&(0===i&&(k(a.head),a.strstart=0,a.block_start=0,a.insert=0),o=new M.Buf8(a.w_size),M.arraySet(o,e,_-a.w_size,a.w_size,0),e=o,_=a.w_size),s=t.avail_in,h=t.next_in,l=t.input,t.avail_in=_,t.next_in=0,t.input=e,T(a);a.lookahead>=Pt;){n=a.strstart,r=a.lookahead-(Pt-1);do{a.ins_h=(a.ins_h<<a.hash_shift^a.window[n+Pt-1])&a.hash_mask,a.prev[n&a.w_mask]=a.head[a.ins_h],a.head[a.ins_h]=n,n++}while(--r);a.strstart=n,a.lookahead=Pt-1,T(a)}return a.strstart+=a.lookahead,a.block_start=a.strstart,a.insert=a.lookahead,a.lookahead=0,a.match_length=a.prev_length=Pt-1,a.match_available=0,t.next_in=h,t.input=l,t.avail_in=s,a.wrap=i,St},deflateInfo:"pako deflate (from Nodeca project)"},he=!0,le=!0;try{String.fromCharCode.apply(null,[0])}catch(a){he=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch(a){le=!1}for(var oe=new M.Buf8(256),_e=0;_e<256;_e++)oe[_e]=_e>=252?6:_e>=248?5:_e>=240?4:_e>=224?3:_e>=192?2:1;oe[254]=oe[254]=1;var de={string2buf:function(t){var e,a,n,r,i,s=t.length,h=0;for(r=0;r<s;r++)55296==(64512&(a=t.charCodeAt(r)))&&r+1<s&&56320==(64512&(n=t.charCodeAt(r+1)))&&(a=65536+(a-55296<<10)+(n-56320),r++),h+=a<128?1:a<2048?2:a<65536?3:4;for(e=new M.Buf8(h),i=0,r=0;i<h;r++)55296==(64512&(a=t.charCodeAt(r)))&&r+1<s&&56320==(64512&(n=t.charCodeAt(r+1)))&&(a=65536+(a-55296<<10)+(n-56320),r++),a<128?e[i++]=a:a<2048?(e[i++]=192|a>>>6,e[i++]=128|63&a):a<65536?(e[i++]=224|a>>>12,e[i++]=128|a>>>6&63,e[i++]=128|63&a):(e[i++]=240|a>>>18,e[i++]=128|a>>>12&63,e[i++]=128|a>>>6&63,e[i++]=128|63&a);return e},buf2binstring:function(t){return V(t,t.length)},binstring2buf:function(t){for(var e=new M.Buf8(t.length),a=0,n=e.length;a<n;a++)e[a]=t.charCodeAt(a);return e},buf2string:function(t,e){var a,n,r,i,s=e||t.length,h=new Array(2*s);for(n=0,a=0;a<s;)if((r=t[a++])<128)h[n++]=r;else if((i=oe[r])>4)h[n++]=65533,a+=i-1;else{for(r&=2===i?31:3===i?15:7;i>1&&a<s;)r=r<<6|63&t[a++],i--;i>1?h[n++]=65533:r<65536?h[n++]=r:(r-=65536,h[n++]=55296|r>>10&1023,h[n++]=56320|1023&r)}return V(h,n)},utf8border:function(t,e){var a;for((e=e||t.length)>t.length&&(e=t.length),a=e-1;a>=0&&128==(192&t[a]);)a--;return a<0||0===a?e:a+oe[t[a]]>e?a:e}},ue=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0},fe=Object.prototype.toString,ce=0,ge=-1,pe=0,be=8;H.prototype.push=function(t,e){var a,n,r=this.strm,i=this.options.chunkSize;if(this.ended)return!1;n=e===~~e?e:!0===e?4:0,"string"==typeof t?r.input=de.string2buf(t):"[object ArrayBuffer]"===fe.call(t)?r.input=new Uint8Array(t):r.input=t,r.next_in=0,r.avail_in=r.input.length;do{if(0===r.avail_out&&(r.output=new M.Buf8(i),r.next_out=0,r.avail_out=i),1!==(a=se.deflate(r,n))&&a!==ce)return this.onEnd(a),this.ended=!0,!1;0!==r.avail_out&&(0!==r.avail_in||4!==n&&2!==n)||("string"===this.options.to?this.onData(de.buf2binstring(M.shrinkBuf(r.output,r.next_out))):this.onData(M.shrinkBuf(r.output,r.next_out)))}while((r.avail_in>0||0===r.avail_out)&&1!==a);return 4===n?(a=se.deflateEnd(this.strm),this.onEnd(a),this.ended=!0,a===ce):2!==n||(this.onEnd(ce),r.avail_out=0,!0)},H.prototype.onData=function(t){this.chunks.push(t)},H.prototype.onEnd=function(t){t===ce&&("string"===this.options.to?this.result=this.chunks.join(""):this.result=M.flattenChunks(this.chunks)),this.chunks=[],this.err=t,this.msg=this.strm.msg};var ve=function(t){return"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charAt(t)},we="undefined"!=typeof top&&top.btoa||function(t){for(var e=[],a=0,n=t.length,r=0,i=0;i<n;++i)3===(a+=1)&&(a=0),r=t.charCodeAt(i),0===a?e.push(ve(63&(t.charCodeAt(i-1)<<2|r>>6)),ve(63&r)):1===a?e.push(ve(r>>2&63)):e.push(ve(63&(t.charCodeAt(i-1)<<4|r>>4))),i===n-1&&a>0&&e.push(ve(r<<(3-a<<1)&63));if(a)for(;a<3;)a+=1,e.push("=");return e.join("")},me=function(t){var e=function(t,e){var a=new H(e);if(a.push(t,!0),a.err)throw a.msg||yt[a.err];return a.result}(JSON.stringify(t),{to:"string"});return we(e)},ye="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)},ke={f:0,r:0,w:0,h:0},ze={rId:0,ts:0,cts:0,brVD:[],brR:[],bI:[],mT:[],kT:[],aT:[],tT:[],sign:""};try{e.getSystemInfo({success:function(t){var e=t.pixelRatio,a=t.windowWidth,n=t.windowHeight;ke.r=e,ke.w=a,ke.h=n}})}catch(a){}module.exports={i:function(t){ke.f=t},m:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.touches,a=t.changedTouches,n=a&&a[0]||e&&e[0];if(n){var r=n.clientX,i=void 0===r?0:r,s=n.clientY,h=void 0===s?0:s,l=e&&e.length||a&&a.length||0;ze.mT=[i+","+h].concat(ze.mT.slice(0,29)),ze.tT=[i+","+h+","+l].concat(ze.tT.slice(0,29))}},t:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.detail,a=e&&e.x||0,n=e&&e.y||0;ze.aT=[a+","+n+",view"].concat(ze.aT.slice(0,29))},r:function(t){!function(){if(ze.rId=ke.f,0===ze.ts&&(ze.ts=Date.now()),0===ze.brVD.length||0===ze.brVD[0]||0===ze.brVD[1]){var t=ke.r,e=ke.w,a=ke.h,n=[Math.round(t*e),Math.round(t*a)];ze.brVD=[e,a],ze.brR=[n,n,24,24]}}();var e="",a="";try{var n=getCurrentPages(),r=n.length;e=n[r-1].__route__,r>1&&(a=n[r-2].__route__)}catch(t){}var i="";try{i=function(t){var e=[];return Object.keys(t).sort().forEach((function(a){var n=t[a];"_token"!==a&&(n&&"object"===(void 0===n?"undefined":ye(n))&&(n=JSON.stringify(n)),e.push(a+"="+n))})),me(e.join("&"))}(t)}catch(t){}ze.sign=i,ze.cts=Date.now(),ze.bI=[e,a];try{return me(ze)}catch(t){return""}}}}();
},{isPage:false,isComponent:false,currentFile:'flight/utils/rohr-1.0.1.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/utils/service/cookie.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/typeof"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1});exports.default={getAllCookie:function(){var e={};try{e=t.getStorageSync("cookie"),e=JSON.parse(e)}catch(t){e={}}return e},saveCookie:function(e){var o=!1;try{t.setStorageSync("cookie",e),o=!0}catch(e){o=!1}return o},getCookie:function(e){var t,o=this.getAllCookie();return o.hasOwnProperty(e)&&(t=o[e]),t},setCookie:function(t,o){var r=this.getAllCookie();switch(e(t)){case"object":for(var i in t)t.hasOwnProperty(i)&&(r[i]=t[i]);break;case"string":!1!=!o&&(r[t]=o)}return this.saveCookie(r)},delCookie:function(e){var t=this.getAllCookie();return t.hasOwnProperty(e)&&delete t[e],this.saveCookie(t)},clearCookie:function(){return this.saveCookie({})}};
},{isPage:false,isComponent:false,currentFile:'flight/utils/service/cookie.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/utils/service/storage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/typeof"),t=require("../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../@babel/runtime/helpers/createClass"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1});exports.default=function(){function a(){t(this,a)}return r(a,null,[{key:"set",value:function(e,t){try{n.setStorageSync(e,t)}catch(e){}return this}},{key:"get",value:function(t){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"String",a=null;try{a=n.getStorageSync(t)}catch(e){}return a&&"Object"===r&&"object"!==e(a)&&(a=JSON.parse(a)),a}},{key:"remove",value:function(e){try{n.removeStorageSync(e)}catch(e){}return this}},{key:"clear",value:function(){try{n.clearStorageSync()}catch(e){}return this}}]),a}();
},{isPage:false,isComponent:false,currentFile:'flight/utils/service/storage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("flight/utils/throttle.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(e,t){var r=0;return function(){var n=this,u=new Date;u-r>(t||500)&&(e.call(n,arguments),r=u)}};
},{isPage:false,isComponent:false,currentFile:'flight/utils/throttle.js'});$gwx76_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_0 || [];
function gz$gwx76_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_0=true;
var x=['./flight/components/bubble-tip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/components/bubble-tip/index.wxml'] = [$gwx76_XC_0, './flight/components/bubble-tip/index.wxml'];else __wxAppCode__['flight/components/bubble-tip/index.wxml'] = $gwx76_XC_0( './flight/components/bubble-tip/index.wxml' );
	;__wxRoute = "flight/components/bubble-tip/index";__wxRouteBegin = true;__wxAppCurrentFile__="flight/components/bubble-tip/index.js";define("flight/components/bubble-tip/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{bubbles:{type:Array,value:[]},showNumber:{type:Number,value:4},bubbleHeight:{type:Number,value:50},bubbleGapHeight:{type:Number,value:10}},lifetimes:{},methods:{catchTouchMove:function(){return!1}}});
},{isPage:false,isComponent:true,currentFile:'flight/components/bubble-tip/index.js'});require("flight/components/bubble-tip/index.js");$gwx76_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_1 || [];
function gz$gwx76_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_1=true;
var x=['./flight/components/carousel/carousel.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/components/carousel/carousel.wxml'] = [$gwx76_XC_1, './flight/components/carousel/carousel.wxml'];else __wxAppCode__['flight/components/carousel/carousel.wxml'] = $gwx76_XC_1( './flight/components/carousel/carousel.wxml' );
	;__wxRoute = "flight/components/carousel/carousel";__wxRouteBegin = true;__wxAppCurrentFile__="flight/components/carousel/carousel.js";define("flight/components/carousel/carousel.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{text:"疫情期间减少非必要出行，避峰错峰出行，做好疫情防护，降低在途风险。"},properties:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'flight/components/carousel/carousel.js'});require("flight/components/carousel/carousel.js");$gwx76_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_2 || [];
function gz$gwx76_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'close'])
Z([1,true])
Z([a,[3,'mask position-'],[[7],[3,'positionType']]])
Z([[7],[3,'animation']])
Z([3,'stopBubble'])
Z([a,[3,'modal-'],z[2][2],[3,'-default']])
Z(z[0])
Z([3,'header-close'])
Z([3,'https://p0.meituan.net/travelcube/22aec58d9c7bc9e5cbd7fde153e01b9d2004.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_2=true;
var x=['./flight/components/common-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_2_1()
var lY=_mz(z,'view',['bindtap',0,'catchtouchmove',1,'class',1],[],e,s,gg)
var aZ=_mz(z,'view',['animation',3,'catchtap',1,'class',2],[],e,s,gg)
var t1=_mz(z,'image',['bindtap',6,'class',1,'src',2],[],e,s,gg)
_(aZ,t1)
var e2=_n('slot')
_(aZ,e2)
_(lY,aZ)
_(r,lY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/components/common-modal/index.wxml'] = [$gwx76_XC_2, './flight/components/common-modal/index.wxml'];else __wxAppCode__['flight/components/common-modal/index.wxml'] = $gwx76_XC_2( './flight/components/common-modal/index.wxml' );
	;__wxRoute = "flight/components/common-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="flight/components/common-modal/index.js";define("flight/components/common-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1});Component({properties:{visible:{type:Boolean,default:!1},title:{type:String,default:""},positionType:{type:String,default:""}},data:{animation:{}},ready:function(){this.disableMaskScroll(),this.startAnimation(0)},methods:{close:function(){var n=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n.startAnimation(400),setTimeout((function(){return n.triggerEvent("close")}),100);case 2:case"end":return t.stop()}}),e)})))()},stopBubble:function(){},disableMaskScroll:function(){},startAnimation:function(t){var e=n.createAnimation({duration:100,timingFunction:"linear",delay:0});e.translateY(t).step(),this.setData({animation:e})}}});
},{isPage:false,isComponent:true,currentFile:'flight/components/common-modal/index.js'});require("flight/components/common-modal/index.js");$gwx76_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_3 || [];
function gz$gwx76_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClickCancel'])
Z([3,'handleClickConfirm'])
Z([3,'width: 575rpx'])
Z([[7],[3,'show']])
Z([[7],[3,'slotOption']])
Z([[7],[3,'textCancel']])
Z([[7],[3,'textOk']])
Z([3,'body'])
Z([3,'guardian-form'])
Z([3,'clearInput'])
Z([3,'clear-input'])
Z([3,'guardian.name'])
Z([[2,'==='],[[6],[[6],[[7],[3,'guardian']],[3,'name']],[3,'length']],[1,0]])
Z([3,'https://p0.meituan.net/travelcube/5ce39677257791c4da0de1d0b3dd0445904.png'])
Z(z[9])
Z(z[10])
Z([3,'guardian.cardnum'])
Z([[2,'==='],[[6],[[6],[[7],[3,'guardian']],[3,'cardnum']],[3,'length']],[1,0]])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_3=true;
var x=['./flight/components/guardian-modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_3_1()
var o4=_mz(z,'modal',['bind:click-cancel',0,'bind:click-confirm',1,'modalStyle',1,'show',2,'slotOption',3,'textCancel',4,'textOk',5],[],e,s,gg)
var x5=_n('view')
_rz(z,x5,'slot',7,e,s,gg)
var o6=_n('view')
_rz(z,o6,'class',8,e,s,gg)
var f7=_mz(z,'image',['bindtap',9,'class',1,'data-key',2,'hidden',3,'src',4],[],e,s,gg)
_(o6,f7)
var c8=_mz(z,'image',['bindtap',14,'class',1,'data-key',2,'hidden',3,'src',4],[],e,s,gg)
_(o6,c8)
_(x5,o6)
_(o4,x5)
_(r,o4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/components/guardian-modal/modal.wxml'] = [$gwx76_XC_3, './flight/components/guardian-modal/modal.wxml'];else __wxAppCode__['flight/components/guardian-modal/modal.wxml'] = $gwx76_XC_3( './flight/components/guardian-modal/modal.wxml' );
	;__wxRoute = "flight/components/guardian-modal/modal";__wxRouteBegin = true;__wxAppCurrentFile__="flight/components/guardian-modal/modal.js";define("flight/components/guardian-modal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/defineProperty"),a=e(require("../../common/utils")),r=e(require("../../common/request/request")),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1}),i=getApp();Component({properties:{show:{type:Boolean,value:!1},title:{type:String,value:""},textCancel:{type:String,value:""},textOk:{type:String,value:""},text:{type:String,value:""},requestValue:{type:Object,value:{}}},data:{slotOption:{body:!0},guardian:{},nameError:"",cardnumError:""},methods:{handleClickCancel:function(){this.triggerEvent("click-cancel")},handleClickConfirm:function(){this.validation()&&this.addGuardian()},addGuardian:function(){var e=this,t={cardtype:0,cardnum:this.data.guardian.cardnum,name:this.data.guardian.name},a=JSON.stringify(t),u={flightDate:this.data.requestValue.flightDate,passengerCardId:this.data.requestValue.passengerCardId,guardian:a},d={appId:i.globalData.appid,versionName:"8.0",userId:i.globalData.userId,deviceId:i.globalData.uuid,category:i.globalData.sysInfo.platform};(0,r.default)("addGuardian",{data:u,dataType:"application/x-www-form-urlencoded; charset=utf-8",query:d,method:"POST",extractData:!1,showLoading:!1,showCodeError:!1}).then((function(t){t.data;var a=t.apicode;switch(Number(a)){case 1e4:e.triggerEvent("click-confirm");break;default:var r=t.msg?t.msg:"实名认证失败, 请稍后再试";n.showToast({icon:"none",title:r})}})).catch((function(){n.showToast({icon:"none",title:"实名认证失败, 请重试"})}))},validation:function(){var e=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return 0===e.length?"监护人姓名不能为空":/^[\u2E80-\u9FFF]+$/.test(e.toUpperCase())?0===e.indexOf("VIP")||0===e.indexOf("VVIP")?"姓名不能以“vip”“vvip”开头":0===e.indexOf("/")||e.lastIndexOf("/")===e.length-1?"姓名不能以“/”开头或结尾":e.length>20?"姓名超过了20个汉字":"":"请输入中文"}(this.data.guardian.name),t=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(0===e.length)return"身份证号码不能为空";if(18!==e.length)return"身份证号码长度错误";if(a.default.test(e,"hasChinese"))return"身份证中不能含有中文";if(!a.default.test(e,"number")){var t=e.replace(/x$/,"");if(t=t.replace(/X$/,""),!a.default.test(t,"number"))return"身份证中有不能识别的字符"}return a.default.test(e,"personId")?"":"身份证号码格式错误，请仔细校对"}(this.data.guardian.cardnum);return this.setData({nameError:e}),this.setData({cardnumError:t}),!e&&!t},handleInput:function(e){var a=e.target.dataset.key,r=e.detail.value;this.setData(t({},a,r))},clearInput:function(e){var t={};t[e.target.dataset.key]="",this.setData(t)},clearCardNumError:function(){this.setData({cardnumError:""})},clearNameError:function(){this.setData({nameError:""})}}});
},{isPage:false,isComponent:true,currentFile:'flight/components/guardian-modal/modal.js'});require("flight/components/guardian-modal/modal.js");$gwx76_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_4 || [];
function gz$gwx76_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wx-popup'])
Z([[7],[3,'hideFlag']])
Z([[7],[3,'receiveSucess']])
Z([[2,'==='],[[7],[3,'receiveSucess']],[1,false]])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_4=true;
var x=['./flight/components/image-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_4_1()
var o0=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,2,e,s,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(o0,oBB)
if(_oz(z,3,e,s,gg)){oBB.wxVkey=1
}
cAB.wxXCkey=1
oBB.wxXCkey=1
_(r,o0)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/components/image-popup/index.wxml'] = [$gwx76_XC_4, './flight/components/image-popup/index.wxml'];else __wxAppCode__['flight/components/image-popup/index.wxml'] = $gwx76_XC_4( './flight/components/image-popup/index.wxml' );
	;__wxRoute = "flight/components/image-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="flight/components/image-popup/index.js";define("flight/components/image-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{multipleSlots:!0},properties:{receiveSucess:{type:Boolean,default:!0}},data:{hideFlag:!0,img1:"https://p1.meituan.net/travelcube/0efccbf2902c6f83beb2d88196b05ec357058.png",img2:"https://p0.meituan.net/travelcube/df0ff100811402a0ab27c39a0817235357514.png",share_img:"https://p0.meituan.net/travelcube/1a4455c6d1ae1e10afe517199e360c785957.png",ok_img:"https://p0.meituan.net/travelcube/e72d13ecdfc369f7c29aa2651331b7175181.png",twice_img:"https://p0.meituan.net/travelcube/4709f54d895beb86b5fcd453af53ac898230.png"},methods:{showPopup:function(){this.setData({hideFlag:!this.data.hideFlag})},_share:function(){this.triggerEvent("share")},_ok:function(){this.triggerEvent("ok")},_twice:function(){this.triggerEvent("twice")}}});
},{isPage:false,isComponent:true,currentFile:'flight/components/image-popup/index.js'});require("flight/components/image-popup/index.js");$gwx76_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_5 || [];
function gz$gwx76_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'handleTouchMove'])
Z([3,'modal-backdrop'])
Z([3,'modal'])
Z([[7],[3,'modalStyle']])
Z([[6],[[7],[3,'slotOption']],[3,'body']])
Z([3,'body'])
Z([3,'modal-content'])
Z([[7],[3,'title']])
Z([[2,'&&'],[[7],[3,'message']],[[2,'>'],[[6],[[7],[3,'message']],[3,'length']],[1,120]]])
Z([3,'modal-message modal-message-scroll'])
Z([3,'1'])
Z([[7],[3,'message']])
Z([[2,'&&'],[[7],[3,'messageList']],[[6],[[7],[3,'messageList']],[3,'length']]])
Z([[6],[[7],[3,'slotOption']],[3,'footer']])
Z([3,'footer'])
Z([[7],[3,'textCancel']])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_5=true;
var x=['./flight/components/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_5_1()
var aDB=_v()
_(r,aDB)
if(_oz(z,0,e,s,gg)){aDB.wxVkey=1
var tEB=_mz(z,'view',['catch:touchmove',1,'class',1],[],e,s,gg)
var eFB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,5,e,s,gg)){bGB.wxVkey=1
var xIB=_n('slot')
_rz(z,xIB,'name',6,e,s,gg)
_(bGB,xIB)
}
else{bGB.wxVkey=2
var oJB=_n('view')
_rz(z,oJB,'class',7,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,8,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,9,e,s,gg)){cLB.wxVkey=1
var oNB=_mz(z,'scroll-view',['class',10,'scrollY',1],[],e,s,gg)
_(cLB,oNB)
}
else if(_oz(z,12,e,s,gg)){cLB.wxVkey=2
}
var hMB=_v()
_(oJB,hMB)
if(_oz(z,13,e,s,gg)){hMB.wxVkey=1
}
fKB.wxXCkey=1
cLB.wxXCkey=1
cLB.wxXCkey=3
hMB.wxXCkey=1
_(bGB,oJB)
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,14,e,s,gg)){oHB.wxVkey=1
var cOB=_n('slot')
_rz(z,cOB,'name',15,e,s,gg)
_(oHB,cOB)
}
else{oHB.wxVkey=2
var oPB=_v()
_(oHB,oPB)
if(_oz(z,16,e,s,gg)){oPB.wxVkey=1
}
oPB.wxXCkey=1
}
bGB.wxXCkey=1
bGB.wxXCkey=3
oHB.wxXCkey=1
_(tEB,eFB)
_(aDB,tEB)
}
aDB.wxXCkey=1
aDB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/components/modal/modal.wxml'] = [$gwx76_XC_5, './flight/components/modal/modal.wxml'];else __wxAppCode__['flight/components/modal/modal.wxml'] = $gwx76_XC_5( './flight/components/modal/modal.wxml' );
	;__wxRoute = "flight/components/modal/modal";__wxRouteBegin = true;__wxAppCurrentFile__="flight/components/modal/modal.js";define("flight/components/modal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{multipleSlots:!0},properties:{externalStyle:{type:String,value:""},modalStyle:{type:String,value:""},title:{type:String,value:""},message:{type:String,value:""},messageList:{type:Array,value:[]},show:{type:Boolean,value:!1},textCancel:{type:String,value:""},textOk:{type:String,value:""},slotOption:{type:Object,value:{body:!1,footer:!1}}},data:{someData:{}},methods:{onClickCancel:function(){this.triggerEvent("click-cancel")},onClickConfirm:function(){this.triggerEvent("click-confirm")},onClickBackground:function(){this.triggerEvent("click-background")},handleTouchMove:function(){}}});
},{isPage:false,isComponent:true,currentFile:'flight/components/modal/modal.js'});require("flight/components/modal/modal.js");$gwx76_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_6 || [];
function gz$gwx76_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'false'])
Z([3,'flight-container'])
Z([[7],[3,'isScrollY']])
Z(z[0])
Z([3,'header-image'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'imgUrl']],[3,'head_img']])
Z([3,'receive-container'])
Z([3,'carousel-main'])
Z([3,'rightshow-img'])
Z([3,'img1'])
Z(z[5])
Z([[6],[[7],[3,'imgUrl']],[3,'img1']])
Z([3,'img2'])
Z(z[5])
Z([[6],[[7],[3,'imgUrl']],[3,'img2']])
Z([3,'rightshow-image'])
Z(z[5])
Z([[6],[[7],[3,'imgUrl']],[3,'rightshow_img']])
Z([3,'guess-image'])
Z(z[5])
Z([[6],[[7],[3,'imgUrl']],[3,'guess_img']])
Z([3,'footer-image'])
Z(z[5])
Z([[6],[[7],[3,'imgUrl']],[3,'foot_img']])
Z([3,'_ok'])
Z([3,'_share'])
Z([3,'image-popup'])
Z([[7],[3,'receiveSucess']])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_6=true;
var x=['./flight/pages/activity-diseaseInsurance/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_6_1()
var aRB=_mz(z,'scroll-view',['bounces',0,'class',1,'scrollY',1,'showScrollbar',2],[],e,s,gg)
var tSB=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(aRB,tSB)
var eTB=_n('view')
_rz(z,eTB,'class',7,e,s,gg)
var bUB=_n('carousel')
_rz(z,bUB,'class',8,e,s,gg)
_(eTB,bUB)
var oVB=_n('view')
_rz(z,oVB,'class',9,e,s,gg)
var xWB=_mz(z,'image',['class',10,'mode',1,'src',2],[],e,s,gg)
_(oVB,xWB)
var oXB=_mz(z,'image',['class',13,'mode',1,'src',2],[],e,s,gg)
_(oVB,oXB)
_(eTB,oVB)
_(aRB,eTB)
var fYB=_mz(z,'image',['class',16,'mode',1,'src',2],[],e,s,gg)
_(aRB,fYB)
var cZB=_mz(z,'image',['class',19,'mode',1,'src',2],[],e,s,gg)
_(aRB,cZB)
var h1B=_mz(z,'image',['class',22,'mode',1,'src',2],[],e,s,gg)
_(aRB,h1B)
var o2B=_mz(z,'image-popup',['bind:ok',25,'bind:share',1,'id',2,'receiveSucess',3],[],e,s,gg)
_(aRB,o2B)
_(r,aRB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/activity-diseaseInsurance/index.wxml'] = [$gwx76_XC_6, './flight/pages/activity-diseaseInsurance/index.wxml'];else __wxAppCode__['flight/pages/activity-diseaseInsurance/index.wxml'] = $gwx76_XC_6( './flight/pages/activity-diseaseInsurance/index.wxml' );
	;__wxRoute = "flight/pages/activity-diseaseInsurance/index";__wxRouteBegin = true;__wxAppCurrentFile__="flight/pages/activity-diseaseInsurance/index.js";define("flight/pages/activity-diseaseInsurance/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),a=require("../../common/api"),i=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,c=(require("../../config/config.js"),require("../../common/util.js")),s=(require("./lxstat.js"),getApp());i({data:{param:{userId:"",uuId:"",token:"",source:"WX",entrance:-1},isScrollY:!0,receiveSucess:!1,imgUrl:{head_img:"https://p0.meituan.net/travelcube/197448c4d18d2307dd5008c12228dc01468019.png",carousel_img:"https://p1.meituan.net/travelcube/a39ba2fa40d8032afeab1ce09a29ef8c5794.png",img1:"https://p0.meituan.net/travelcube/68e21d4c9c1330d0fe22684c8ed4cd7349650.png",img2:"https://p1.meituan.net/travelcube/51fced41e4eb8d66d8db4f47b607798e37216.png",rightshow_img:"https://p0.meituan.net/travelcube/b493a076f57836debb290f5cdb85f5ee67768.png",guess_img:"https://p0.meituan.net/travelcube/f9a2aa3259ac61fdb86b11f594ee9775146286.png",foot_img:"https://p0.meituan.net/travelcube/17633150c08b7315ff886359fbf95d8180245.png",btn_img:"https://p0.meituan.net/travelcube/bc5c0739ce331409d41d830dcc3cc6ee8055.png",sucess_img:"https://p1.meituan.net/travelcube/0efccbf2902c6f83beb2d88196b05ec357058.png",twice_img:"https://p0.meituan.net/travelcube/df0ff100811402a0ab27c39a0817235357514.png"},activity_title:"新冠肺炎保障金",activity_time:"活动时间：2021年1月28日-2021年3月31日",receive_btn_text:"免费领取",notice_text:"美团购买机票/火车票时选中对应权益可享有对应保障"},clickReceive:function(){var i=this;return t(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:s.login().then((function(){i.getRiskInfo();var e=s.globalData,t=e.token,c=e.userId;if(t&&c){var o={userId:c,uuId:s.globalData.uuid,token:t,source:"WX",entrance:-1};i.setData({param:o}),console.warn("param:",i.data.param),a.api.diseaseInsuranceStatus(o).then((function(e){e&&"0"===e.code?(i.setData({receiveSucess:!0}),i.showPopup()):e&&"2"===e.code?(i.setData({receiveSucess:!1}),i.showPopup()):n.wx.showToast({icon:"none",title:e.msg?e.msg:"网络异常，请稍后重试"})})).catch((function(e){console.warn(e)}))}})).catch((function(){n.wx.showToast({icon:"none",title:"网络异常，请稍后重试"})}));case 1:case"end":return e.stop()}}),t)})))()},getRiskInfo:function(){c.getRiskParams().then((function(e){}))},onReady:function(){this.popup=this.selectComponent("#image-popup")},setScroll:function(){this.setData({isScrollY:this.popup.data.hideFlag}),console.warn(this.data.isScrollY)},showPopup:function(){this.popup.showPopup(),this.setScroll()},_share:function(){this.popup.showPopup(),this.setScroll(),n.wx.onShareAppMessage((function(){return console.log("进入分享回调函数"),{imageUrl:"https://p0.meituan.net/travelcube/197448c4d18d2307dd5008c12228dc01468019.png",title:"领最高20万防疫保障",path:"flight/pages/activity-diseaseInsurance/index"}}))},_ok:function(){this.popup.showPopup(),this.setScroll()},onShareAppMessage:function(){return console.log("进入分享回调函数"),{imageUrl:"https://p0.meituan.net/travelcube/197448c4d18d2307dd5008c12228dc01468019.png",title:"领最高20万防疫保障",path:"flight/pages/activity-diseaseInsurance/index"}}});
},{isPage:true,isComponent:true,currentFile:'flight/pages/activity-diseaseInsurance/index.js'});require("flight/pages/activity-diseaseInsurance/index.js");$gwx76_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_7 || [];
function gz$gwx76_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMyEvent'])
Z([3,'false'])
Z([3,'flight-container'])
Z([3,'true'])
Z(z[1])
Z([3,'clickRude'])
Z([3,'rude'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'imgUrl']],[3,'rude']])
Z([3,'aspectFit'])
Z([[6],[[6],[[7],[3,'imgUrl']],[3,'pop_views']],[[12],[[6],[[7],[3,'randomModule']],[3,'getRandomInt']],[[5],[1,2]]]])
Z([3,'height: 56rpx; width: 318rpx'])
Z([3,'record-scroll-bg-view'])
Z(z[0])
Z(z[1])
Z([3,'record-scroll-view'])
Z(z[3])
Z(z[3])
Z(z[1])
Z([[2,'&&'],[[7],[3,'helpRecordList']],[[2,'==='],[[6],[[7],[3,'helpRecordList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'helpRecordList']],[[2,'>='],[[6],[[7],[3,'helpRecordList']],[3,'length']],[1,5]]])
Z([3,'handleCloseModal'])
Z([3,'width: 575rpx'])
Z([[7],[3,'modalVisible']])
Z([[7],[3,'slotOption']])
Z([3,'modal-body'])
Z([3,'body'])
Z([3,'banner-img'])
Z(z[7])
Z([[6],[[7],[3,'imgUrl']],[3,'modal_top']])
Z([3,'img-bgd modal-middle-content'])
Z([a,[3,'background-image: url('],[[6],[[7],[3,'imgUrl']],[3,'modal_middle']],[3,')']])
Z([[7],[3,'rewardTitle']])
Z([[7],[3,'rewardDes']])
Z(z[3])
Z(z[1])
Z([a,[3,'height: '],[[7],[3,'voucherScrollHeight']],[3,'rpx']])
Z([3,'modal-btn-box'])
Z([[2,'||'],[[2,'==='],[[7],[3,'alertType']],[1,1]],[[2,'==='],[[7],[3,'alertType']],[1,3]]])
Z([[7],[3,'rewardBtnText']])
Z([[2,'||'],[[2,'==='],[[7],[3,'alertType']],[1,0]],[[2,'==='],[[7],[3,'alertType']],[1,2]]])
Z([[7],[3,'leftRewardBtnText']])
Z([[7],[3,'rightRewardBtnText']])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_7=true;
var x=['./flight/pages/activity-help/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_7_1()
var o4B=_mz(z,'scroll-view',['bindmyeventfirst',0,'bounces',1,'class',1,'scrollY',2,'showScrollbar',3],[],e,s,gg)
var l5B=_mz(z,'view',['bind:tap',5,'class',1],[],e,s,gg)
var a6B=_mz(z,'image',['mode',7,'src',1],[],e,s,gg)
_(l5B,a6B)
_(o4B,l5B)
var t7B=_mz(z,'image',['mode',9,'src',1,'style',2],[],e,s,gg)
_(o4B,t7B)
var e8B=_n('view')
_rz(z,e8B,'class',12,e,s,gg)
var xAC=_mz(z,'scroll-view',['bindmyeventfirst',13,'bounces',1,'class',2,'enhanced',3,'scrollY',4,'showScrollbar',5],[],e,s,gg)
_(e8B,xAC)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,19,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(e8B,o0B)
if(_oz(z,20,e,s,gg)){o0B.wxVkey=1
}
b9B.wxXCkey=1
o0B.wxXCkey=1
_(o4B,e8B)
var oBC=_mz(z,'modal',['bind:click-background',21,'modalStyle',1,'show',2,'slotOption',3],[],e,s,gg)
var fCC=_mz(z,'view',['class',25,'slot',1],[],e,s,gg)
var cDC=_mz(z,'image',['class',27,'mode',1,'src',2],[],e,s,gg)
_(fCC,cDC)
var hEC=_mz(z,'view',['class',30,'style',1],[],e,s,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,32,e,s,gg)){oFC.wxVkey=1
}
var cGC=_v()
_(hEC,cGC)
if(_oz(z,33,e,s,gg)){cGC.wxVkey=1
}
var oHC=_mz(z,'scroll-view',['scrollY',34,'showScrollbar',1,'style',2],[],e,s,gg)
_(hEC,oHC)
oFC.wxXCkey=1
cGC.wxXCkey=1
_(fCC,hEC)
var lIC=_n('view')
_rz(z,lIC,'class',37,e,s,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,38,e,s,gg)){aJC.wxVkey=1
var eLC=_v()
_(aJC,eLC)
if(_oz(z,39,e,s,gg)){eLC.wxVkey=1
}
eLC.wxXCkey=1
}
var tKC=_v()
_(lIC,tKC)
if(_oz(z,40,e,s,gg)){tKC.wxVkey=1
var bMC=_n('view')
var oNC=_v()
_(bMC,oNC)
if(_oz(z,41,e,s,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(bMC,xOC)
if(_oz(z,42,e,s,gg)){xOC.wxVkey=1
}
oNC.wxXCkey=1
xOC.wxXCkey=1
_(tKC,bMC)
}
aJC.wxXCkey=1
tKC.wxXCkey=1
_(fCC,lIC)
_(oBC,fCC)
_(o4B,oBC)
_(r,o4B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/activity-help/index.wxml'] = [$gwx76_XC_7, './flight/pages/activity-help/index.wxml'];else __wxAppCode__['flight/pages/activity-help/index.wxml'] = $gwx76_XC_7( './flight/pages/activity-help/index.wxml' );
	;__wxRoute = "flight/pages/activity-help/index";__wxRouteBegin = true;__wxAppCurrentFile__="flight/pages/activity-help/index.js";define("flight/pages/activity-help/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,a,n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),o=require("../../common/api"),c=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,s=require("../../config/config.js"),l=require("../../common/util.js"),d=require("./lxstat.js"),p=getApp(),u=0,m=4,h=5,f=11,w=2,g=3,b="none",v="share";c({data:{param:{},slotOption:{body:!0,footer:!0},imgUrl:{bg:"https://p1.meituan.net/travelcube/b85bdda7cae080be5ed6d48680ee872a354447.jpg@80q",help_btn:"https://p0.meituan.net/travelcube/ae10494e36806e040e92172d2457a86e38300.png@595w_80h_80q",modal_top:"https://p0.meituan.net/travelcube/7acb9c9e3ffb46130e3b93379adf3bd479286.png",modal_middle:"https://p0.meituan.net/travelcube/1587af451e3ff80dc6dc7650f27339ed2180.png",modal_bottom:"https://p1.meituan.net/travelcube/e5628d5c5d991aaf6ba08e9c6e6526752900.png",modal_btn:"https://p0.meituan.net/travelcube/95e2cc43e4d18c5ccf2c34836362339b33273.png@479w_111h_80q",rude:"https://p0.meituan.net/travelcube/d5da408275733771dff9947fa0d42a8d6273.png@99w_50h_80q",pop_views:["https://p1.meituan.net/travelcube/10a84e1a654b3f9f75e411fdcdb4d52620529.png@318w_56h_80q","https://p0.meituan.net/travelcube/d8a3908be97fa8f4cca0f9a5dfae777616245.png@283w_56h_80q"],modal_left_btn:"https://p0.meituan.net/travelcube/09454e8b9308aa376b492b38e0f2bdde23323.png@255w_80h_80q",modal_right_btn:"https://p0.meituan.net/travelcube/8ba9a1a0e53a74078a4f4c21c107198019800.png@255w_80h_80q"},popViewIndex:0,modalVisible:!1,canLauchApp:!0,openType:"none",launchAppUrl:"imeituan://www.meituan.com/web?url=".concat(encodeURIComponent(s.config.SpringHomeUrl),"&lch=atraffic_bweixinmini_coperation_d"),flightHomeUrl:"imeituan://www.meituan.com/traffic/homepage?trafficsource=_bhomecateall&type=0&default=1",rewardResultList:[],rewardTitle:"",rewardDes:"",rewardBtnText:"",isHelfSuccess:!1,voucherScrollHeight:0,helpRecordList:[],rewardIntegralValue:0,alertType:g,leftRewardBtnText:"",rightRewardBtnText:"",commandContent:"1国庆出游抽机票立减券❤️复制整条信息，打开👉美团👈 http:/💰kiYjBjYmQyM2Y💰"},onLoad:function(e){d.helpPV();try{this.queryActivityCommand(),e.param=JSON.parse(decodeURIComponent(e.param));var t=b;this.setData({param:e.param,canLauchApp:!0,rewardBtnText:"我也要100元机票立减券",openType:t,launchAppUrl:"imeituan://www.meituan.com/web?url=".concat(encodeURIComponent(s.config.SpringHomeUrl),"&lch=atraffic_bweixinmini_coperation_d"),flightHomeUrl:"imeituan://www.meituan.com/traffic/homepage?trafficsource=_bhomecateall&type=0&default=1"},(function(){this.queryWXRewardList()}))}catch(e){console.log("onLoadError===>",e)}},queryWXRewardList:(a=i(n().mark((function e(){var t=this;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:p.login().then((function(){var e={source:"WX",entrance:-1,userId:t.data.param.cm,uuId:t.data.param.bm,size:50,taskActivityId:t.data.param.activityId,token:t.data.param.token};o.api.queryWXRewardList(e).then((function(e){if(e.code==u){var a=e.pointInfoList||[];t.setData({helpRecordList:a})}})).catch((function(){r.wx.showToast({icon:"none",title:"请求助力记录失败"})}))})).catch((function(){r.wx.showToast({icon:"none",title:"登录失败请重试"})}));case 1:case"end":return e.stop()}}),e)}))),function(){return a.apply(this,arguments)}),queryActivityCommand:(t=i(n().mark((function e(){var t;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t=this,r.wx.request({url:"https://portal-portm.meituan.com/horn",data:{version:"v1",os:"android",from:"ftk_flight_wxapp"},success:function(e){e&&e.data&&e.data.customer&&t.setData({commandContent:e.data.customer.command})},fail:function(){r.wx.showToast({icon:"none",title:"口令请求失败"})}});case 2:case"end":return e.stop()}}),e,this)}))),function(){return t.apply(this,arguments)}),onShareAppMessage:function(){return d.helpShare(),{imageUrl:"https://p0.meituan.net/travelcube/0b59bfe95cfa219df8b0221d1c17fc6a189581.jpg@80q",title:"为我助力领国庆出行礼包，订票享立减",path:"".concat(this.route||this.page.route,"?param=").concat(encodeURIComponent(JSON.stringify(this.data.param)),"&noShow=1")}},clickRude:function(){var e={noshare:1,weburl:s.config.SpringRudeUrl,f_openId:0,f_wxUserInfo:0,f_token:0};r.wx.navigateTo({url:"/index/pages/h5/h5?".concat(l.stringify(e))})},clickHelp:(e=i(n().mark((function e(){var t=this;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:d.helpClick(),p.login().then((function(){var e={},a={nickName:""};l.getRiskParams().then((function(n){e=n,a={nickName:"",avatarUrl:""},t.taskCompleteConfirm(e,a)})).catch((function(){t.taskCompleteConfirm(e,a)}))})).catch((function(){r.wx.showToast({icon:"none",title:"登录失败请重试"})}));case 2:case"end":return e.stop()}}),e)}))),function(){return e.apply(this,arguments)}),taskCompleteConfirm:function(e,t){var a=this,n=Object.assign({},e,{assistUserId:e.userId,assistUuId:e.uuId,source:"WX",entrance:-1,userId:this.data.param.cm,uuId:this.data.param.bm,activityId:this.data.param.activityId,playId:this.data.param.playId,assistWxName:t.nickName,assistAvatarUrl:t.avatarUrl});o.api.taskCompleteConfirm(n).then((function(e){var t=a.data.rewardBtnText,n=a.data.openType,i=a.data.voucherScrollHeight,o=[],c="",s="",l=!1,p=!0,b=g,x="",y="",_=0;if(i=0,e.code==u)if(a.queryWXRewardList(),l=!0,c="助力成功",e.rewardResultList&&e.rewardResultList.length){if(e.rewardResultList.forEach((function(e){0===e.rewardType&&(_+=parseInt(e.rewardValue))})),(o=e.rewardResultList.filter((function(e){return 1==e.rewardType})))&&o.length){s="恭喜你获得",t=a.data.canLauchApp?t:"开心收下";var T=o.length;i=T<=3?188*T+(15*T-1):500}o&&o.length?(b=w,x="我要订机票",y="发起我的助力",d.modalShowMV(3)):(b=g,t="发起我的助力",d.modalShowMV(4))}else b=g,t="发起我的助力",d.modalShowMV(4);else if(e.code==m||e.code==h)c=e.msg||"助力失败",t="发起我的助力";else if(e.code==f)c=e.msg||"助力失败",n=v,t="继续邀请好友";else{p=!1;var C=e.msg||"助力失败请重新试试";r.wx.showToast({icon:"none",title:C})}a.setData({rewardResultList:o,rewardTitle:c,rewardDes:s,rewardBtnText:t,modalVisible:p,openType:n,isHelfSuccess:l,voucherScrollHeight:i,alertType:b,leftRewardBtnText:x,rightRewardBtnText:y,rewardIntegralValue:_})})).catch((function(){r.wx.showToast({icon:"none",title:"助力失败请重新试试"})}))},launchAppError:function(e){console.log("launchAppError==>",JSON.stringify(e)),r.wx.showToast({title:"姿势不对，请前往美团App参与活动",icon:"none"})},launchAppSucc:function(){console.log("launchAppSucc")},handleCloseModal:function(){d.modalCloseMC(),this.setData({modalVisible:!1})},modalBtnClick:function(){if(d.modalBtnClick(this.data.rewardBtnText),this.setData({modalVisible:!1}),this.data.openType===b){var e=this;r.wx.setClipboardData({data:e.data.commandContent,success:function(){e.setData({modalVisible:!1}),r.wx.showToast({title:"口令复制成功，请到美团App使用",icon:"none"})}})}},modalLeftBtnClick:function(){d.modalBtnClick(this.data.leftRewardBtnText),this.setData({modalVisible:!1}),this.data.openType===b&&r.wx.navigateTo({url:"/traffic-home/pages/index/index?default=2"})},modalRightBtnClick:function(){if(d.modalBtnClick(this.data.rightRewardBtnText),this.data.openType===b){var e=this;r.wx.setClipboardData({data:e.data.commandContent,success:function(){e.setData({modalVisible:!1}),r.wx.showToast({title:"口令复制成功，请到美团App使用",icon:"none"})}})}}});
},{isPage:true,isComponent:true,currentFile:'flight/pages/activity-help/index.js'});require("flight/pages/activity-help/index.js");$gwx76_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_8 || [];
function gz$gwx76_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pageContainer'])
Z([[2,'||'],[[2,'!'],[[7],[3,'checkActivityInfoList']]],[[2,'==='],[[6],[[7],[3,'checkActivityInfoList']],[3,'length']],[1,0]]])
Z([3,'noVoucherImage'])
Z([3,'https://p0.meituan.net/travelcube/d8f76b091225f0e37895755491ed93da50962.png'])
Z([3,'couponContainer'])
Z([[6],[[7],[3,'topDesc']],[3,'length']])
Z([3,'key'])
Z([[7],[3,'GROUP_KEYS']])
Z([[2,'&&'],[[6],[[7],[3,'groupedCoupons']],[[7],[3,'key']]],[[2,'>'],[[6],[[6],[[7],[3,'groupedCoupons']],[[7],[3,'key']]],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'groupedCoupons']],[[7],[3,'key']]])
Z([3,'select'])
Z([a,[[2,'?:'],[[6],[[7],[3,'item']],[3,'canUse']],[1,'can-used'],[1,' un-used']],[3,' section']])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'openModal'])
Z([3,'text3'])
Z(z[12])
Z([[7],[3,'key']])
Z([3,'hover'])
Z([3,'rule-icon'])
Z([3,'https://p1.meituan.net/travelcube/2e4402efa76c23410c0c9b09181156b7475.png'])
Z([[7],[3,'iphonex']])
Z([[7],[3,'modalVisible']])
Z([3,'closeModal'])
Z([3,'half'])
Z([3,'使用规则'])
Z([[6],[[7],[3,'modalData']],[3,'activityRuleDesc']])
Z([3,'modal-rule'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'title']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_8=true;
var x=['./flight/pages/coupon-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_8_1()
var fQC=_n('view')
_rz(z,fQC,'class',0,e,s,gg)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,1,e,s,gg)){cRC.wxVkey=1
var hSC=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(cRC,hSC)
}
else{cRC.wxVkey=2
var oTC=_n('view')
_rz(z,oTC,'class',4,e,s,gg)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,5,e,s,gg)){cUC.wxVkey=1
}
var aXC=_v()
_(oTC,aXC)
var tYC=function(b1C,eZC,o2C,gg){
var o4C=_v()
_(o2C,o4C)
if(_oz(z,8,b1C,eZC,gg)){o4C.wxVkey=1
var f5C=_v()
_(o4C,f5C)
var c6C=function(o8C,h7C,c9C,gg){
var lAD=_mz(z,'view',['bindtap',10,'class',1,'data-index',2,'data-param',3],[],o8C,h7C,gg)
var aBD=_mz(z,'view',['catchtap',14,'class',1,'data-index',2,'data-key',3,'hoverClass',4],[],o8C,h7C,gg)
var tCD=_mz(z,'image',['class',19,'src',1],[],o8C,h7C,gg)
_(aBD,tCD)
_(lAD,aBD)
_(c9C,lAD)
return c9C
}
f5C.wxXCkey=4
_2z(z,9,c6C,b1C,eZC,gg,f5C,'item','index','')
}
o4C.wxXCkey=1
o4C.wxXCkey=3
return o2C
}
aXC.wxXCkey=4
_2z(z,7,tYC,e,s,gg,aXC,'key','index','')
var oVC=_v()
_(oTC,oVC)
if(_oz(z,21,e,s,gg)){oVC.wxVkey=1
}
var lWC=_v()
_(oTC,lWC)
if(_oz(z,22,e,s,gg)){lWC.wxVkey=1
var eDD=_mz(z,'common-modal',['bind:close',23,'positionType',1,'title',2],[],e,s,gg)
var bED=_v()
_(eDD,bED)
var oFD=function(oHD,xGD,fID,gg){
var hKD=_n('view')
_rz(z,hKD,'class',27,oHD,xGD,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,28,oHD,xGD,gg)){oLD.wxVkey=1
}
var cMD=_v()
_(hKD,cMD)
if(_oz(z,29,oHD,xGD,gg)){cMD.wxVkey=1
}
oLD.wxXCkey=1
cMD.wxXCkey=1
_(fID,hKD)
return fID
}
bED.wxXCkey=2
_2z(z,26,oFD,e,s,gg,bED,'item','index','')
_(lWC,eDD)
}
cUC.wxXCkey=1
oVC.wxXCkey=1
lWC.wxXCkey=1
lWC.wxXCkey=3
_(cRC,oTC)
}
cRC.wxXCkey=1
cRC.wxXCkey=3
cRC.wxXCkey=3
_(r,fQC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/coupon-list/index.wxml'] = [$gwx76_XC_8, './flight/pages/coupon-list/index.wxml'];else __wxAppCode__['flight/pages/coupon-list/index.wxml'] = $gwx76_XC_8( './flight/pages/coupon-list/index.wxml' );
	;__wxRoute = "flight/pages/coupon-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="flight/pages/coupon-list/index.js";define("flight/pages/coupon-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=e(require("../order-form/utils/calculate")),s=e(require("../order-form/utils/select-voucher")),n=e(require("../order-form/utils/constant")),c=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1}),o=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,u=getApp(),l={data:{GROUP_TYPE:n.default.GroupType,GROUP_TYPE_NAME:{voucherList:"优惠券",discountList:"立减活动"},GROUP_KEYS:["voucherList","discountList"],iphonex:!1,orderFormData:{},checkActivityInfoList:[],modalVisible:!1,modalData:{},topDesc:[],groupedCoupons:{},selectedActivityNums:0},onLoad:function(){this.setIsIos();var e=getApp().globalData,t=e.orderFormData,a=e.checkActivityInfoList;this.setData({orderFormData:t,checkActivityInfoList:a}),a&&0!==a.length&&(this.setTopDesc(a),this.starCalculateCanUse(a))},setIsIos:function(){var e=this;return i(a().mark((function t(){var i;return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i="android"===u.globalData.sysInfo.platform.toLowerCase()?"android":"iphone",e.setData({iphonex:"ios"===i});case 2:case"end":return t.stop()}}),t)})))()},setTopDesc:function(e){var t=e.filter((function(e){return e.topDesc})).map((function(e){return e.topDesc}));this.setData({topDesc:t.length?t[0].split("\n"):[]})},starCalculateCanUse:function(e){var t=this,a=this.data.orderFormData,i=s.default.parseActivityList(e),n=e.map((function(e){var r=s.default.getAllVouchesCheckRuleReasonListByItemAndState(e,a,i,e.activityType);return e.disable&&(e.allDisableTips=e.disableTips),e.allDisableTips=s.default.setReasonList(r,e),e.canUse=t.canUsed(e),e})),c=r.default.groupByType(n),o=this.renderSelectedActivityNums(n);this.setData({checkActivityInfoList:n,groupedCoupons:c,selectedActivityNums:o})},canUsed:function(e){return!e.allDisableTips||!e.allDisableTips.length},renderCheckClass:function(e){return e.selected?"checked":"unChecked"},renderSelectedActivityNums:function(e){return e.filter((function(e){return e.selected})).length||0},select:function(e){var t=e.currentTarget.dataset.param;if(this.canUsed(t)){t.selected=!t.selected;var a=this.data.checkActivityInfoList,i=a.findIndex((function(e){return s.default.newVouchesEqual(e,t)}));a.splice(i,1,t),this.starCalculateCanUse(a)}},calculatePrices:function(e){return e.filter((function(e){return e.selected})).reduce((function(e,t){return e+Number(t.couponAmount||0)}),0)},confirm:function(){var e=this.data,t=e.checkActivityInfoList,a=e.orderFormData,i=getApp();i.globalData.couponPriceValue=r.default.getDiscount(t,a),i.globalData.checkActivityInfoList=t,c.navigateBack({delta:1})},getRuleDesc:function(e){var t=e?e.split("\n"):[];return t&&t.map((function(e){return/(\<title\>)*(\<\/title\>)/.test(e)?{type:"title",text:e.replace(/\<title\>|\<\/title\>/g,"")||""}:{type:"content",text:e||""}}))},openModal:function(e){var a=e.currentTarget.dataset.key,i=e.currentTarget.dataset.index,r=this.data.groupedCoupons[a][i];this.setData({modalVisible:!0,modalData:t(t({},r),{},{activityRuleDesc:this.getRuleDesc(r.activityRuleDesc)})})},closeModal:function(){this.setData({modalVisible:!1})}};o(Object.assign(l));
},{isPage:true,isComponent:true,currentFile:'flight/pages/coupon-list/index.js'});require("flight/pages/coupon-list/index.js");$gwx76_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_9 || [];
function gz$gwx76_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([[8],'isLoaded',[[7],[3,'isLoaded']]])
Z([3,'loading'])
Z([[9],[[10],[[7],[3,'currentDate']]],[[8],'isLoaded',[[7],[3,'isLoaded']]]])
Z([3,'switch-date'])
Z([[2,'!'],[[7],[3,'isLoaded']]])
Z([[9],[[9],[[9],[[8],'apicode',[[7],[3,'apicode']]],[[8],'flightList',[[7],[3,'flightList']]]],[[8],'msg',[[7],[3,'msg']]]],[[8],'resultStatus',[[7],[3,'resultStatus']]]])
Z([3,'no-data'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'flightList']],[3,'length']],[1,0]],[[2,'!'],[[7],[3,'isLoaded']]]])
Z([[8],'flightList',[[7],[3,'flightList']]])
Z([3,'list'])
Z(z[8])
Z([[10],[[7],[3,'screen']]])
Z([3,'filter'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_9=true;
var x=['./flight/pages/list/index.wxml','template/list.wxml','template/list-nodata.wxml','template/switch-date.wxml','template/list-filter.wxml','../../platform/loading/loading.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_9_1()
var lOD=e_[x[0]].i
_ai(lOD,x[1],e_,x[0],1,1)
_ai(lOD,x[2],e_,x[0],1,36)
_ai(lOD,x[3],e_,x[0],1,78)
_ai(lOD,x[4],e_,x[0],1,120)
_ai(lOD,x[5],e_,x[0],1,162)
var aPD=_n('view')
_rz(z,aPD,'class',0,e,s,gg)
var oTD=_v()
_(aPD,oTD)
var xUD=_oz(z,2,e,s,gg)
var oVD=_gd(x[0],xUD,e_,d_)
if(oVD){
var fWD=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
oTD.wxXCkey=3
oVD(fWD,fWD,oTD,gg)
gg.f=cur_globalf
}
else _w(xUD,x[0],1,246)
var cXD=_v()
_(aPD,cXD)
var hYD=_oz(z,4,e,s,gg)
var oZD=_gd(x[0],hYD,e_,d_)
if(oZD){
var c1D=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
cXD.wxXCkey=3
oZD(c1D,c1D,cXD,gg)
gg.f=cur_globalf
}
else _w(hYD,x[0],1,301)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,5,e,s,gg)){tQD.wxVkey=1
var o2D=_v()
_(tQD,o2D)
var l3D=_oz(z,7,e,s,gg)
var a4D=_gd(x[0],l3D,e_,d_)
if(a4D){
var t5D=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
o2D.wxXCkey=3
a4D(t5D,t5D,o2D,gg)
gg.f=cur_globalf
}
else _w(l3D,x[0],1,378)
}
var eRD=_v()
_(aPD,eRD)
if(_oz(z,8,e,s,gg)){eRD.wxVkey=1
var e6D=_v()
_(eRD,e6D)
var b7D=_oz(z,10,e,s,gg)
var o8D=_gd(x[0],b7D,e_,d_)
if(o8D){
var x9D=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
e6D.wxXCkey=3
o8D(x9D,x9D,e6D,gg)
gg.f=cur_globalf
}
else _w(b7D,x[0],1,485)
}
var bSD=_v()
_(aPD,bSD)
if(_oz(z,11,e,s,gg)){bSD.wxVkey=1
var o0D=_v()
_(bSD,o0D)
var fAE=_oz(z,13,e,s,gg)
var cBE=_gd(x[0],fAE,e_,d_)
if(cBE){
var hCE=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
o0D.wxXCkey=3
cBE(hCE,hCE,o0D,gg)
gg.f=cur_globalf
}
else _w(fAE,x[0],1,586)
}
tQD.wxXCkey=1
eRD.wxXCkey=1
bSD.wxXCkey=1
_(r,aPD)
lOD.pop()
lOD.pop()
lOD.pop()
lOD.pop()
lOD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4],x[5]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/list/index.wxml'] = [$gwx76_XC_9, './flight/pages/list/index.wxml'];else __wxAppCode__['flight/pages/list/index.wxml'] = $gwx76_XC_9( './flight/pages/list/index.wxml' );
	;__wxRoute = "flight/pages/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="flight/pages/list/index.js";define("flight/pages/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=t(require("../../common/request/request")),a=t(require("./list-filter")),i=t(require("../../common/utils")),r=t(require("../../utils/service/storage")),s=t(require("../../utils/qs.js")),o=t(require("./switch-date")),n=t(require("./lxstat")),d=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1}),c=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,u=["10011","10012","10018"],l=["10020","10021","10022","10023","10024","10030","10014"],h={data:{flightList:[],screen:{isPrice:!0,isStart:!1},currentDate:{startDate:{}},apicode:"",isLoaded:!0,msg:"",calendarPrice:[],isPageShow:!1,queryid:"",flightAuthToken:"",departCode:"",arriveCode:"",resultStatus:"",searchTime:"",originDate:""},onLoad:function(t){d.hideShareMenu(),d.setNavigationBarTitle({title:decodeURIComponent(t.fromCity)+" ⇀ "+decodeURIComponent(t.toCity)});var e=this;this.setData({departCode:t.fromCityCode,arriveCode:t.toCityCode,date:t.startDate,originDate:t.startDate},(function(){t.startDate&&e.initCurrentCalendar({startDate:i.default.dateCustomFormat(t.startDate,"MM.dd")})}))},onShow:function(){n.default.pv(),this.data.isPageShow&&this.updateSearchParams(),this.setData({isPageShow:!0})},updateSearchParams:function(){var t=r.default.get("date.flight","String").chosenStart||"";t&&t.dateStr&&(this.setData({isLoaded:!0}),this.initCurrentCalendar({startDate:i.default.dateCustomFormat(t.dateStr,"MM.dd")}))},getList:function(){var t=this;this.setData({isLoaded:!0,flightList:[]});var a={cityId:"",departCode:this.data.departCode,arriveCode:this.data.arriveCode,date:this.data.currentDate.startDate.customDay,versionName:"9.0",cabinType:"1",sortType:"1"};return(0,e.default)("list",{data:a,extractData:!1,showLoading:!1,showCodeError:!1}).then((function(e){t.setData({isLoaded:!1});var a=[],i=e.data||[],r="",s=e.msg;u.indexOf(e.apicode)>-1&&i.flightList&&i.flightList.length>0?(r="noResult",s="本次航班暂无报价，请选择其他航班"):l.indexOf(e.apicode)>-1?r="noResult":"10000"!==e.apicode||i.flightList?"10006"===e.apicode||"10001"===e.apicode?(s="出错了，请刷新重试",r="noResult"):a=i.flightList||[]:(r="noResult",s="本次航班暂无报价，请选择其他航班"),a.length>0&&(a=a.filter((function(t){return 1!==t.isSlf}))),n.default.flightStatusView(a.length?1:0),t.setData({flightList:a,apicode:e.apicode,msg:s,queryid:i.queryid,flightAuthToken:i.flightAuthToken,resultStatus:r,searchTime:(new Date).getTime()}),t.selectPriceHandler()})).catch((function(){t.setData({resultStatus:"noNetwork"})}))},clickFlightHandler:function(t){var e=this;if(0!==this.data.flightList.length)if(n.default.flightCellClick(),this.isTimeout())d.showModal({confirmText:"重新搜索",content:"航班信息可能已过期，请重新搜索",showCancel:!1,confirmColor:"#F24E4C",success:function(t){t.confirm&&e.getList()}});else{var a=t.currentTarget.dataset.item,i={departCn:a.depart,arriveCn:a.arrive,depart:a.departairportcode,arrive:a.arriveairportcode,date:this.data.currentDate.startDate.customDay,week:this.data.currentDate.startDate.customTip,departTime:a.departtime,arriveTime:a.arrivetime,departAirpot:a.departairport2+a.departstation,arriveAirport:a.arriveairport2+a.arrivestation,ac:a.companyShortName,fn:a.fn,shareFn:a.sharefn,is_shared:a.is_shared,sharecomany:a.sharecomany,airplaneType:a.planetypeinfo,punctuality:a.punctual_rate,hasMeal:a.hasfood,flightToken:this.data.flightAuthToken,queryId:this.data.queryid,flightInfoId:a.flightInfoId,tripType:0,flightType:a.flightType,stops:a.stops[0]&&a.stops[0].stop_city||"",mealMessage:a.mealMessage};d.navigateTo({url:"../ota/index?"+s.default.stringify(i)})}},isTimeout:function(){return(new Date).getTime()-this.data.searchTime>36e6},selectStartHandler:function(){var t=this;n.default.sortTimeClick();var e=this.data.screen;if(!e.isStart)if(this.isTimeout())d.showModal({confirmText:"重新搜索",content:"航班信息可能已过期，请重新搜索",showCancel:!1,confirmColor:"#F24E4C",success:function(e){e.confirm&&t.getList()}});else{e.isStart=!0,e.isPrice=!1;var i=a.default.sort(this.data);this.setData({screen:e,flightList:i})}},pageReload:function(){this.getList()},selectPriceHandler:function(){var t=this;n.default.sortPriceClick();var e=this.data.screen;if(!e.isPrice)if(this.isTimeout())d.showModal({confirmText:"重新搜索",content:"航班信息可能已过期，请重新搜索",showCancel:!1,confirmColor:"#F24E4C",success:function(e){e.confirm&&t.getList()}});else{e.isStart=!1,e.isPrice=!0;var i=a.default.sort(this.data);this.setData({flightList:i,screen:e})}},changeDate:function(t){var e=t.currentTarget.dataset.index;this.initCurrentCalendar({startDate:i.default.dateCustomFormat(e,"MM.dd")})},onHide:function(){n.default.pd()},onUnload:function(){n.default.pd()}};c(Object.assign(h,o.default));
},{isPage:true,isComponent:true,currentFile:'flight/pages/list/index.js'});require("flight/pages/list/index.js");$gwx76_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_10 || [];
function gz$gwx76_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([[6],[[7],[3,'priceModules']],[3,'length']])
Z([3,'priceModule'])
Z([[7],[3,'priceModules']])
Z([[6],[[7],[3,'priceModule']],[3,'items']])
Z([3,'flex'])
Z([3,'margin: 0 90rpx 30rpx;'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'tag']],[[6],[[6],[[7],[3,'item']],[3,'tag']],[3,'desc']]],[[6],[[6],[[7],[3,'item']],[3,'tag']],[3,'value']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'subItems']],[[6],[[6],[[7],[3,'item']],[3,'subItems']],[3,'length']]])
Z(z[5])
Z([3,'https://p0.meituan.net/travelcube/102093f370fedd40945dac7b72e1ff69367.png'])
Z([3,'width: 12rpx; height: 8rpx; margin-left:49rpx'])
Z([3,'subItem'])
Z([[6],[[7],[3,'item']],[3,'subItems']])
Z([[6],[[7],[3,'subItem']],[3,'mark']])
Z([3,'close'])
Z([3,'order-detail-close'])
Z([3,'https://p0.meituan.net/travelcube/c9732cebc4e03d8d6c1720b89bd176f2528.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_10=true;
var x=['./flight/pages/order-detail-price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_10_1()
var cEE=_n('view')
_rz(z,cEE,'class',0,e,s,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,1,e,s,gg)){oFE.wxVkey=1
var lGE=_v()
_(oFE,lGE)
var aHE=function(eJE,tIE,bKE,gg){
var xME=_v()
_(bKE,xME)
var oNE=function(cPE,fOE,hQE,gg){
var cSE=_mz(z,'view',['class',5,'style',1],[],cPE,fOE,gg)
var oTE=_v()
_(cSE,oTE)
if(_oz(z,7,cPE,fOE,gg)){oTE.wxVkey=1
}
var lUE=_v()
_(cSE,lUE)
if(_oz(z,8,cPE,fOE,gg)){lUE.wxVkey=1
var aVE=_n('view')
_rz(z,aVE,'class',9,cPE,fOE,gg)
var tWE=_mz(z,'image',['src',10,'style',1],[],cPE,fOE,gg)
_(aVE,tWE)
var eXE=_v()
_(aVE,eXE)
var bYE=function(x1E,oZE,o2E,gg){
var c4E=_v()
_(o2E,c4E)
if(_oz(z,14,x1E,oZE,gg)){c4E.wxVkey=1
}
c4E.wxXCkey=1
return o2E
}
eXE.wxXCkey=2
_2z(z,13,bYE,cPE,fOE,gg,eXE,'subItem','index','')
_(lUE,aVE)
}
oTE.wxXCkey=1
lUE.wxXCkey=1
lUE.wxXCkey=3
_(hQE,cSE)
return hQE
}
xME.wxXCkey=4
_2z(z,4,oNE,eJE,tIE,gg,xME,'item','index','')
return bKE
}
lGE.wxXCkey=4
_2z(z,3,aHE,e,s,gg,lGE,'priceModule','index','')
}
var h5E=_mz(z,'image',['bindtap',15,'class',1,'src',2],[],e,s,gg)
_(cEE,h5E)
oFE.wxXCkey=1
oFE.wxXCkey=3
_(r,cEE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/order-detail-price/index.wxml'] = [$gwx76_XC_10, './flight/pages/order-detail-price/index.wxml'];else __wxAppCode__['flight/pages/order-detail-price/index.wxml'] = $gwx76_XC_10( './flight/pages/order-detail-price/index.wxml' );
	;__wxRoute = "flight/pages/order-detail-price/index";__wxRouteBegin = true;__wxAppCurrentFile__="flight/pages/order-detail-price/index.js";define("flight/pages/order-detail-price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1});(0,require("../../../npm/@mtfe/archer/dist/es6/index.js").page)({data:{authorize:!1,price:null,priceModules:[],orderAmount:0},onLoad:function(r){e.hideShareMenu();try{var t=JSON.parse(decodeURIComponent(r.param));if(t){var o=t.priceModules,n=t.orderAmount;this.setData({priceModules:o,orderAmount:n})}}catch(e){}},onReachBottom:function(){},onPullDownRefresh:function(){},close:function(){e.navigateBack()}});
},{isPage:true,isComponent:true,currentFile:'flight/pages/order-detail-price/index.js'});require("flight/pages/order-detail-price/index.js");$gwx76_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_11 || [];
function gz$gwx76_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'resultStatus']],[1,'normal']])
Z([[2,'?:'],[[7],[3,'modalVisible']],[1,'not-scroll'],[1,'page']])
Z([[6],[[7],[3,'order']],[3,'rrDesc']])
Z([3,'closeModal'])
Z([a,[3,'modal swipe-modal '],[[2,'?:'],[[7],[3,'showModal']],[1,'show'],[1,'']]])
Z([3,'close-icon'])
Z([3,'https://p0.meituan.net/travelcube/c9732cebc4e03d8d6c1720b89bd176f2528.png'])
Z([[6],[[7],[3,'order']],[3,'status']])
Z([3,'order-status'])
Z([[7],[3,'expirationTimeString']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'order']],[3,'status']],[3,'tips']],[[2,'!=='],[[6],[[6],[[7],[3,'order']],[3,'status']],[3,'state']],[1,'待付款']]])
Z([[6],[[6],[[7],[3,'order']],[3,'status']],[3,'orderId']])
Z([[6],[[7],[3,'order']],[3,'flight']])
Z([3,'order-flight'])
Z([3,'https://p1.meituan.net/travelcube/01ffeba9e1d333382ad531a03bb7935c170.png'])
Z([3,'order-flight__goto'])
Z([3,'order-flight__goto-item flex'])
Z([3,'https://p1.meituan.net/travelcube/20b34bea7aee2868cf03ccebeb8ec29b506.png'])
Z([[6],[[6],[[7],[3,'order']],[3,'flight']],[3,'flightDynamics']])
Z([3,'status'])
Z([[2,'||'],[[6],[[6],[[7],[3,'order']],[3,'flight']],[3,'company']],[[6],[[6],[[7],[3,'order']],[3,'flight']],[3,'fn']]])
Z([[6],[[6],[[7],[3,'order']],[3,'flight']],[3,'planeType']])
Z([[6],[[6],[[7],[3,'order']],[3,'flight']],[3,'seatSpace']])
Z([[6],[[6],[[7],[3,'order']],[3,'flight']],[3,'isMeal']])
Z([3,'https://p0.meituan.net/travelcube/5c40c9fc7987d6a96df2640a466dab531171.png'])
Z(z[2])
Z([[6],[[7],[3,'order']],[3,'traveller']])
Z([3,'handleCloseModal'])
Z([3,'handelClickCancel'])
Z([3,'handelClickConfirm'])
Z([3,'true'])
Z([[6],[[7],[3,'mergePay']],[3,'message']])
Z([[7],[3,'modalVisible']])
Z([[2,'||'],[[6],[[7],[3,'payOnly']],[3,'content']],[1,'单独支付']])
Z([[2,'||'],[[6],[[7],[3,'payMerge']],[3,'content']],[1,'合并支付']])
Z([[6],[[7],[3,'mergePay']],[3,'title']])
Z([[2,'==='],[[7],[3,'resultStatus']],[1,'noResult']])
Z(z[36])
Z([3,'no-data-image'])
Z([3,'https://p1.meituan.net/codeman/2342d9d8ea85a0fbcd1323a5d65b608c41914.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_11=true;
var x=['./flight/pages/order-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_11_1()
var c7E=_v()
_(r,c7E)
if(_oz(z,0,e,s,gg)){c7E.wxVkey=1
var l9E=_n('view')
_rz(z,l9E,'class',1,e,s,gg)
var a0E=_v()
_(l9E,a0E)
if(_oz(z,2,e,s,gg)){a0E.wxVkey=1
var xEF=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var oFF=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(xEF,oFF)
_(a0E,xEF)
}
var tAF=_v()
_(l9E,tAF)
if(_oz(z,7,e,s,gg)){tAF.wxVkey=1
var fGF=_n('view')
_rz(z,fGF,'class',8,e,s,gg)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,9,e,s,gg)){cHF.wxVkey=1
}
var hIF=_v()
_(fGF,hIF)
if(_oz(z,10,e,s,gg)){hIF.wxVkey=1
}
var oJF=_v()
_(fGF,oJF)
if(_oz(z,11,e,s,gg)){oJF.wxVkey=1
}
cHF.wxXCkey=1
hIF.wxXCkey=1
oJF.wxXCkey=1
_(tAF,fGF)
}
var eBF=_v()
_(l9E,eBF)
if(_oz(z,12,e,s,gg)){eBF.wxVkey=1
var cKF=_n('view')
_rz(z,cKF,'class',13,e,s,gg)
var oLF=_n('image')
_rz(z,oLF,'src',14,e,s,gg)
_(cKF,oLF)
var lMF=_n('view')
_rz(z,lMF,'class',15,e,s,gg)
var aNF=_n('view')
_rz(z,aNF,'class',16,e,s,gg)
var ePF=_n('image')
_rz(z,ePF,'src',17,e,s,gg)
_(aNF,ePF)
var tOF=_v()
_(aNF,tOF)
if(_oz(z,18,e,s,gg)){tOF.wxVkey=1
}
tOF.wxXCkey=1
_(lMF,aNF)
var bQF=_n('view')
_rz(z,bQF,'class',19,e,s,gg)
var oRF=_v()
_(bQF,oRF)
if(_oz(z,20,e,s,gg)){oRF.wxVkey=1
}
var xSF=_v()
_(bQF,xSF)
if(_oz(z,21,e,s,gg)){xSF.wxVkey=1
}
var oTF=_v()
_(bQF,oTF)
if(_oz(z,22,e,s,gg)){oTF.wxVkey=1
}
var fUF=_v()
_(bQF,fUF)
if(_oz(z,23,e,s,gg)){fUF.wxVkey=1
}
oRF.wxXCkey=1
xSF.wxXCkey=1
oTF.wxXCkey=1
fUF.wxXCkey=1
_(lMF,bQF)
var cVF=_n('image')
_rz(z,cVF,'src',24,e,s,gg)
_(lMF,cVF)
_(cKF,lMF)
_(eBF,cKF)
}
var bCF=_v()
_(l9E,bCF)
if(_oz(z,25,e,s,gg)){bCF.wxVkey=1
}
var oDF=_v()
_(l9E,oDF)
if(_oz(z,26,e,s,gg)){oDF.wxVkey=1
}
var hWF=_mz(z,'modal',['bind:click-background',27,'bind:click-cancel',1,'bind:click-confirm',2,'catchtouchmove',3,'messageList',4,'show',5,'textCancel',6,'textOk',7,'title',8],[],e,s,gg)
_(l9E,hWF)
a0E.wxXCkey=1
a0E.wxXCkey=3
tAF.wxXCkey=1
eBF.wxXCkey=1
eBF.wxXCkey=3
bCF.wxXCkey=1
oDF.wxXCkey=1
_(c7E,l9E)
}
var o8E=_v()
_(r,o8E)
if(_oz(z,36,e,s,gg)){o8E.wxVkey=1
var oXF=_v()
_(o8E,oXF)
if(_oz(z,37,e,s,gg)){oXF.wxVkey=1
var cYF=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
_(oXF,cYF)
}
oXF.wxXCkey=1
oXF.wxXCkey=3
}
c7E.wxXCkey=1
c7E.wxXCkey=3
o8E.wxXCkey=1
o8E.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/order-detail/index.wxml'] = [$gwx76_XC_11, './flight/pages/order-detail/index.wxml'];else __wxAppCode__['flight/pages/order-detail/index.wxml'] = $gwx76_XC_11( './flight/pages/order-detail/index.wxml' );
	;__wxRoute = "flight/pages/order-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="flight/pages/order-detail/index.js";define("flight/pages/order-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var r=e(require("../../common/request/request")),a=e(require("./lxstat")),i=e(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),n=e(require("./utils/dateFormat")),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1});(0,require("../../../npm/@mtfe/archer/dist/es6/index.js").page)({data:{authorize:!1,expirationTime:0,expirationTimeString:"",showModal:!1,order:null,orderid:"",fromSource:"",modalVisible:!1,mergePay:{},payOnly:{},payMerge:{},resultStatus:"normal"},onLoad:function(e){o.hideShareMenu(),this.setData({orderid:e.orderid,fromSource:e.fromSource||""}),this.getOrderDetail()},getOrderDetail:function(){var e=this;return(0,r.default)("orderDetail",{data:{token:getApp().globalData.token,userid:getApp().globalData.userId,version_name:"8.2.0",orderid:e.data.orderid}}).then((function(t){e.setData(e.resolveData(t)),e.calculateTime()})).catch((function(){e.setData({resultStatus:"noResult"})}))},onReachBottom:function(){},onPullDownRefresh:function(){},resolveData:function(e){var r=e.traveller.contact,a=[];a[0]=r.phonenum.slice(0,3),a[1]=r.phonenum.slice(3,7),a[2]=r.phonenum.slice(7),r.phoneNumber=a.join(" ");var i={totalPrice:0,orderRealAmount:e.order.orderRealAmount,adultcount:0,adultprice:Number(e.order.price.adultprice),adultairportfee:Number(e.order.price.adultairportfee),childcount:0,childprice:Number(e.order.price.childprice)||Number(e.order.price.adultprice),childairportfee:Number(e.order.price.childairportfee)||Number(e.order.price.adultairportfee),insuranceAaiPrice:0,insuranceFdiPrice:0};e.traveller.passenger.forEach((function(e){0===Number(e.type)?(i.adultcount++,i.totalPrice+=i.adultprice+i.adultairportfee):(i.childcount++,i.totalPrice+=i.childprice+i.childairportfee),i.insuranceAaiPrice=e.insurance.aai&&Number(e.insurance.aai.insurancePrice),i.insuranceFdiPrice=e.insurance.fdi&&Number(e.insurance.fdi.insurancePrice),i.totalPrice+=i.insuranceAaiPrice+i.insuranceFdiPrice}));var o=[];e.order.buttons.forEach((function(e){3!==Number(e.type)&&4!==Number(e.type)||o.push(e)})),o.sort((function(e,t){return Number(e.type)<Number(t.type)?1:-1}));var l=e.ota.rrDesc?e.ota.rrDesc.title:"",d="";d=l&&l.length?l.includes("说明")?l.replace("说明","及附加产品说明"):"".concat(l,"及附加产品说明"):"附加产品说明";var c={priceDetail:e.order.priceDetail,status:{orderId:e.order.orderId,tips:e.order.orderStatusTips,time:e.order.expirationTime,state:e.order.status,buttons:o},price:i,flight:{date:e.flight.departDate,week:n.default.weekFormat(e.flight.departDate,"ee"),depart:e.flight.depart,arrive:e.flight.arrive,departTime:e.flight.departTime,arriveTime:e.flight.arriveTime,departAirport:e.flight.departAirport,arriveAirport:e.flight.arriveAirport,departStation:e.flight.departStation,arriveStation:e.flight.arriveStation,flightDynamics:e.flight.flightDynamics,company:e.flight.company,fn:e.flight.fn,planeType:e.flight.planeType,seatSpace:e.flight.seatSpace,isMeal:e.flight.isMeal},rrDesc:t(t({},e.ota.rrDesc),{},{descTitle:d}),traveller:{passengers:e.traveller&&e.traveller.passenger?e.traveller.passenger.map((function(e){var t=[];return t[0]=e.cardNum.slice(0,6),t[1]=e.cardNum.slice(6,14),t[2]=e.cardNum.slice(14),e.cardNumber=t.join(" "),e})):[],contact:r}},u=0;if(c.status.time){var s=Date.parse(new Date)/1e3;u=c.status.time-s}return{expirationTime:u,order:c,resultStatus:"normal"}},calculateTime:function(){var e=this;if(this.data.expirationTime>0){var t=this.data.expirationTime-1,r=parseInt(t/60,10)+"分"+t%60+"秒";this.setData({expirationTime:t,expirationTimeString:r}),setTimeout((function(){e.calculateTime()}),1e3)}else this.setData({expirationTime:"",expirationTimeString:""})},priceDetail:function(){a.default.priceDetailClick(),o.navigateTo({url:"/flight/pages/order-detail-price/index?param=".concat(encodeURIComponent(JSON.stringify(this.data.order.priceDetail)))})},onButton:function(e){var t=this;if(3===e.target.dataset.type)return(0,r.default)("getPayparams",{data:{openId:getApp().globalData.openId,appId:getApp().globalData.appid,token:getApp().globalData.token,userid:getApp().globalData.userId,version_name:"8.2.0",orderid:t.data.order.status.orderId}}).then((function(e){if(e.mergePay){if(2==e.mergePay.buttons.length){var r=e.mergePay.buttons[0],a=e.mergePay.buttons[1];t.setData({payOnly:r,payMerge:a,modalVisible:!0,mergePay:e.mergePay})}}else t.pay(e.pay.payParameter)})).catch((function(){t.getOrderDetail()}));4===e.target.dataset.type&&o.showModal({confirmColor:"#F2414C",cancelText:"不取消",confirmText:"取消订单",content:"确定取消订单?",success:function(e){if(e.confirm)return(0,r.default)("cancelFlightOrder",{data:{orderid:t.data.order.status.orderId,userId:getApp().globalData.userId}}).then((function(){t.setData({expirationTime:0,expirationTimeString:""}),t.getOrderDetail()})).catch((function(){}))}})},handleCloseModal:function(){this.setData({modalVisible:!1,mergePay:{},payMerge:{},payOnly:{}})},handelClickConfirm:function(){if(this.data.payMerge){var e=this.data.payMerge.pay.payParameter;this.pay(e),this.handleCloseModal()}},handelClickCancel:function(){if(this.data.payOnly){var e=this.data.payOnly.pay.payParameter;this.pay(e),this.handleCloseModal()}},pay:function(e){var r=this;o.requestPayment(t(t({},e),{},{success:function(){r.getOrderDetail()},fail:function(){r.getOrderDetail()}}))},openModal:function(){a.default.refundInfoClick(),this.setData({showModal:!0})},closeModal:function(){this.setData({showModal:!1})},onShow:function(){a.default.pv()},onHide:function(){a.default.pd()},onUnload:function(){a.default.pd(),"traffic_order_list"===this.data.fromSource&&i.default.emit("traffic_reopen_order_list")}});
},{isPage:true,isComponent:true,currentFile:'flight/pages/order-detail/index.js'});require("flight/pages/order-detail/index.js");$gwx76_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_12 || [];
function gz$gwx76_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([[8],'isLoaded',[[7],[3,'showLoading']]])
Z([3,'loading'])
Z([[8],'isNoNetwork',[[7],[3,'isNoNetwork']]])
Z([3,'no-data'])
Z([[7],[3,'showLayout']])
Z([[9],[[9],[[9],[[9],[[8],'closeFlightDetail',[[7],[3,'closeFlightDetail']]],[[8],'flightDetailVisible',[[7],[3,'flightDetailVisible']]]],[[10],[[6],[[7],[3,'flightDetail']],[3,'flight']]]],[[8],'flightDate',[[7],[3,'flightDate']]]],[[8],'punctual_rate',[[7],[3,'punctual_rate']]]])
Z([3,'modal-flight-detail'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'closeOrderDetail',[[7],[3,'closeOrderDetail']]],[[8],'orderDetailVisible',[[7],[3,'orderDetailVisible']]]],[[8],'checkedPassengerInfo',[[7],[3,'checkedPassengerInfo']]]],[[10],[[7],[3,'flightDetail']]]],[[8],'isAaiBought',[[7],[3,'isAaiBought']]]],[[8],'isFdiBought',[[7],[3,'isFdiBought']]]],[[8],'toggleOrderDetail',[[7],[3,'toggleOrderDetail']]]],[[8],'adultPrice',[[7],[3,'adultPrice']]]],[[8],'discountDetail',[[7],[3,'discountDetail']]]])
Z([3,'modal-order-detail'])
Z([[9],[[9],[[8],'tabList',[[7],[3,'tabList']]],[[8],'currentIndex',[[7],[3,'currentIndex']]]],[[8],'flightDetail',[[7],[3,'flightDetail']]]])
Z([3,'modal-swiper'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'passengerListVisible',[[7],[3,'passengerListVisible']]],[[8],'passengerList',[[7],[3,'passengerList']]]],[[8],'passengers',[[7],[3,'passengers']]]],[[8],'checkPassenger',[[7],[3,'checkPassenger']]]],[[8],'closePassengerList',[[7],[3,'closePassengerList']]]],[[8],'addPassenger',[[7],[3,'addPassenger']]]],[[8],'editPassenger',[[7],[3,'editPassenger']]]],[[8],'cardTypeMap',[[7],[3,'cardTypeMap']]]],[[8],'passengerTypeEnum',[[7],[3,'passengerTypeEnum']]]])
Z([3,'modal-passenger-list'])
Z([[7],[3,'pageVisible']])
Z([3,'order-form-page'])
Z([3,'base-tag inline-block float-right'])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'flightDetail']],[3,'ota']],[3,'rrDesc']],[3,'rrDetail']],[[6],[[6],[[6],[[6],[[7],[3,'flightDetail']],[3,'ota']],[3,'rrDesc']],[3,'rrDetail']],[3,'length']]])
Z([[7],[3,'hasChildTicket']])
Z([3,'openPassengerList'])
Z([3,'text checkbox'])
Z([3,'https://p1.meituan.net/travelcube/9fc15bb0c224db9a6a4f7cdc070b60a01165.png'])
Z([[7],[3,'passengerList']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([3,'selected-passenger'])
Z([3,'delSelectedPassenger'])
Z([3,'label'])
Z(z[23])
Z([3,'swipe'])
Z([[2,'!=='],[[7],[3,'index']],[[7],[3,'currentPassengerIndex']]])
Z([3,'https://p0.meituan.net/travelcube/b0f50ac35026388082cb325e8280a0b7375.png'])
Z([3,'https://p0.meituan.net/travelcube/b945a8e5a67514ce9c4c16521df7717a378.png'])
Z([[2,'==='],[[7],[3,'index']],[[7],[3,'currentPassengerIndex']]])
Z([[7],[3,'hasAai']])
Z([3,'order-form'])
Z([3,'openInsurance'])
Z([3,'icon'])
Z([3,'aai-info'])
Z([3,'https://p0.meituan.net/travelcube/52cf849999d5714db5678469263ef6e1582.png'])
Z([3,'toggleInsuranceBought'])
Z(z[20])
Z([3,'aai'])
Z([[7],[3,'isAaiBought']])
Z([3,'https://p0.meituan.net/travelcube/50de7e1d775a189123bf0b03f5252773761.png'])
Z([3,'https://p0.meituan.net/travelcube/3e17093491fcc38f023b06ff9f231418431.png'])
Z([[7],[3,'hasFdi']])
Z(z[35])
Z(z[36])
Z(z[37])
Z([3,'fdi-info'])
Z(z[39])
Z(z[40])
Z(z[20])
Z([3,'fdi'])
Z([[7],[3,'isFdiBought']])
Z(z[44])
Z(z[45])
Z([[9],[[9],[[8],'couponPriceValue',[[7],[3,'couponPriceValue']]],[[8],'maxCanUsedCount',[[7],[3,'maxCanUsedCount']]]],[[10],[[7],[3,'couponData']]]])
Z([3,'coupon'])
Z(z[37])
Z([3,'https://p1.meituan.net/travelcube/ae31e2ec159f8c2909f93930336404a0650.png'])
Z([3,'order-hint bottom-fix'])
Z([3,'toggleAgreed'])
Z([3,'inline-block'])
Z([[7],[3,'isAgreed']])
Z(z[37])
Z([3,'https://p0.meituan.net/travelcube/038416d4b0a6efeef4df5f4bd37f7b65935.png'])
Z(z[37])
Z([3,'https://p1.meituan.net/travelcube/40cba9accbc082ee8f6014c74269dde0919.png'])
Z([3,'bold inline-block'])
Z(z[43])
Z(z[55])
Z([[2,'||'],[[7],[3,'isAaiBought']],[[7],[3,'isFdiBought']]])
Z([3,'price'])
Z([[7],[3,'discountPrice']])
Z([3,'toggleOrderDetail'])
Z(z[37])
Z([[6],[[7],[3,'checkedPassengerInfo']],[3,'amount']])
Z([[7],[3,'guardianModalVisible']])
Z([3,'handleClickCancel'])
Z([3,'handleClickConfirm'])
Z([3,'width: 575rpx'])
Z([[7],[3,'addGuardianRequestValue']])
Z(z[79])
Z([[6],[[7],[3,'addGuardianRequestValue']],[3,'text']])
Z([3,'取消'])
Z([3,'确认并购票'])
Z([3,'温馨提示'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_12=true;
var x=['./flight/pages/order-form/index.wxml','template/modal-flight-detail.wxml','template/modal-order-detail.wxml','template/modal-swiper/index.wxml','template/modal-passenger-list.wxml','template/no-data.wxml','template/coupon.wxml','../../platform/loading/loading.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_12_1()
var l1F=_n('view')
_rz(z,l1F,'class',0,e,s,gg)
var a2F=e_[x[0]].i
_ai(a2F,x[1],e_,x[0],1,32)
_ai(a2F,x[2],e_,x[0],1,82)
_ai(a2F,x[3],e_,x[0],1,131)
_ai(a2F,x[4],e_,x[0],1,180)
_ai(a2F,x[5],e_,x[0],1,231)
_ai(a2F,x[6],e_,x[0],1,269)
_ai(a2F,x[7],e_,x[0],1,306)
var o6F=_v()
_(l1F,o6F)
var x7F=_oz(z,2,e,s,gg)
var o8F=_gd(x[0],x7F,e_,d_)
if(o8F){
var f9F=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
o6F.wxXCkey=3
o8F(f9F,f9F,o6F,gg)
gg.f=cur_globalf
}
else _w(x7F,x[0],1,370)
var c0F=_v()
_(l1F,c0F)
var hAG=_oz(z,4,e,s,gg)
var oBG=_gd(x[0],hAG,e_,d_)
if(oBG){
var cCG=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
c0F.wxXCkey=3
oBG(cCG,cCG,c0F,gg)
gg.f=cur_globalf
}
else _w(hAG,x[0],1,428)
var t3F=_v()
_(l1F,t3F)
if(_oz(z,5,e,s,gg)){t3F.wxVkey=1
}
var oDG=_v()
_(l1F,oDG)
var lEG=_oz(z,7,e,s,gg)
var aFG=_gd(x[0],lEG,e_,d_)
if(aFG){
var tGG=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
oDG.wxXCkey=3
aFG(tGG,tGG,oDG,gg)
gg.f=cur_globalf
}
else _w(lEG,x[0],1,527)
var eHG=_v()
_(l1F,eHG)
var bIG=_oz(z,9,e,s,gg)
var oJG=_gd(x[0],bIG,e_,d_)
if(oJG){
var xKG=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
eHG.wxXCkey=3
oJG(xKG,xKG,eHG,gg)
gg.f=cur_globalf
}
else _w(bIG,x[0],1,665)
var oLG=_v()
_(l1F,oLG)
var fMG=_oz(z,11,e,s,gg)
var cNG=_gd(x[0],fMG,e_,d_)
if(cNG){
var hOG=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
oLG.wxXCkey=3
cNG(hOG,hOG,oLG,gg)
gg.f=cur_globalf
}
else _w(fMG,x[0],1,861)
var oPG=_v()
_(l1F,oPG)
var cQG=_oz(z,13,e,s,gg)
var oRG=_gd(x[0],cQG,e_,d_)
if(oRG){
var lSG=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
oPG.wxXCkey=3
oRG(lSG,lSG,oPG,gg)
gg.f=cur_globalf
}
else _w(cQG,x[0],1,938)
var e4F=_v()
_(l1F,e4F)
if(_oz(z,14,e,s,gg)){e4F.wxVkey=1
var aTG=_n('view')
_rz(z,aTG,'class',15,e,s,gg)
var bWG=_n('view')
_rz(z,bWG,'class',16,e,s,gg)
var oXG=_v()
_(bWG,oXG)
if(_oz(z,17,e,s,gg)){oXG.wxVkey=1
}
var xYG=_v()
_(bWG,xYG)
if(_oz(z,18,e,s,gg)){xYG.wxVkey=1
}
oXG.wxXCkey=1
xYG.wxXCkey=1
_(aTG,bWG)
var oZG=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var f1G=_n('image')
_rz(z,f1G,'src',21,e,s,gg)
_(oZG,f1G)
_(aTG,oZG)
var c2G=_v()
_(aTG,c2G)
var h3G=function(c5G,o4G,o6G,gg){
var a8G=_v()
_(o6G,a8G)
if(_oz(z,24,c5G,o4G,gg)){a8G.wxVkey=1
var t9G=_n('view')
_rz(z,t9G,'class',25,c5G,o4G,gg)
var bAH=_mz(z,'view',['bindtap',26,'class',1,'data-index',2,'data-type',3],[],c5G,o4G,gg)
var oBH=_v()
_(bAH,oBH)
if(_oz(z,30,c5G,o4G,gg)){oBH.wxVkey=1
var xCH=_n('image')
_rz(z,xCH,'src',31,c5G,o4G,gg)
_(oBH,xCH)
}
else{oBH.wxVkey=2
var oDH=_n('image')
_rz(z,oDH,'src',32,c5G,o4G,gg)
_(oBH,oDH)
}
oBH.wxXCkey=1
oBH.wxXCkey=3
oBH.wxXCkey=3
_(t9G,bAH)
var e0G=_v()
_(t9G,e0G)
if(_oz(z,33,c5G,o4G,gg)){e0G.wxVkey=1
}
e0G.wxXCkey=1
_(a8G,t9G)
}
a8G.wxXCkey=1
a8G.wxXCkey=3
return o6G
}
c2G.wxXCkey=4
_2z(z,22,h3G,e,s,gg,c2G,'item','index','{{index}}')
var tUG=_v()
_(aTG,tUG)
if(_oz(z,34,e,s,gg)){tUG.wxVkey=1
var fEH=_n('view')
_rz(z,fEH,'class',35,e,s,gg)
var cFH=_mz(z,'image',['bindtap',36,'class',1,'data-type',2,'src',3],[],e,s,gg)
_(fEH,cFH)
var hGH=_mz(z,'view',['bindtap',40,'class',1,'data-type',2],[],e,s,gg)
var oHH=_v()
_(hGH,oHH)
if(_oz(z,43,e,s,gg)){oHH.wxVkey=1
var cIH=_n('image')
_rz(z,cIH,'src',44,e,s,gg)
_(oHH,cIH)
}
else{oHH.wxVkey=2
var oJH=_n('image')
_rz(z,oJH,'src',45,e,s,gg)
_(oHH,oJH)
}
oHH.wxXCkey=1
oHH.wxXCkey=3
oHH.wxXCkey=3
_(fEH,hGH)
_(tUG,fEH)
}
var eVG=_v()
_(aTG,eVG)
if(_oz(z,46,e,s,gg)){eVG.wxVkey=1
var lKH=_n('view')
_rz(z,lKH,'class',47,e,s,gg)
var aLH=_mz(z,'image',['bindtap',48,'class',1,'data-type',2,'src',3],[],e,s,gg)
_(lKH,aLH)
var tMH=_mz(z,'view',['bindtap',52,'class',1,'data-type',2],[],e,s,gg)
var eNH=_v()
_(tMH,eNH)
if(_oz(z,55,e,s,gg)){eNH.wxVkey=1
var bOH=_n('image')
_rz(z,bOH,'src',56,e,s,gg)
_(eNH,bOH)
}
else{eNH.wxVkey=2
var oPH=_n('image')
_rz(z,oPH,'src',57,e,s,gg)
_(eNH,oPH)
}
eNH.wxXCkey=1
eNH.wxXCkey=3
eNH.wxXCkey=3
_(lKH,tMH)
_(eVG,lKH)
}
var xQH=_v()
_(aTG,xQH)
var oRH=_oz(z,59,e,s,gg)
var fSH=_gd(x[0],oRH,e_,d_)
if(fSH){
var cTH=_1z(z,58,e,s,gg) || {}
var cur_globalf=gg.f
xQH.wxXCkey=3
fSH(cTH,cTH,xQH,gg)
gg.f=cur_globalf
}
else _w(oRH,x[0],1,4794)
var hUH=_mz(z,'image',['class',60,'src',1],[],e,s,gg)
_(aTG,hUH)
var oVH=_n('view')
_rz(z,oVH,'class',62,e,s,gg)
var cWH=_mz(z,'view',['bindtap',63,'class',1],[],e,s,gg)
var oXH=_v()
_(cWH,oXH)
if(_oz(z,65,e,s,gg)){oXH.wxVkey=1
var lYH=_mz(z,'image',['class',66,'src',1],[],e,s,gg)
_(oXH,lYH)
}
else{oXH.wxVkey=2
var aZH=_mz(z,'image',['class',68,'src',1],[],e,s,gg)
_(oXH,aZH)
}
oXH.wxXCkey=1
oXH.wxXCkey=3
oXH.wxXCkey=3
_(oVH,cWH)
var t1H=_n('view')
var b3H=_n('view')
_rz(z,b3H,'class',70,e,s,gg)
var o4H=_v()
_(b3H,o4H)
if(_oz(z,71,e,s,gg)){o4H.wxVkey=1
}
var x5H=_v()
_(b3H,x5H)
if(_oz(z,72,e,s,gg)){x5H.wxVkey=1
}
o4H.wxXCkey=1
x5H.wxXCkey=1
_(t1H,b3H)
var e2H=_v()
_(t1H,e2H)
if(_oz(z,73,e,s,gg)){e2H.wxVkey=1
}
e2H.wxXCkey=1
_(oVH,t1H)
_(aTG,oVH)
var o6H=_n('view')
_rz(z,o6H,'class',74,e,s,gg)
var f7H=_v()
_(o6H,f7H)
if(_oz(z,75,e,s,gg)){f7H.wxVkey=1
}
var c8H=_mz(z,'view',['bindtap',76,'class',1],[],e,s,gg)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,78,e,s,gg)){h9H.wxVkey=1
}
h9H.wxXCkey=1
_(o6H,c8H)
f7H.wxXCkey=1
_(aTG,o6H)
tUG.wxXCkey=1
tUG.wxXCkey=3
eVG.wxXCkey=1
eVG.wxXCkey=3
_(e4F,aTG)
}
var b5F=_v()
_(l1F,b5F)
if(_oz(z,79,e,s,gg)){b5F.wxVkey=1
var o0H=_mz(z,'guardian-modal',['bind:click-cancel',80,'bind:click-confirm',1,'modalStyle',2,'requestValue',3,'show',4,'text',5,'textCancel',6,'textOk',7,'title',8],[],e,s,gg)
_(b5F,o0H)
}
t3F.wxXCkey=1
e4F.wxXCkey=1
e4F.wxXCkey=3
b5F.wxXCkey=1
b5F.wxXCkey=3
a2F.pop()
a2F.pop()
a2F.pop()
a2F.pop()
a2F.pop()
a2F.pop()
a2F.pop()
_(r,l1F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/order-form/index.wxml'] = [$gwx76_XC_12, './flight/pages/order-form/index.wxml'];else __wxAppCode__['flight/pages/order-form/index.wxml'] = $gwx76_XC_12( './flight/pages/order-form/index.wxml' );
	;__wxRoute = "flight/pages/order-form/index";__wxRouteBegin = true;__wxAppCurrentFile__="flight/pages/order-form/index.js";define("flight/pages/order-form/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/createForOfIteratorHelper"),o=require("../../../@babel/runtime/helpers/toConsumableArray"),c=require("../../../@babel/runtime/helpers/defineProperty"),s=t(require("../../common/utils")),u=e(require("../../common/request/request")),l=e(require("../../utils/promiseEnhancer")),d=e(require("./widget/validate")),h=e(require("./widget/passengerList")),f=e(require("./widget/modal")),g=e(require("./widget/selectedPassengerList")),p=e(require("./lxstat")),m=e(require("./utils/calculate")),D=e(require("./utils/select-voucher")),b=e(require("../order-detail/utils/dateFormat")),v=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1}),C=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,k=getApp(),w={data:{showLoading:!0,showLayout:!1,pageVisible:!1,isNoNetwork:!1,flightDetailVisible:!1,orderDetailVisible:!1,passengerListVisible:!1,tabList:[],currentIndex:0,cardTypeMap:{0:"身份证",1:"护照",3:"fsdfa"},passengerTypeEnum:{Adult:"0",Child:"1",Baby:"2",Illegal:"-1"},currentPassengerIndex:"",passengerList:[],checkedPassengerInfo:{amount:0,adultNumber:0},phone:"",adultPrice:{prev:0,curr:0},isAaiBought:!1,isFdiBought:!1,isAgreed:!1,flightDetail:"",discountPrice:0,discountDetail:[],amount:0,forceCheckGuardian:!0,guardianModalVisible:!1,addGuardianRequestValue:{},couponPriceValue:0,maxCanUsedCount:0,couponData:{}},showError:function(e){return new Promise((function(t,a){if(e){if(e.length>7)return void v.showToast({title:e,icon:"none",success:t,fail:a});v.showToast({title:e,image:"/flight/images/close2.png",success:t,fail:a})}else a()}))},checkInsurancePrice:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"aai",t=0,a=0;if("aai"===e){var i=this.data,n=i.flightDetail,r=i.isAaiBought,o=i.isFdiBought,c=n.price,s=n.insurance,u=c.pricedata,l=s.aai&&s.aai[0]&&s.aai[0].amount,d=s.fdi&&s.fdi[0]&&s.fdi[0].amount,h=u["0_0"],f="0_aai_".concat(l,"_").concat(Number(r),"_fdi_").concat(d,"_").concat(Number(o)),g="aai"===e?"0_aai_".concat(l,"_0_fdi_").concat(d,"_").concat(Number(o)):"0_aai_".concat(l,"_").concat(Number(r),"_fdi_").concat(d,"_0}");t=u[f]||h,a=u[g]||h}return{prevPrice:t,currPrice:a}},toggleInsuranceBought:function(e){var t=this,a=t.data,i=a.flightDetail,n=a.adultPrice,r=e.currentTarget.dataset.type,o="aai"===r?"isAaiBought":"isFdiBought",s=t.data[o],u="aai"===r?"航意险":"航延险";if(s){p.default.unselectInsuranceClick(u);var l=t.checkInsurancePrice(r),d=l.prevPrice,h=l.currPrice;d-h?v.showModal({confirmColor:"#F2414C",cancelText:"就不买",confirmText:"还是买吧",content:"购买航意险，可享受优惠；不购买航意险，票价将由".concat(d,"元恢复为").concat(h,"元"),success:function(e){var a=e.confirm,r=e.cancel;("cancel"in e?r:!a)&&(t.setData(c(c(c({},o,!s),"adultPrice",{prev:n.curr,curr:h}),"flightDetail",i)),t.addToAmount())}}):(t.setData(c({},o,!s)),t.addToAmount())}else{p.default.selectInsuranceClick(u);var f=c({},o,!s);"aai"===r&&n.prev-n.curr!=0&&(f.adultPrice={prev:n.curr,curr:n.prev}),t.setData(f),t.addToAmount()}},toggleAgreed:function(){this.setData({isAgreed:!this.data.isAgreed})},bindPhoneInput:function(e){this.setData({phone:e.detail.value})},handleInputfocus:function(){p.default.editPhoneClick()},checkFlightPrice:function(e){var t=this,a=t.redirectToFlightList;return(0,u.default)("checkFlightPrice",{data:e,extractData:!1,showLoading:!1,showCodeError:!1}).then((function(i){var n=i.data,r=i.apicode;switch(t.setData({showLoading:!1}),Number(r)){case 10003:case 10006:case 50002:case 50003:case 90002:return v.showModal({confirmColor:"#F2414C",confirmText:"重新搜索",content:n.msg,showCancel:!1,success:function(e){e.confirm&&a()}}),!1;case 90017:v.showModal({confirmColor:"#F2414C",confirmText:"知道了",showCancel:!1,content:n.msg});break;case 50001:v.showModal({confirmColor:"#F2414C",cancelText:"重新搜索",confirmText:"继续预定",content:n.msg,success:function(e){var t=e.confirm,i=e.cancel;("cancel"in e?i:!t)&&a()}})}var o=n,c={},u="",l="";if(o&&o.flight&&o.flight.flightdate){var d=o.flight.flightdate;c=s.default.dateFormat(d),u=b.default.weekFormat(d,"ee"),l=d}var h=e.punctual_rate,f=o.price.adultprice;t.setData({pageVisible:!0,punctual_rate:h,adultPrice:{prev:f,curr:f},flightDetail:o,flightDate:{year:c.year,month:c.month,date:c.day,fullDate:l,weekDay:u},isAaiBought:o.insurance.aai&&o.insurance.aai[0].defaultSelect,isFdiBought:o.insurance.fdi&&o.insurance.fdi[0].defaultSelect,hasChildTicket:!1,hasRrDesc:o.ota.rrDesc.rrDetail&&o.ota.rrDesc.rrDetail.length,hasAai:o.insurance.aai&&o.insurance.aai.length,hasFdi:o.insurance.fdi&&o.insurance.fdi.length,submitTimeout:1e3*o.submitOrderWindowTimeout}),t.appendCouponData("checkActivityInfoList",o.checkActivityInfoList),t.addToAmount()})).catch((function(){p.default.loadErrorView("无网络"),t.setData({isNoNetwork:!0,showLoading:!1})})),!0},checkOrderPrice:function(){var e=this;e.setData({showLayout:!0});var t=e.redirectToFlightList,a=e.redirectToOrderDetail,i=e.data,n=i.phone,r=i.flightDetail,o=i.flightDate,c=i.adultPrice,s=i.submitTimeout,d=i.forceCheckGuardian,h=r.flight,f=r.sessid,g=r.price,m=this.generatePassengerInfo(),D=this.generateFlightActivities(),b={siteno:this.options.siteno,sessid:f,seatspacecode:h.seatspacecode,flightdate:o.fullDate,orderTimestamp:Date.now(),passengerinfo:m,flightActivities:D,forceCheckGuardian:d,linkmaninfo:{phonenum:n},staticdata:r.staticdata,price:r.price,isTransfer:r.flight.stops&&r.flight.stops.length?1:0,singlePrice:c.curr+g.adultairportfee+g.adultfueltax,totalPrice:this.amount};(0,l.default)("submit")((function(e,t){(0,u.default)("checkOrderPrice",{data:{mttoken:k.globalData.token,userId:k.globalData.userId,login:1,appId:k.globalData.appid,openId:k.globalData.openId,content:JSON.stringify(b),deviceId:k.globalData.uuid},dataType:"application/x-www-form-urlencoded",method:"POST",showLoading:!0,loadingText:"正在提交订单",showCodeError:!1,extractData:!1,duration:s,timeout:s}).then(e).catch(t)})).getLatestPromise().then((function(i){var n=i.data,r=i.apicode;switch(e.setData({showLayout:!1}),Number(r)){case 10003:case 10006:case 50002:case 50003:case 90002:return v.showModal({confirmColor:"#F2414C",confirmText:"重新搜索",content:n.msg,success:function(e){e.confirm&&t()}}),!1;case 90016:v.showModal({confirmColor:"#F2414C",confirmText:"知道了",showCancel:!1,content:n.msg});break;case 90030:return v.showModal({confirmColor:"#F2414C",cancelText:"取消",confirmText:"确认购票",showCancel:!0,content:i.msg,success:function(t){var a=t.confirm;t.cancel;a&&(e.setData({forceCheckGuardian:!1}),e.checkOrderPrice())}}),!1;case 90031:return e.setData({guardianModalVisible:!0,addGuardianRequestValue:{text:i.msg,flightDate:e.data.flightDetail.flight.flightdate,passengerCardId:n.needGuardianCardId}}),!1;case 50001:v.showModal({confirmColor:"#F2414C",cancelText:"重新搜索",confirmText:"继续预定",content:n.msg,success:function(e){var a=e.confirm,i=e.cancel;("cancel"in e?i:!a)&&t()}})}var o=n.pay,c=n.orderid,s=o.payParameter,u=s.timeStamp,l=s.nonceStr,d=s.signType,h=s.paySign;p.default.order(c),v.requestPayment({appId:k.globalData.appid,timeStamp:u,nonceStr:l,package:o.payParameter.package,signType:d,paySign:h,success:function(){v.showToast({icon:"success",title:"支付成功",success:function(){a(c)}})},fail:function(){e.showError("支付失败").then((function(){a(c)}))}})})).catch((function(t){t&&t.canceled?console.log(t.message):(e.showError("请重试~"),e.setData({showLayout:!1}))}))},addToAmount:function(){var e=this.data,t=e.adultPrice,a=e.flightDetail,i=e.isAaiBought,n=e.isFdiBought,r=e.hasChildTicket,o=e.checkedPassengerInfo,c=e.passengerList,s=a.price,u=s.adultairportfee,l=s.adultfueltax,d=s.childprice,h=s.childairportfee,f=s.childfueltax,g=0,p=o.amount,m=o.adultNumber,D=p-m,b=m*Number(t.curr),v=r?D*Number(d):0;g+=b+m*(Number(u)+Number(l))+(v+(r?D*(Number(h)+Number(f)):0));var C=a.insurance;i&&(g+=p*C.aai[0].amount),n&&(g+=p*C.fdi[0].amount),this.setData({amount:g}),this.appendCouponData("orderFormData",{flightDate:a.flight.flightdate,amount:b+v,passengerList:c?c.filter((function(e){return e.checked})):[],insuranceList:this.generateInsuranceList(C,i,n)})},changeDiscountPrice:function(e,t){this.setData({discountPrice:e,discountDetail:t})},generateInsuranceList:function(e,t,a){var i=[];return t&&i.push.apply(i,o(e.aai)),a&&i.push.apply(i,o(e.fdi)),i},doSubmit:function(){p.default.submitClick();var e=s.default.validatePhone(this.data.phone)||this.validateBeforeSubmit();e||!1===e?this.showError(e):this.checkOrderPrice()},autoFillIn:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"set",t=this,a=t.data,i=a.phone,n=a.passengerList;"set"===e?s.default.safeSetStorageSync("flight.orderForm",{phone:i,passengerList:n}):t.setData(v.getStorageSync("flight.orderForm")||{})},redirectToFlightList:function(){v.navigateBack({delta:2})},redirectToOrderDetail:function(e){v.redirectTo({url:"/flight/pages/order-detail/index?orderid=".concat(e)})},initPage:function(){var e=this,t=e.options,a=t.departCn,i=t.arriveCn,n=t.queryId,r=t.leadsUrl,o=t.enss;v.setNavigationBarTitle({title:"".concat(decodeURIComponent(a)," ⇀ ").concat(decodeURIComponent(i))});var c="android"===k.globalData.sysInfo.platform.toLowerCase()?"android":"iphone",s=Object.assign({},this.options,{enablePreFisrtPrice:0,queryId:decodeURIComponent(n),leadsUrl:decodeURIComponent(r),enss:decodeURIComponent(o),mttoken:k.globalData.token,userId:k.globalData.userId,category:c,trafficsource:"_bhomecateall"});s.mttoken?e.checkFlightPrice(s):k.login().then((function(){e.checkFlightPrice(Object.assign(s,{mttoken:k.$user.token}))})).catch((function(){e.showError("登录失败")}))},handleClickCancel:function(){this.setData({guardianModalVisible:!1})},handleClickConfirm:function(){this.setData({guardianModalVisible:!1}),this.checkOrderPrice()},generateFlightActivities:function(){var e=k.globalData.checkActivityInfoList;return e?e.filter((function(e){return e.selected})):[]},generatePassengerInfo:function(){var e,t=this.data,a=t.passengerList,i=t.isAaiBought,n=t.isFdiBought,o=t.flightDetail.insurance,c=[],s=r(a);try{for(s.s();!(e=s.n()).done;){var u=e.value;if(u.checked){var l=u,d={};if(i){var h=o.aai[0],f=h.id,g=h.name,p=h.amount;d.aai={insuranceid:f,insurancecount:1,insurancename:g,insuranceamount:p}}if(n){var m=o.fdi[0],D=m.id,b=m.name,v=m.amount;d.fdi={insuranceid:D,insurancecount:1,insurancename:b,insuranceamount:v}}l.insurance=d,c.push(l)}}}catch(e){s.e(e)}finally{s.f()}return c},appendCouponData:function(e,t){var a=n(n({},this.data.couponData),{},c({},e,t));this.setData({couponData:a}),this.setDefaultCoupon(a.orderFormData,a.checkActivityInfoList,!1)},setDefaultCoupon:function(e,t){var n=arguments,r=this;return i(a().mark((function i(){var o,c,s,u,l,d;return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(!(n.length>2&&void 0!==n[2]&&n[2])){a.next=5;break}o=t,a.next=8;break;case 5:return a.next=7,D.default.updateSelectVoucherAndActivity(t||[],e||{});case 7:o=a.sent;case 8:c=m.default.getDiscount(o,e||{}),s=D.default.getMaxCanUsedCount(o||[],e||{}),u=D.default.getDiscountDetail(o||[],e||{}),r.setData({couponPriceValue:c,maxCanUsedCount:s}),(l=getApp()).globalData.orderFormData=e,l.globalData.checkActivityInfoList=o,e&&(d=Math.min(e.amount,c),r.changeDiscountPrice(d,u));case 16:case"end":return a.stop()}}),i)})))()},gotoCouponPage:function(){v.navigateTo({url:"/flight/pages/coupon-list/index"})},onReady:function(){},onLoad:function(e){v.hideShareMenu(),this.options=e,this.initPage()},onShow:function(){this.autoFillIn("get"),this.getPassengerList();var e=getApp().globalData.checkActivityInfoList,t=this.data.couponData?this.data.couponData.orderFormData:{};this.setDefaultCoupon(t,e,!0),p.default.pv()},onHide:function(){this.autoFillIn("set"),p.default.pd()},onUnload:function(){this.autoFillIn("set"),p.default.pd()}};C(Object.assign(w,f.default,d.default,h.default,g.default));
},{isPage:true,isComponent:true,currentFile:'flight/pages/order-form/index.js'});require("flight/pages/order-form/index.js");$gwx76_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_13 || [];
function gz$gwx76_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([[8],'data',[[7],[3,'otaInfo']]])
Z([3,'ota-info'])
Z([[2,'&&'],[[6],[[7],[3,'otaList']],[3,'length']],[[7],[3,'isLoaded']]])
Z([[9],[[9],[[9],[[9],[[8],'detailView',[[7],[3,'detailView']]],[[8],'checkDetail',[[7],[3,'checkDetail']]]],[[8],'data',[[7],[3,'otaList']]]],[[8],'order',[[7],[3,'order']]]],[[8],'orderTypeEnum',[[7],[3,'orderTypeEnum']]]])
Z([3,'ota-list'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'otaList']],[3,'length']]],[[7],[3,'isLoaded']]])
Z([[9],[[8],'apicode',[[7],[3,'apicode']]],[[8],'getOtaList',[[7],[3,'getOtaList']]]])
Z([3,'ota-nothing'])
Z([[9],[[9],[[9],[[9],[[8],'detailView',[[7],[3,'detailView']]],[[8],'switchDetailView',[[7],[3,'switchDetailView']]]],[[8],'data',[[7],[3,'detailData']]]],[[8],'order',[[7],[3,'order']]]],[[8],'orderTypeEnum',[[7],[3,'orderTypeEnum']]]])
Z([3,'ota-detail'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_13=true;
var x=['./flight/pages/ota/index.wxml','template/ota-info.wxml','template/ota-list.wxml','template/ota-detail.wxml','template/ota-nothing.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_13_1()
var oBI=e_[x[0]].i
_ai(oBI,x[1],e_,x[0],1,1)
_ai(oBI,x[2],e_,x[0],1,40)
_ai(oBI,x[3],e_,x[0],1,79)
_ai(oBI,x[4],e_,x[0],1,120)
var lCI=_n('view')
_rz(z,lCI,'class',0,e,s,gg)
var eFI=_v()
_(lCI,eFI)
var bGI=_oz(z,2,e,s,gg)
var oHI=_gd(x[0],bGI,e_,d_)
if(oHI){
var xII=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
eFI.wxXCkey=3
oHI(xII,xII,eFI,gg)
gg.f=cur_globalf
}
else _w(bGI,x[0],1,194)
var aDI=_v()
_(lCI,aDI)
if(_oz(z,3,e,s,gg)){aDI.wxVkey=1
var oJI=_v()
_(aDI,oJI)
var fKI=_oz(z,5,e,s,gg)
var cLI=_gd(x[0],fKI,e_,d_)
if(cLI){
var hMI=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
oJI.wxXCkey=3
cLI(hMI,hMI,oJI,gg)
gg.f=cur_globalf
}
else _w(fKI,x[0],1,255)
}
var tEI=_v()
_(lCI,tEI)
if(_oz(z,6,e,s,gg)){tEI.wxVkey=1
var oNI=_v()
_(tEI,oNI)
var cOI=_oz(z,8,e,s,gg)
var oPI=_gd(x[0],cOI,e_,d_)
if(oPI){
var lQI=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
oNI.wxXCkey=3
oPI(lQI,lQI,oNI,gg)
gg.f=cur_globalf
}
else _w(cOI,x[0],1,402)
}
aDI.wxXCkey=1
tEI.wxXCkey=1
_(r,lCI)
var aRI=_v()
_(r,aRI)
var tSI=_oz(z,10,e,s,gg)
var eTI=_gd(x[0],tSI,e_,d_)
if(eTI){
var bUI=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
aRI.wxXCkey=3
eTI(bUI,bUI,aRI,gg)
gg.f=cur_globalf
}
else _w(tSI,x[0],1,520)
oBI.pop()
oBI.pop()
oBI.pop()
oBI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/ota/index.wxml'] = [$gwx76_XC_13, './flight/pages/ota/index.wxml'];else __wxAppCode__['flight/pages/ota/index.wxml'] = $gwx76_XC_13( './flight/pages/ota/index.wxml' );
	;__wxRoute = "flight/pages/ota/index";__wxRouteBegin = true;__wxAppCurrentFile__="flight/pages/ota/index.js";define("flight/pages/ota/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../common/request/request")),a=e(require("../../utils/qs.js")),i=e(require("./lxstat")),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1}),o=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,s=getApp();o({data:{otaInfo:{depart:"",arrive:"",departCn:"",arriveCn:"",date:"",week:"",departTime:"",arriveTime:"",departAirpot:"",arriveAirport:"",ac:"",fn:"",shareFn:"",airplaneType:"",punctuality:"",hasMeal:!0,flightToken:"",queryId:"",flightInfoId:"",tripType:0},otaListQuery:{depCityCode:"SHA",arrCityCode:"PEK",date:"2017-07-19",queryId:"",priceToken:"",ticketType:1,cabinType:1,flightInfoId:"",flightNo:"",version_name:"9.0"},otaDetailQuery:{flightToken:"",priceId:"",queryId:"",tripType:0,flightInfoId:"",flightAuthTokenUpgrade:""},orderQuery:{queryid:"",depart:"",arrive:"",date:"",fn:"",sharefn:"",siteno:"",leadsUrl:"",enss:""},otaList:[],detailView:!1,detailData:{},isLoaded:!1,redirectUrl:"",apicode:"",orderTypeEnum:{otaList:"otaList",otaDetail:"otaDetail"}},onLoad:function(e){r.hideShareMenu();var t=e;for(var i in e)t.hasOwnProperty(i)&&(t[i]=decodeURIComponent(t[i]));r.setNavigationBarTitle({title:t.date&&t.date.replace(/(\d+)-(\d+)-(\d+)/,"$2月$3日")+" "+t.week||"美团机票"});var o={fromCity:t.departCn,fromCityCode:t.depart,toCity:t.arriveCn,toCityCode:t.arrive,startDate:t.date},s="/flight/pages/list/index?".concat(a.default.stringify(o));this.setData({mealMessage:t.params,otaInfo:Object.assign({},this.data.otaInfo,t,{hasMeal:Boolean(1==t.hasMeal)},{mealMessage:t.mealMessage}),otaListQuery:Object.assign({},this.data.otaListQuery,{depCityCode:t.depart,arrCityCode:t.arrive,date:t.date,queryId:t.queryId,priceToken:t.flightToken,flightInfoId:t.flightInfoId,flightNo:t.fn}),otaDetailQuery:{flightToken:t.flightToken,queryId:t.queryId,tripType:t.tripType,flightInfoId:t.flightInfoId},orderQuery:Object.assign({},this.orderQuery,{queryId:t.queryId,depart:t.depart,arrive:t.arrive,departCn:t.departCn,arriveCn:t.arriveCn,date:t.date,fn:t.fn,sharefn:t.shareFn,stops:t.stops}),redirectUrl:s}),this.getOtaList()},getOtaList:function(){var e=this;e.setData({isLoaded:!1}),(0,t.default)("otaList",{data:e.data.otaListQuery,extractData:!1,showCodeError:!1}).then((function(t){e.setData({isLoaded:!0}),r.hideToast();var a=t.apicode,i=t.data;switch(Number(a)){case 10001:case 10006:return r.showModal({confirmColor:"#F2414C",confirmText:"重新搜索",content:i.msg,success:function(e){e.confirm&&r.navigateBack()}}),!1}e.setData({otaList:i.otaList||[],apicode:a,flightAuthToken:i.flightAuthToken||""})})).catch((function(e){return console.log("otaListerr===>",e)}))},switchDetailView:function(){this.data.detailView?i.default.otaDetailCloseClick():i.default.otaDetailClick(),this.setData({detailView:!this.data.detailView})},checkDetail:function(e){var a=this,i=e.currentTarget.dataset.item,o=Object.assign({},this.data.otaDetailQuery,{priceId:i.priceId,flightAuthTokenUpgrade:this.data.flightAuthToken});this.setData({detailData:{price:i.price}}),(0,t.default)("otaDetail",{data:o,showLoading:!0,showCodeError:!1}).then((function(e){e?(e.site.siteType=Number(e.site.siteType),a.setData({detailData:Object.assign({},e,{price:i.price,bookingJump:i.bookingJump,enss:i.enss})})):r.hideToast()})).catch((function(){})),this.switchDetailView()},order:function(e){var t=e.currentTarget.dataset.item;switch(e.currentTarget.dataset.type){case this.data.orderTypeEnum.otaList:i.default.otaBookClick();break;case this.data.orderTypeEnum.otaDetail:i.default.otaDetailBookClick()}var o=Object.assign({},this.data.orderQuery,{siteno:t.showSiteNo||t.site&&t.site.siteNo,punctual_rate:this.data.otaInfo.punctuality,leadsUrl:t.bookingJump,enss:t.enss});getApp().globalData.userId?r.navigateTo({url:"/flight/pages/order-form/index?"+a.default.stringify(o)}):s.login().then((function(){setTimeout((function(){r.navigateTo({url:"/flight/pages/order-form/index?"+a.default.stringify(o)})}),500)})).catch((function(){r.showToast({title:"登录失败"})}))},onShow:function(){i.default.pv()},onHide:function(){i.default.pd()},onUnload:function(){i.default.pd()}});
},{isPage:true,isComponent:true,currentFile:'flight/pages/ota/index.js'});require("flight/pages/ota/index.js");$gwx76_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_14 || [];
function gz$gwx76_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'savePassengerHandler'])
Z([3,'passenger-form'])
Z([[2,'!=='],[[6],[[7],[3,'passenger']],[3,'cardtype']],[1,'1']])
Z([3,'clearInput'])
Z([3,'clear-input'])
Z([3,'passenger.name'])
Z([[2,'==='],[[6],[[6],[[7],[3,'passenger']],[3,'name']],[3,'length']],[1,0]])
Z([3,'https://p0.meituan.net/travelcube/5ce39677257791c4da0de1d0b3dd0445904.png'])
Z([[2,'==='],[[6],[[7],[3,'passenger']],[3,'cardtype']],[1,'1']])
Z(z[4])
Z(z[5])
Z([3,'passenger.surname'])
Z([[2,'==='],[[6],[[6],[[7],[3,'passenger']],[3,'surname']],[3,'length']],[1,0]])
Z(z[8])
Z(z[9])
Z(z[4])
Z(z[5])
Z([3,'passenger.givenname'])
Z([[2,'==='],[[6],[[6],[[7],[3,'passenger']],[3,'givenname']],[3,'length']],[1,0]])
Z(z[8])
Z([3,'certificatePickerChange'])
Z([[7],[3,'certificateType']])
Z([3,'name'])
Z([[7],[3,'cardtypeIndex']])
Z(z[4])
Z(z[5])
Z([3,'passenger.cardnum'])
Z([[2,'==='],[[6],[[6],[[7],[3,'passenger']],[3,'cardnum']],[3,'length']],[1,0]])
Z(z[8])
Z(z[9])
Z([3,'handleInput'])
Z([3,'passenger.cardExpired'])
Z([[7],[3,'cardExpiredTime']])
Z([3,'date'])
Z([[7],[3,'today']])
Z([[6],[[7],[3,'passenger']],[3,'cardExpired']])
Z(z[9])
Z([[2,'!=='],[[6],[[7],[3,'passenger']],[3,'cardtype']],[1,'0']])
Z(z[31])
Z([3,'birthday'])
Z([3,'passenger.birthday'])
Z(z[35])
Z(z[34])
Z(z[40])
Z([3,'1900-01-01'])
Z([[6],[[7],[3,'passenger']],[3,'birthday']])
Z(z[38])
Z(z[31])
Z([3,'sex'])
Z([3,'passenger.sex'])
Z(z[49])
Z([[7],[3,'sex']])
Z([[6],[[7],[3,'passenger']],[3,'sex']])
Z(z[4])
Z(z[5])
Z([3,'passenger.phonenum'])
Z([[2,'==='],[[6],[[6],[[7],[3,'passenger']],[3,'phonenum']],[3,'length']],[1,0]])
Z(z[8])
Z([3,'showTips'])
Z([a,[3,'notice-tips-content '],[[2,'?:'],[[7],[3,'isShowTips']],[1,'notice-tips-content-top'],[1,'']]])
Z([3,'order-detail-close'])
Z([3,'https://p0.meituan.net/travelcube/c9732cebc4e03d8d6c1720b89bd176f2528.png'])
Z([[7],[3,'guardianModalVisible']])
Z([3,'handleClickCancel'])
Z([3,'handleClickConfirm'])
Z([3,'width: 575rpx'])
Z([[7],[3,'addGuardianRequestValue']])
Z(z[63])
Z([[6],[[7],[3,'addGuardianRequestValue']],[3,'text']])
Z([3,'取消'])
Z([3,'确认并购票'])
Z([3,'温馨提示'])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_14=true;
var x=['./flight/pages/passenger/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_14_1()
var xWI=_n('view')
_rz(z,xWI,'class',0,e,s,gg)
var fYI=_n('form')
_rz(z,fYI,'bindsubmit',1,e,s,gg)
var cZI=_n('view')
_rz(z,cZI,'class',2,e,s,gg)
var h1I=_v()
_(cZI,h1I)
if(_oz(z,3,e,s,gg)){h1I.wxVkey=1
var e8I=_mz(z,'image',['bindtap',4,'class',1,'data-key',2,'hidden',3,'src',4],[],e,s,gg)
_(h1I,e8I)
}
var o2I=_v()
_(cZI,o2I)
if(_oz(z,9,e,s,gg)){o2I.wxVkey=1
var b9I=_mz(z,'image',['bindtap',10,'class',1,'data-key',2,'hidden',3,'src',4],[],e,s,gg)
_(o2I,b9I)
}
var c3I=_v()
_(cZI,c3I)
if(_oz(z,15,e,s,gg)){c3I.wxVkey=1
var o0I=_mz(z,'image',['bindtap',16,'class',1,'data-key',2,'hidden',3,'src',4],[],e,s,gg)
_(c3I,o0I)
}
var xAJ=_mz(z,'picker',['bindchange',21,'range',1,'rangeKey',2,'value',3],[],e,s,gg)
_(cZI,xAJ)
var oBJ=_mz(z,'image',['bindtap',25,'class',1,'data-key',2,'hidden',3,'src',4],[],e,s,gg)
_(cZI,oBJ)
var o4I=_v()
_(cZI,o4I)
if(_oz(z,30,e,s,gg)){o4I.wxVkey=1
var fCJ=_mz(z,'picker',['bindchange',31,'data-key',1,'end',2,'mode',3,'start',4,'value',5],[],e,s,gg)
_(o4I,fCJ)
}
var l5I=_v()
_(cZI,l5I)
if(_oz(z,37,e,s,gg)){l5I.wxVkey=1
}
var a6I=_v()
_(cZI,a6I)
if(_oz(z,38,e,s,gg)){a6I.wxVkey=1
var cDJ=_mz(z,'picker',['bindchange',39,'class',1,'data-key',2,'end',3,'mode',4,'name',5,'start',6,'value',7],[],e,s,gg)
_(a6I,cDJ)
}
var t7I=_v()
_(cZI,t7I)
if(_oz(z,47,e,s,gg)){t7I.wxVkey=1
var hEJ=_mz(z,'picker',['bindchange',48,'class',1,'data-key',2,'name',3,'range',4,'value',5],[],e,s,gg)
_(t7I,hEJ)
}
var oFJ=_mz(z,'image',['bindtap',54,'class',1,'data-key',2,'hidden',3,'src',4],[],e,s,gg)
_(cZI,oFJ)
h1I.wxXCkey=1
h1I.wxXCkey=3
o2I.wxXCkey=1
o2I.wxXCkey=3
c3I.wxXCkey=1
c3I.wxXCkey=3
o4I.wxXCkey=1
o4I.wxXCkey=3
l5I.wxXCkey=1
a6I.wxXCkey=1
a6I.wxXCkey=3
t7I.wxXCkey=1
t7I.wxXCkey=3
_(fYI,cZI)
var cGJ=_mz(z,'view',['bindtap',59,'class',1],[],e,s,gg)
var oHJ=_mz(z,'image',['class',61,'src',1],[],e,s,gg)
_(cGJ,oHJ)
_(fYI,cGJ)
_(xWI,fYI)
var oXI=_v()
_(xWI,oXI)
if(_oz(z,63,e,s,gg)){oXI.wxVkey=1
var lIJ=_mz(z,'guardian-modal',['bind:click-cancel',64,'bind:click-confirm',1,'modalStyle',2,'requestValue',3,'show',4,'text',5,'textCancel',6,'textOk',7,'title',8],[],e,s,gg)
_(oXI,lIJ)
}
oXI.wxXCkey=1
oXI.wxXCkey=3
_(r,xWI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/pages/passenger/index.wxml'] = [$gwx76_XC_14, './flight/pages/passenger/index.wxml'];else __wxAppCode__['flight/pages/passenger/index.wxml'] = $gwx76_XC_14( './flight/pages/passenger/index.wxml' );
	;__wxRoute = "flight/pages/passenger/index";__wxRouteBegin = true;__wxAppCurrentFile__="flight/pages/passenger/index.js";define("flight/pages/passenger/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/defineProperty"),t=e(require("../../common/utils")),n=e(require("../../common/request/request")),i=require("./validate"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1}),s=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,d={name:{title:"姓名填写说明",content:["请您严格按照办理登记手续时所持有效证件上的姓名填写（如：张三）","如果您的姓名中含有生僻字，请用拼音代替生僻字（如：张san）","英文名请将姓与名用“/”分隔，并按证件的姓名顺序填写（如：Lee/Angelia）"]}};s({data:{passengerPlaceHolderStyle:"color: #B2B2B2;",passenger:{},flightDate:"",certificateType:[{name:"身份证",id:"0"},{name:"护照",id:"1"}],sex:["男","女"],cardtypeIndex:0,today:t.default.getDateString(new Date),cardExpiredTime:t.default.getDateString(new Date(Date.now()+i.MAX_CARD_EXPIRED_TIME)),isShowTips:!1,tips:{},forceCheckGuardian:!0,guardianModalVisible:!1,addGuardianRequestValue:{}},onLoad:function(e){var a=this;r.hideShareMenu();var n=this.getPassenger(),s=e.flightDate,d=e;if(e&&"edit"===e.operation&&(Object.keys(d).forEach((function(e){d[e]=decodeURIComponent(d[e])})),isNaN(d.sex)||d.sex--,(this.data.certificateType||[]).forEach((function(t,n){t.id===e.cardtype&&a.setData({cardtypeIndex:n})})),Object.assign(n,d),n.cardExpired)){var o=(0,i.validateCardExpired)(n.cardtype,n.cardExpired);if(o){r.showToast({title:o,icon:"none"});var c=new Date((0,i.getToday)().getTime()+i.MAX_CARD_EXPIRED_TIME);n.cardExpired=c.getTime()<new Date(n.cardExpired.replace(/-/g,"/")).getTime()?t.default.getDateString(c):""}}this.setData({passenger:n,flightDate:s,operation:e.operation})},getPassenger:function(){return{sid:"",name:"",cardnum:"",cardtype:"0",type:"0",phonenum:"",surname:"",givenname:"",birthday:"1980-01-01",sex:0,cardExpired:"",nationalName:"",nationality:""}},savePassengerHandler:function(e){var a=this,n=this.data.passenger,s=e.detail.value,d=(n=Object.assign(n,s)).cardtype;if("1"===d&&(n.name=n.surname+"/"+n.givenname),"1"===d){if(!(0,i.validatePassengerPinyinName)("Surname",n.surname)||!(0,i.validatePassengerPinyinName)("Given name",n.givenname))return;if(n.surname.length+n.givenname.length>15)return void(0,i.showError)("英文的姓与名总长度必须少于等于25个字符，请使用缩写")}else if(!(0,i.validatePassengerName)(n.name))return;if(("0"!==d||(0,i.validatePassengerIdentityCode)(n.cardnum))&&(("0"===d||(0,i.validatePassengerCertificateCode)(n.cardnum,d))&&![function(){return(0,i.validateCardExpired)(d,n.cardExpired)},function(){return(0,i.validateNational)(d,n.nationality)}].some((function(e){var a=e();return!!a&&((0,i.showError)(a),!0)})))){if(n.phonenum){var o=t.default.validatePhone(n.phonenum);if(o)return void(0,i.showError)(o)}isNaN(n.sex)||n.sex++,this.addPassenger({content:n}).then((function(e){if("10000"===e.apicode)return r.showToast({title:"成功"}),void setTimeout((function(){r.navigateBack({delta:1})}),2e3);"90028"!==e.apicode?"90029"!==e.apicode?(0,i.showError)(e.data.msg):a.setData({guardianModalVisible:!0,addGuardianRequestValue:{text:e.msg,flightDate:a.data.flightDate,passengerCardId:a.data.passenger.cardnum}}):r.showModal({confirmColor:"#F2414C",cancelText:"取消",confirmText:"确认",showCancel:!0,content:e.msg,success:function(e){var t=e.confirm;e.cancel;t&&(a.setData({forceCheckGuardian:!1}),a.savePassengerHandler({detail:{value:null}}))}})}))}},addPassenger:function(e){var a=e.content,t={data:{content:JSON.stringify(a),forceCheckGuardian:this.data.forceCheckGuardian,flightDate:this.data.flightDate,type:this.data.operation,token:getApp().globalData.token,userId:getApp().globalData.userId},method:"GET",showCodeError:!1,extractData:!1};return(0,n.default)("passengeroperation",t).then((function(e){return e})).catch((function(){}))},certificatePickerChange:function(e){this.setData({cardtypeIndex:e.detail.value,"passenger.cardtype":this.data.certificateType[e.detail.value].id})},showTips:function(e){var a=e.target.dataset.kind;this.setData({isShowTips:!this.data.isShowTips,tips:d[a]})},clearInput:function(e){var a={};a[e.target.dataset.key]="",this.setData(a)},handleInput:function(e){var t=e.target.dataset.key,n=e.detail.value,i=e.type;(n.length<2||"change"===i)&&this.setData(a({},t,n))},handleClickCancel:function(){this.setData({guardianModalVisible:!1})},handleClickConfirm:function(){this.setData({guardianModalVisible:!1}),this.savePassengerHandler({detail:{value:null}})},onBlur:function(e){var a={},t=(0,i.toUpperCase)(e.detail.value).replace(/[^a-zA-Z\/\u4e00-\u9fa5]/g,"");/^[\u4E00-\u9FA5]/.test(t[0])&&(t=t.replace("/","")),a[e.target.dataset.key]=t,this.setData(a)},pickNational:function(){var e=this;r.navigateTo({url:"/traffic-home/pages/city/city?channel=flight_country&type=from&filterNationalCode=".concat(encodeURIComponent(["HK","MO","TW"].join(","))),events:{acceptDataFromOpenedPage:function(a){a&&a.data&&a.data.name&&a.data.code&&e.setData({"passenger.nationalName":a.data.name,"passenger.nationality":a.data.code})}}})}});
},{isPage:true,isComponent:true,currentFile:'flight/pages/passenger/index.js'});require("flight/pages/passenger/index.js");$gwx76_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_15 || [];
function gz$gwx76_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapPage'])
Z([3,'onTouchMovePage'])
Z([3,'index'])
Z([3,'month'])
Z([[7],[3,'dates']])
Z(z[2])
Z([3,'cal-month-days'])
Z([3,'it'])
Z([[7],[3,'month']])
Z([3,'date'])
Z([3,'clickDate'])
Z([a,[3,'cal-date '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'chosenStart']],[[7],[3,'chosenEnd']]],[[2,'>='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]]],[[2,'<='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenEnd']]]],[[2,'&&'],[[7],[3,'chosenStart']],[[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]]]],[[2,'&&'],[[7],[3,'date']],[[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'date']]]]],[1,'cal-colored'],[1,'']]])
Z([[6],[[7],[3,'it']],[3,'date']])
Z([[6],[[7],[3,'it']],[3,'price']])
Z([[6],[[7],[3,'it']],[3,'text']])
Z([[6],[[7],[3,'it']],[3,'desc']])
Z([[2,'&&'],[[6],[[7],[3,'it']],[3,'date']],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'hotel']]])
Z([[2,'&&'],[[6],[[7],[3,'it']],[3,'date']],[[6],[[7],[3,'it']],[3,'price']]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'options']],[3,'channel']],[1,'hotel']],[[2,'!'],[[2,'&&'],[[2,'==='],[[7],[3,'state']],[1,1]],[[7],[3,'chosenEnd']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_15=true;
var x=['./flight/platform/calendar/calendar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_15_1()
var tKJ=_mz(z,'view',['bindtap',0,'bindtouchmove',1],[],e,s,gg)
var eLJ=_v()
_(tKJ,eLJ)
var bMJ=function(xOJ,oNJ,oPJ,gg){
var cRJ=_n('view')
_rz(z,cRJ,'class',6,xOJ,oNJ,gg)
var oTJ=_v()
_(cRJ,oTJ)
var cUJ=function(lWJ,oVJ,aXJ,gg){
var eZJ=_mz(z,'view',['bindtap',10,'class',1,'data-date',2,'data-price',3,'data-text',4],[],lWJ,oVJ,gg)
var b1J=_v()
_(eZJ,b1J)
if(_oz(z,15,lWJ,oVJ,gg)){b1J.wxVkey=1
}
var o2J=_v()
_(eZJ,o2J)
if(_oz(z,16,lWJ,oVJ,gg)){o2J.wxVkey=1
}
var x3J=_v()
_(eZJ,x3J)
if(_oz(z,17,lWJ,oVJ,gg)){x3J.wxVkey=1
}
b1J.wxXCkey=1
o2J.wxXCkey=1
x3J.wxXCkey=1
_(aXJ,eZJ)
return aXJ
}
oTJ.wxXCkey=2
_2z(z,8,cUJ,xOJ,oNJ,gg,oTJ,'it','index','date')
var hSJ=_v()
_(cRJ,hSJ)
if(_oz(z,18,xOJ,oNJ,gg)){hSJ.wxVkey=1
}
hSJ.wxXCkey=1
_(oPJ,cRJ)
return oPJ
}
eLJ.wxXCkey=2
_2z(z,4,bMJ,e,s,gg,eLJ,'month','index','index')
_(r,tKJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/platform/calendar/calendar.wxml'] = [$gwx76_XC_15, './flight/platform/calendar/calendar.wxml'];else __wxAppCode__['flight/platform/calendar/calendar.wxml'] = $gwx76_XC_15( './flight/platform/calendar/calendar.wxml' );
	;__wxRoute = "flight/platform/calendar/calendar";__wxRouteBegin = true;__wxAppCurrentFile__="flight/platform/calendar/calendar.js";define("flight/platform/calendar/calendar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../utils/request")),a=e(require("../../utils/rohr-1.0.1")),i=e(require("../../utils/service/storage")),n=e(require("../../utils/date-format")),r=e(require("./lxstat")),s=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1}),d=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;getApp().globalData.lx;d({data:{date:"",dates:[],ranges:{start:"",end:"",range:0},options:{},datePrice:{},state:1},onLoad:function(e){s.hideShareMenu();var t,a=e.date,i=e.checkInTime,r=e.checkOutTime,d=e.start,c=void 0===d?new Date:d,o=e.end,u=e.range,h=void 0===u?60:u;c=(0,n.default)(new Date(c),"yyyy-mm-dd"),t=(0,n.default)(new Date(c).getTime()+864e5*h,"yyyy-mm-dd"),a=new Date(a).getTime(),this.setData({date:a,options:e,ranges:{start:c,end:t,range:h},chosenStart:Number(i),chosenEnd:Number(r)}),this.getPrice(e)},getPrice:function(e){"flight"===e.channel?this.getPriceFlight(e):this.initialize()},getPriceFlight:function(e){var i=this,n={depart:e.depart,arrive:e.arrive};n._token=encodeURIComponent(a.default.r(n)),t.default.get("flight.calendarPrice",n).then((function(e){var t=e.data.dataList,a=void 0===t?[]:t,n={},r=a.map((function(e){return e.price?Number(e.price):99999})),s=String(Math.min.apply(Math,r));a.forEach((function(e){e.isLowest=Boolean(String(e.price)===s),n[e.date]=e})),i.setData({datePrice:n}),i.initialize()})).catch((function(){}))},initialize:function(){var e=[];function t(){return e[e.length-1]}function a(e){for(var a=t(),i=e;--i>=0;)a.push({text:"",date:1,pricedata:{}})}for(var i=this.data,r=i.datePrice,s=i.ranges,d=s.start,c=s.range,o=new Date(d),u=o.getTime(),h=0;h<c;){var l=new Date(u+864e5*h);1!==l.getDate()&&l-u!=0||(e.push([]),a(l.getDay()));var f=r[(0,n.default)(l,"yyyy-mm-dd")]||{},g=f.holiday,p=f.icon,m=f.price,v=void 0===m?"":m,y=f.isLowest;t().push({text:l.getDate(),date:Number(l),price:v,desc:g||p||"",isLowest:y}),h+=1}this.setData({firstMonth:o.getMonth(),firstYear:o.getFullYear(),currentMonth:o.getMonth(),currentYear:o.getFullYear(),dates:e})},clickDate:function(e){r.default.dateClick();var t=this.data.options.channel,a=e.currentTarget.dataset||{},d=a.date,c=a.price,o=a.text;if(1!==d&&o){var u={};if("hotel"===t){var h=!1,l=this.data,f=l.state,g=l.chosenStart;if(1===f||g>=d?Object.assign(u,{chosenStart:d,chosenEnd:0,state:2}):(Object.assign(u,{chosenEnd:d,state:1}),h=!0),this.setData(u),!h)return;var p=this.data.chosenStart,m=this.data.chosenEnd,v=getApp().globalData;Object.assign(v,{checkInTime:p,checkOutTime:m})}else{Object.assign(u,{date:d}),this.setData(u);var y=(0,n.default)(d,"yyyy-mm-dd");i.default.set("date.".concat(t),{chosenStart:{date:d,dateStr:y,price:c}})}setTimeout((function(){s.navigateBack()}),300)}},onTapPage:function(e){a.default.t(e)},onTouchMovePage:function(e){a.default.m(e)},onShow:function(){r.default.pv()},onHide:function(){r.default.pd()},onUnload:function(){r.default.pd()}});
},{isPage:true,isComponent:true,currentFile:'flight/platform/calendar/calendar.js'});require("flight/platform/calendar/calendar.js");